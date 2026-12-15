import { NextRequest, NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'
import { ImapFlow } from 'imapflow'
import MailComposer from 'nodemailer/lib/mail-composer'

// POST /api/assistant/draft
// Called by True's email Zap. Two jobs, both optional per call:
//   1. Save a reply as a DRAFT in navigate@'s Drafts folder, threaded under the
//      original, so it shows up in Apple Mail for True to edit and send.
//   2. Flag the original email (red flag in Apple Mail) when it needs True.
// Nothing is ever sent from here.
//
// Needs (Vercel, Sensitive): IMAP_PASSWORD, ASSISTANT_SECRET.
// Zapier sends the secret in the "x-assistant-secret" header.

export const runtime = 'nodejs'

const MAILBOX = 'navigate@yourtruenorth.me'
const FROM_NAME = 'True'
const IMAP_HOST = 'mail.livemail.co.uk'
const IMAP_PORT = 993

// Branded signature added to every draft. Apple Mail only inserts its own
// signature when a message is written in Mail, so IMAP drafts carry it here.
const SIGNATURE_TEXT = [
  '--',
  'True',
  'Anger & Addiction Coach, Your True North',
  'Anything you picked up can be put down.',
  'The Short Fuse, free for 14 days: https://yourtruenorth.me/shortfuse',
].join('\n')

// Cut-out photo and compass are transparent PNGs served from public/brand/email.
const SIGNATURE_HTML =
  "<table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"border-collapse:collapse;font-family:'Hanken Grotesk',Helvetica,Arial,sans-serif;margin-top:22px;\"><tr><td valign=\"bottom\" style=\"padding:0 18px 0 0;\"><img src=\"https://yourtruenorth.me/brand/email/true-cutout.png\" width=\"104\" height=\"88\" alt=\"True\" style=\"display:block;width:104px;height:auto;border:0;\"></td><td valign=\"middle\" style=\"font-family:'Hanken Grotesk',Helvetica,Arial,sans-serif;padding-bottom:4px;\"><div style=\"font-size:18px;line-height:22px;font-weight:700;color:#1D1C1A;\">True</div><div style=\"font-size:13px;line-height:19px;color:#5E5850;\">Anger &amp; Addiction Coach</div><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"margin-top:6px;\"><tr><td valign=\"middle\" style=\"padding-right:7px;\"><img src=\"https://yourtruenorth.me/brand/email/compass-ink.png\" width=\"18\" height=\"18\" alt=\"\" style=\"display:block;width:18px;height:18px;border:0;\"></td><td valign=\"middle\" style=\"font-family:'Hanken Grotesk',Helvetica,Arial,sans-serif;font-size:13px;line-height:18px;\"><a href=\"https://yourtruenorth.me\" style=\"color:#1D1C1A;text-decoration:none;font-weight:700;\">Your True North</a></td></tr></table><div style=\"font-size:13px;line-height:19px;padding-top:8px;color:#1D1C1A;font-style:italic;\">Anything you picked up can be put down.</div><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"margin-top:10px;border-collapse:separate;\"><tr><td style=\"background:#8A4B32;border-radius:3px;\"><a href=\"https://yourtruenorth.me/shortfuse\" style=\"display:inline-block;padding:7px 14px;font-family:'Hanken Grotesk',Helvetica,Arial,sans-serif;font-size:12px;line-height:16px;font-weight:700;color:#F3EEE6;text-decoration:none;\">The Short Fuse &middot; free for 14 days</a></td></tr></table></td></tr></table>"

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Plain-text reply to simple HTML: blank lines make paragraphs, single line breaks stay.
function bodyToHtml(text: string) {
  return text
    .split(/\n{2,}/)
    .map(p => `<p style="margin:0 0 12px;">${escapeHtml(p).replace(/\n/g, '<br>')}</p>`)
    .join('')
}

function authorised(request: NextRequest) {
  const expected = process.env.ASSISTANT_SECRET || ''
  const given = request.headers.get('x-assistant-secret') || ''
  if (!expected || given.length !== expected.length) return false
  return timingSafeEqual(Buffer.from(given), Buffer.from(expected))
}

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

// Message-IDs arrive with or without angle brackets; IMAP search and headers want them with.
function bracketed(id: string) {
  if (!id) return ''
  return id.startsWith('<') ? id : `<${id}>`
}

async function findDrafts(client: ImapFlow) {
  const boxes = await client.list()
  const special = boxes.find(b => b.specialUse === '\\Drafts')
  if (special) return special.path
  const named = boxes.find(b => /(^|[./])drafts$/i.test(b.path))
  return named ? named.path : 'Drafts'
}

const bare = (id: string) => id.replace(/^<|>$/g, '').trim().toLowerCase()

// Find the original email in INBOX. Some servers don't support searching by
// Message-ID header, so try that first (with and without brackets), then fall
// back to sender + subject over the last 30 days and match the Message-ID exactly.
async function findOriginal(client: ImapFlow, messageId: string, from: string, subject: string, debug: Record<string, unknown>): Promise<number | null> {
  const target = bare(messageId)
  debug.target = target
  const tries: Record<string, unknown>[] = []
  for (const value of [messageId, target]) {
    try {
      const uids = await client.search({ header: { 'message-id': value } }, { uid: true })
      tries.push({ header: value.slice(0, 12), hits: uids ? uids.length : 0 })
      if (uids && uids.length) { debug.tries = tries; return uids[uids.length - 1] }
    } catch (e) {
      tries.push({ header: value.slice(0, 12), error: String(e).slice(0, 80) })
    }
  }
  // Fallback: newest emails from the same sender (no date limit), match the Message-ID exactly.
  const queries: Record<string, unknown>[] = []
  if (from) queries.push({ from })
  if (subject) queries.push({ subject: subject.replace(/^re:\s*/i, '').slice(0, 100) })
  for (const query of queries) {
    let candidates: number[] = []
    try {
      candidates = (await client.search(query, { uid: true })) || []
    } catch (e) {
      tries.push({ by: Object.keys(query)[0], error: String(e).slice(0, 80) })
      continue
    }
    tries.push({ by: Object.keys(query)[0], hits: candidates.length })
    for (const uid of candidates.slice(-50).reverse()) {
      const msg = await client.fetchOne(String(uid), { envelope: true }, { uid: true })
      if (msg && msg.envelope?.messageId && bare(msg.envelope.messageId) === target) { debug.tries = tries; return uid }
    }
  }
  debug.tries = tries
  return null
}

export async function POST(request: NextRequest) {
  if (!authorised(request)) return NextResponse.json({ ok: false, error: 'Unauthorised' }, { status: 401 })
  if (!process.env.IMAP_PASSWORD) return NextResponse.json({ ok: false, error: 'IMAP_PASSWORD is not set' }, { status: 500 })

  let data: Record<string, unknown>
  try {
    data = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Body must be JSON' }, { status: 400 })
  }

  const to = clean(data.to, 320)
  const subject = clean(data.subject, 300)
  const body = clean(data.body, 20000)
  const originalId = bracketed(clean(data.messageId, 500))
  const references = clean(data.references, 4000)
  const flag = data.flag === true || data.flag === 'true'

  if (!body && !flag) return NextResponse.json({ ok: false, error: 'Nothing to do: send a body, flag, or both' }, { status: 400 })
  if (body && !to) return NextResponse.json({ ok: false, error: 'A draft needs "to"' }, { status: 400 })

  const client = new ImapFlow({
    host: IMAP_HOST,
    port: IMAP_PORT,
    secure: true,
    auth: { user: MAILBOX, pass: process.env.IMAP_PASSWORD },
    logger: false,
  })

  const result: { drafted: boolean; flagged: boolean; draftsFolder?: string; flagCheck?: Record<string, unknown> } = { drafted: false, flagged: false }

  try {
    await client.connect()

    if (body) {
      const replySubject = subject && !/^re:/i.test(subject) ? `Re: ${subject}` : subject || 'Re:'
      const raw = await new MailComposer({
        from: { name: FROM_NAME, address: MAILBOX },
        to,
        subject: replySubject,
        text: `${body}\n\n${SIGNATURE_TEXT}`,
        html: `<div style="font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:20px;">${bodyToHtml(body)}${SIGNATURE_HTML}</div>`,
        inReplyTo: originalId || undefined,
        references: [references, originalId].filter(Boolean).join(' ') || undefined,
      }).compile().build()

      const drafts = await findDrafts(client)
      await client.append(drafts, raw, ['\\Draft', '\\Seen'])
      result.drafted = true
      result.draftsFolder = drafts
    }

    if (!flag) {
      result.flagCheck = { skipped: 'flag was not true', received: String(data.flag ?? '(nothing)').slice(0, 40) }
    } else if (!originalId) {
      result.flagCheck = { skipped: 'no messageId received' }
    }

    if (flag && originalId) {
      const lock = await client.getMailboxLock('INBOX')
      try {
        const flagCheck: Record<string, unknown> = {}
        const uid = await findOriginal(client, originalId, to, subject, flagCheck)
        result.flagCheck = flagCheck
        if (uid) {
          await client.messageFlagsAdd([uid], ['\\Flagged'], { uid: true })
          result.flagged = true
        }
      } finally {
        lock.release()
      }
    }

    await client.logout()
    return NextResponse.json({ ok: true, ...result })
  } catch (error) {
    console.error('[assistant/draft] IMAP error:', error)
    try { await client.logout() } catch {}
    return NextResponse.json({ ok: false, error: 'Could not reach the mailbox', ...result }, { status: 502 })
  }
}
