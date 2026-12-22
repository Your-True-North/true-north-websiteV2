import { NextResponse } from 'next/server'
import { Resend } from 'resend'
// Relative imports on purpose: next.config.js aliases "@/lib" to app/lib,
// so "@/lib/anger-decoder/..." would not resolve to the root lib directory.
import { assertServerEnv, warnMissingServerEnv } from '../../../../lib/anger-decoder/config'
import { buildPersonalisation } from '../../../../lib/anger-decoder/ai'
import { buildResultEmail, buildSafetyEmail } from '../../../../lib/anger-decoder/emails'
import { FREETEXT_QUESTION_ID, QUESTIONS, ROOT_NAMES } from '../../../../lib/anger-decoder/questions'
import { scoreAnswers, type AnswerMap } from '../../../../lib/anger-decoder/score'

// Loud on boot. The request path throws, so a missing secret is never silent.
warnMissingServerEnv()

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'True <navigate@yourtruenorth.me>'

/* ── Client CRM: Zapier workflow anger-decoder-to-client-crm adds a row to the CRM sheet ── */
const CRM_HOOK_URL = 'https://hooks.zapier.com/hooks/catch/29312981/CvI7VuzazSSozbgLX/'

async function sendToCrm(payload: Record<string, unknown>): Promise<void> {
  try {
    const res = await fetch(CRM_HOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) console.error('[anger-decoder] CRM hook failed:', res.status, await res.text())
  } catch (error: any) {
    console.error('[anger-decoder] CRM hook threw:', error?.message || error)
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/* ── rate limiting, in memory, per IP ── */
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [key, times] of hits.entries()) {
      if (times.every((t) => now - t > RATE_WINDOW_MS)) hits.delete(key)
    }
  }
  return recent.length > RATE_LIMIT
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return request.headers.get('x-real-ip') || 'unknown'
}

/** Every answer he gave, as one readable paragraph for the CRM: "Question? Answer." in order. */
function answersParagraph(answers: AnswerMap): string {
  const lines: string[] = []
  for (const q of QUESTIONS) {
    if (q.id === FREETEXT_QUESTION_ID) continue
    const raw = answers[q.id]
    if (raw === undefined) continue
    const picked = (Array.isArray(raw) ? raw : [raw])
      .map((id) => q.options?.find((o) => o.id === id)?.label)
      .filter((label): label is string => Boolean(label))
      .map((label) => label.replace(/[.]+$/, ''))
    if (picked.length) {
      const text = picked.join(' and ')
      lines.push(`${q.prompt} ${text}${/[.!?"\u201d\u2019]$/.test(text) ? '' : '.'}`)
    }
  }
  return lines.join(' ')
}

/* ── Kit (ConvertKit) ── */

async function subscribeToKit(
  email: string,
  tags: string[],
  freeText: string
): Promise<void> {
  const apiKey = process.env.KIT_API_KEY || process.env.CONVERTKIT_API_KEY
  const formId = process.env.KIT_FORM_ID
  if (!apiKey || !formId) return

  try {
    const res = await fetch(`https://api.convertkit.com/v3/forms/${formId}/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_secret: apiKey,
        email,
        tags,
        fields: { decoder_freetext: freeText.slice(0, 2000) },
      }),
    })
    if (!res.ok) {
      console.error('[anger-decoder] Kit subscribe failed:', res.status, await res.text())
    }
  } catch (error: any) {
    console.error('[anger-decoder] Kit subscribe threw:', error?.message || error)
  }
}

/* ── handler ── */

export async function POST(request: Request) {
  try {
    assertServerEnv()
  } catch (error: any) {
    console.error(error?.message || error)
    return NextResponse.json({ error: 'Server is not configured' }, { status: 500 })
  }

  const ip = clientIp(request)
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many attempts. Try again later.' }, { status: 429 })
  }

  let payload: { email?: unknown; answers?: unknown }
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid body' }, { status: 400 })
  }

  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : ''
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 })
  }

  const answers = (payload.answers && typeof payload.answers === 'object'
    ? payload.answers
    : {}) as AnswerMap

  // Never trust client scoring. Recompute from the raw answers.
  const scoring = scoreAnswers(answers)
  const { dominant, secondary, flagSafety } = scoring

  const rawFreeText = answers[FREETEXT_QUESTION_ID]
  const freeText = typeof rawFreeText === 'string' ? rawFreeText : ''

  const origin =
    request.headers.get('origin') ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://yourtruenorth.me'

  const resend = new Resend(process.env.RESEND_API_KEY)

  const tags = [
    `root_${dominant}`,
    `secondary_${secondary}`,
    'source_anger_decoder',
    ...(flagSafety ? ['flag_safety'] : []),
  ]

  await subscribeToKit(email, tags, freeText)

  // Every man who gives his email goes into the Client CRM, safety branch included.
  await sendToCrm({
    email,
    result: ROOT_NAMES[dominant],
    also: scoring.closeCall ? ROOT_NAMES[secondary] : '',
    door: answers['a1'] !== undefined ? 'Am I angry?' : "I'm angry. Where's it coming from?",
    signed_up_at: new Date().toISOString(),
    in_his_words: freeText.slice(0, 1500),
    answers: answersParagraph(answers),
    safety: flagSafety,
  })

  /* Safety branch bypasses all marketing. No AI call, no offer, no links. */
  if (flagSafety) {
    const safety = buildSafetyEmail(dominant)
    try {
      const res = await resend.emails.send({
        from: FROM_EMAIL,
        to: email,
        subject: safety.subject,
        html: safety.html,
        text: safety.text,
      })
      if (res.error) throw new Error(JSON.stringify(res.error))
    } catch (error: any) {
      console.error('[anger-decoder] safety email failed:', error?.message || error)
      return NextResponse.json({ error: 'Could not send your result' }, { status: 500 })
    }
    return NextResponse.json({ ok: true, dominant, safety: true })
  }

  // Degrades to an empty string on failure or timeout. Never blocks the send.
  const aiParagraph = await buildPersonalisation(freeText, dominant, secondary)

  const built = buildResultEmail(dominant, secondary, aiParagraph, origin, scoring.closeCall)

  try {
    const res = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: built.subject,
      html: built.html,
      text: built.text,
    })
    if (res.error) throw new Error(JSON.stringify(res.error))
  } catch (error: any) {
    console.error('[anger-decoder] result email failed:', error?.message || error)
    return NextResponse.json({ error: 'Could not send your result' }, { status: 500 })
  }

  return NextResponse.json({
    ok: true,
    dominant,
    secondary,
    closeCall: scoring.closeCall,
    personalised: aiParagraph.length > 0,
  })
}
