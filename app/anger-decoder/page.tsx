'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { trackEvent } from '../components/GoogleAnalytics'
import TnNav from '../components/tn/TnNav'
import '../components/tn/tn.css'
import { PROMISE } from '../../lib/anger-decoder/config'
import {
  FREETEXT_QUESTION_ID,
  QUESTIONS,
  ROOT_NAMES,
  ROOT_ONE_LINERS,
  getQuestion,
  type Root,
} from '../../lib/anger-decoder/questions'
import { interstitialForLeader } from '../../lib/anger-decoder/interstitials'
import { scoreAnswers, type AnswerMap } from '../../lib/anger-decoder/score'

/* ── palette: site brand (brand.md). Clay only on the sign-up button. ── */
const GROUND = '#FAF9F6'
const TYPE = '#1D1C1A'
const TYPE_DIM = '#5A554E'
const HAIRLINE = 'rgba(29,28,26,0.15)'
const SAND = '#EEECE7'
const ACCENT = '#8A4B32'

const GROTESK =
  "'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
const SERIF = GROTESK

type FlowItem = { kind: 'question'; id: string } | { kind: 'interstitial' }

type Door = 'unsure' | 'know'

/* Shared by both doors. The "Am I angry?" door adds a1 and a2 in front. */
const SHARED_FLOW: FlowItem[] = [
  { kind: 'question', id: 'q1' },
  { kind: 'question', id: 'q2' },
  { kind: 'question', id: 'q3' },
  { kind: 'question', id: 'q4' },
  { kind: 'question', id: 'q5' },
  { kind: 'interstitial' },
  { kind: 'question', id: 'q7' },
  { kind: 'question', id: 'q9' },
  { kind: 'question', id: 'q_safety' },
  { kind: 'question', id: 'q10' },
  { kind: 'question', id: 'q11' },
  { kind: 'question', id: FREETEXT_QUESTION_ID },
]

const FLOWS: Record<Door, FlowItem[]> = {
  unsure: [{ kind: 'question', id: 'a1' }, { kind: 'question', id: 'a2' }, ...SHARED_FLOW],
  know: SHARED_FLOW,
}

type Stage = 'landing' | 'flow' | 'gate' | 'result'

export default function AngerDecoderPage() {
  const [stage, setStage] = useState<Stage>('landing')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerMap>({})
  const [email, setEmail] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ dominant: Root; closeCall: boolean; safety: boolean } | null>(null)
  const [sent, setSent] = useState(false)
  const [door, setDoor] = useState<Door>('know')
  const FLOW = FLOWS[door]
  const [videoFailed, setVideoFailed] = useState(false)

  const stageRef = useRef(stage)
  const answersRef = useRef(answers)
  answersRef.current = answers
  const indexRef = useRef(index)
  useEffect(() => {
    stageRef.current = stage
    indexRef.current = index
  }, [stage, index])

  /* decoder_abandon on unload, carrying the last question index */
  useEffect(() => {
    const onLeave = () => {
      if (stageRef.current === 'result' || stageRef.current === 'landing') return
      trackEvent('decoder_abandon', { last_question_index: indexRef.current })
    }
    window.addEventListener('pagehide', onLeave)
    return () => window.removeEventListener('pagehide', onLeave)
  }, [])

  const current = FLOW[index]

  const leader: Root = useMemo(() => scoreAnswers(answers).dominant, [answers])
  const interstitial = useMemo(() => interstitialForLeader(leader), [leader])

  const start = useCallback((chosen: Door) => {
    trackEvent('decoder_start', { door: chosen })
    setDoor(chosen)
    setAnswers({})
    setStage('flow')
    setIndex(0)
  }, [])

  const goNext = useCallback(() => {
    setIndex((i) => {
      const next = i + 1
      if (FLOW[i]?.kind === 'question' && FLOW[i].id === 'q5') {
        trackEvent('decoder_q6_reached', {})
      }
      if (next >= FLOW.length) {
        // Show the short answer first; the email form for the full breakdown sits under it.
        const scored = scoreAnswers(answersRef.current)
        trackEvent('decoder_complete', {})
        trackEvent('decoder_result_shown', { root: scored.dominant })
        setResult({ dominant: scored.dominant, closeCall: scored.closeCall, safety: scored.flagSafety })
        setSent(false)
        setStage('result')
        return i
      }
      return next
    })
  }, [FLOW])

  const goBack = useCallback(() => {
    setError(null)
    setIndex((i) => Math.max(0, i - 1))
    setStage((s) => (s === 'gate' ? 'flow' : s))
  }, [])

  const setSingle = useCallback(
    (questionId: string, optionId: string) => {
      setAnswers((a) => ({ ...a, [questionId]: optionId }))
      window.setTimeout(goNext, 180)
    },
    [goNext]
  )

  const toggleMulti = useCallback((questionId: string, optionId: string, max: number) => {
    setAnswers((a) => {
      const currentValue = Array.isArray(a[questionId]) ? (a[questionId] as string[]) : []
      if (currentValue.includes(optionId)) {
        return { ...a, [questionId]: currentValue.filter((v) => v !== optionId) }
      }
      if (currentValue.length >= max) return a
      return { ...a, [questionId]: [...currentValue, optionId] }
    })
  }, [])

  const submit = useCallback(async () => {
    setError(null)
    setSending(true)
    trackEvent('decoder_email_submit', {})
    try {
      const res = await fetch('/api/anger-decoder/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, answers }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      trackEvent('decoder_result_delivered', { root: data.dominant })
      setSent(true)
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }, [email, answers])

  const progress =
    stage === 'landing'
      ? 0
      : stage === 'result'
        ? 1
        : stage === 'gate'
          ? 1
          : (index + 1) / (FLOW.length + 1)

  return (
    <main
      className="tn"
      style={{
        minHeight: '100vh',
        background: GROUND,
        color: TYPE,
        fontFamily: GROTESK,
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      <style>{`
        @keyframes kynRise {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: none; }
        }
        .kyn-screen { animation: kynRise 200ms ease both; }
        .kyn-row {
          display: block; width: 100%; text-align: left;
          background: ${SAND}; border: 1px solid transparent; border-radius: 3px;
          color: ${TYPE}; font-family: ${GROTESK}; font-size: 1.0625rem;
          line-height: 1.45; padding: 1.05rem 1.25rem; min-height: 60px; cursor: pointer;
          margin: 0 0 10px; transition: background 200ms ease, color 200ms ease;
        }
        .kyn-row:hover { border-color: rgba(29,28,26,0.35); }
        .kyn-row[data-selected="true"] { background: ${TYPE}; color: ${GROUND}; }
        .kyn-row:focus-visible, .kyn-btn:focus-visible, .kyn-input:focus-visible {
          outline: 1px solid ${TYPE}; outline-offset: 3px;
        }
        .kyn-btn {
          background: none; border: none; color: ${TYPE}; font-family: ${GROTESK};
          font-size: 1rem; font-weight: 500; cursor: pointer;
          padding: 0.9rem 0; min-height: 48px; transition: opacity 200ms ease;
        }
        .kyn-btn.primary { background: ${TYPE}; color: ${GROUND}; border-radius: 3px; padding: 1rem 1.9rem; }
        .kyn-btn.outline { border: 1px solid ${TYPE}; border-radius: 3px; padding: calc(1rem - 1px) calc(1.9rem - 1px); }
        .kyn-btn.clay { background: ${ACCENT}; color: #FFFFFF; border-radius: 3px; padding: 1rem 1.9rem; }
        .kyn-btn[disabled] { opacity: 0.35; cursor: default; }
        .kyn-input {
          width: 100%; background: none; border: none;
          border-bottom: 1px solid ${HAIRLINE}; color: ${TYPE};
          font-family: ${GROTESK}; font-size: 1.0625rem; padding: 0.9rem 0;
          min-height: 52px;
        }
        .kyn-input::placeholder { color: rgba(29,28,26,0.4); }
        @media (min-width: 700px) {
          .kyn-q { font-size: 2.125rem !important; }
        }
      `}</style>

      <header className="tn-navbar"><TnNav /></header>

      {/* progress: one thin line, no percentage, no step count */}
      <div
        aria-hidden
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: HAIRLINE,
          zIndex: 10,
        }}
      >
        <div
          style={{
            height: '1px',
            width: `${Math.round(progress * 100)}%`,
            background: TYPE,
            transition: 'width 200ms ease',
          }}
        />
      </div>

      <div
        style={{
          maxWidth: '620px',
          margin: '0 auto',
          padding: '5.5rem 1.5rem 4rem',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {stage === 'landing' && (
          <div className="kyn-screen">
            <div
              role="heading"
              aria-level={1}
              className="kyn-q"
              style={{
                fontSize: '1.75rem',
                lineHeight: 1.15,
                letterSpacing: '-0.025em',
                fontWeight: 500,
                marginBottom: '1rem',
              }}
            >
              {PROMISE}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '2rem' }}>
              <button className="kyn-btn primary" onClick={() => start('unsure')}>
                Am I angry?
              </button>
              <button className="kyn-btn outline" onClick={() => start('know')}>
                I&rsquo;m angry. Where&rsquo;s it coming from?
              </button>
            </div>
          </div>
        )}

        {stage === 'flow' && current?.kind === 'interstitial' && (
          <div className="kyn-screen" key="interstitial">
            {interstitial.body.map((line, i) => (
              <p
                key={i}
                style={{
                  fontSize: '1.0625rem',
                  lineHeight: 1.6,
                  margin: '0 0 1.25rem',
                  color: i === interstitial.body.length - 1 ? TYPE_DIM : TYPE,
                }}
              >
                {line}
              </p>
            ))}

            {!videoFailed && (
              <video
                src={interstitial.videoSrc}
                muted
                playsInline
                preload="metadata"
                controls
                onError={() => setVideoFailed(true)}
                onPlay={() =>
                  trackEvent('decoder_interstitial_play', { variant: interstitial.variant })
                }
                style={{ width: '100%', margin: '1.5rem 0 0', display: 'block' }}
              />
            )}

            <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem' }}>
              <button className="kyn-btn primary" onClick={goNext}>
                Continue
              </button>
              <button className="kyn-btn" onClick={goBack} style={{ color: TYPE_DIM }}>
                Back
              </button>
            </div>
          </div>
        )}

        {stage === 'flow' && current?.kind === 'question' && (
          <QuestionScreen
            key={current.id}
            questionId={current.id}
            answers={answers}
            onSingle={setSingle}
            onToggleMulti={toggleMulti}
            onFreeText={(value) =>
              setAnswers((a) => ({ ...a, [FREETEXT_QUESTION_ID]: value }))
            }
            onNext={goNext}
            onBack={goBack}
            canGoBack={index > 0}
          />
        )}

        {stage === 'gate' && (
          <div className="kyn-screen" key="gate">
            <p
              className="kyn-q"
              style={{
                fontSize: '1.75rem',
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                fontWeight: 500,
                margin: '0 0 2rem',
              }}
            >
              Your breakdown is longer than a screen, so I&rsquo;ll send it to you.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!sending) submit()
              }}
            >
              <input
                className="kyn-input"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                placeholder="Your email"
                aria-label="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem' }}>
                <button className="kyn-btn clay" type="submit" disabled={sending || !email}>
                  {sending ? 'Sending' : 'Send it to me'}
                </button>
                <button
                  className="kyn-btn"
                  type="button"
                  onClick={goBack}
                  style={{ color: TYPE_DIM }}
                >
                  Back
                </button>
              </div>
            </form>
            {error && (
              <p style={{ color: ACCENT, fontSize: '0.875rem', marginTop: '1rem' }}>{error}</p>
            )}
            <p style={{ fontSize: '0.75rem', color: TYPE_DIM, marginTop: '2.5rem', lineHeight: 1.6 }}>
              I will send you your breakdown and follow up practices. You can leave at any
              time.{' '}
              <a href="/privacy" style={{ color: TYPE_DIM, textDecoration: 'underline' }}>
                Privacy policy
              </a>
              .
            </p>
          </div>
        )}

        {stage === 'result' && result && (
          <div className="kyn-screen" key="result">
            <p style={{ fontSize: '1.0625rem', lineHeight: 1.5, color: TYPE_DIM, margin: '0 0 1rem' }}>
              {result.closeCall
                ? 'Your answers could point to more than one thing, but the main thing we\u2019re picking up is'
                : 'Your answers point to'}
            </p>
            {/* Root name: brand type, ink. */}
            <p
              style={{
                fontFamily: SERIF,
                fontSize: 'clamp(2.75rem, 12vw, 4.5rem)',
                lineHeight: 1,
                letterSpacing: '-0.02em',
                fontWeight: 500,
                color: TYPE,
                margin: '0 0 1.75rem',
              }}
            >
              {ROOT_NAMES[result.dominant]}
            </p>
            <p style={{ fontSize: '1.0625rem', lineHeight: 1.6, margin: '0 0 2.5rem' }}>
              {ROOT_ONE_LINERS[result.dominant]}
            </p>
            {sent ? (
              <p style={{ fontSize: '0.9375rem', color: TYPE_DIM, lineHeight: 1.6 }}>
                It&rsquo;s on its way to your inbox.
              </p>
            ) : (
              <div>
                <p style={{ fontSize: '1.25rem', lineHeight: 1.35, fontWeight: 500, margin: '0 0 1.25rem' }}>
                  Want the full breakdown of what this means for you?
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (!sending) submit()
                  }}
                >
                  <input
                    className="kyn-input"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    placeholder="Your email"
                    aria-label="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <div style={{ marginTop: '1.25rem' }}>
                    <button className="kyn-btn clay" type="submit" disabled={sending || !email}>
                      {sending ? 'Sending' : 'Send me the full breakdown'}
                    </button>
                  </div>
                </form>
                {error && (
                  <p style={{ color: ACCENT, fontSize: '0.875rem', marginTop: '1rem' }}>{error}</p>
                )}
                <p style={{ fontSize: '0.75rem', color: TYPE_DIM, marginTop: '1.5rem', lineHeight: 1.6 }}>
                  I will send you your breakdown and follow up practices. You can leave at any
                  time.{' '}
                  <a href="/privacy" style={{ color: TYPE_DIM, textDecoration: 'underline' }}>
                    Privacy policy
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}

/* ────────────────────────────────────────────────────────────── */

function QuestionScreen({
  questionId,
  answers,
  onSingle,
  onToggleMulti,
  onFreeText,
  onNext,
  onBack,
  canGoBack,
}: {
  questionId: string
  answers: AnswerMap
  onSingle: (questionId: string, optionId: string) => void
  onToggleMulti: (questionId: string, optionId: string, max: number) => void
  onFreeText: (value: string) => void
  onNext: () => void
  onBack: () => void
  canGoBack: boolean
}) {
  const question = getQuestion(questionId)
  if (!question) return null

  const value = answers[questionId]
  const selected = Array.isArray(value) ? value : value ? [value] : []
  const isMulti = question.type === 'multi'
  const max = question.maxSelections ?? 1

  return (
    <div className="kyn-screen">
      <p
        className="kyn-q"
        style={{
          fontSize: '1.75rem',
          lineHeight: 1.2,
          letterSpacing: '-0.025em',
          fontWeight: 500,
          margin: '0 0 1rem',
        }}
      >
        {question.prompt}
      </p>

      {question.helper && (
        <p
          style={{
            fontSize: '0.9375rem',
            lineHeight: 1.55,
            color: TYPE_DIM,
            margin: '0 0 1.75rem',
          }}
        >
          {question.helper}
        </p>
      )}

      {question.type === 'freetext' ? (
        <>
          <textarea
            className="kyn-input"
            rows={6}
            placeholder="However much or little you want"
            aria-label={question.prompt}
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => onFreeText(e.target.value)}
            style={{ resize: 'vertical', lineHeight: 1.6, marginTop: '0.5rem' }}
          />
          <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem' }}>
            <button className="kyn-btn primary" onClick={onNext}>
              Continue
            </button>
            <button className="kyn-btn" onClick={onNext} style={{ color: TYPE_DIM }}>
              Skip
            </button>
            {canGoBack && (
              <button className="kyn-btn" onClick={onBack} style={{ color: TYPE_DIM }}>
                Back
              </button>
            )}
          </div>
        </>
      ) : (
        <>
          <div
            role={isMulti ? 'group' : 'radiogroup'}
            aria-label={question.prompt}
            style={{ marginTop: question.helper ? 0 : '1.75rem' }}
          >
            {question.options?.map((option) => {
              const isSelected = selected.includes(option.id)
              return (
                <button
                  key={option.id}
                  type="button"
                  role={isMulti ? 'checkbox' : 'radio'}
                  aria-checked={isSelected}
                  data-selected={isSelected}
                  className="kyn-row"
                  onClick={() =>
                    isMulti
                      ? onToggleMulti(questionId, option.id, max)
                      : onSingle(questionId, option.id)
                  }
                >
                  {option.label}
                </button>
              )
            })}
          </div>

          <div style={{ display: 'flex', gap: '2rem', marginTop: '1.75rem' }}>
            {isMulti && (
              <button className="kyn-btn primary" onClick={onNext} disabled={selected.length === 0}>
                Continue
              </button>
            )}
            {canGoBack && (
              <button className="kyn-btn" onClick={onBack} style={{ color: TYPE_DIM }}>
                Back
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
