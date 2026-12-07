'use client'

import React, { useState } from 'react'
import { PlayIcon } from './ui'

export type Video = { id: string; title: string; sub: string }

export const CLIENT_VIDEOS: Video[] = [
  { title: 'From Chaos to Clarity', sub: 'Real Client Story', id: '7Y1upKm8bZk' },
  { title: 'Breaking the Cycle', sub: 'Authentic Transformation', id: 'ubCK70jYQDI' },
  { title: 'Finding My Power', sub: 'Client Journey', id: 'UfbMIxlCzgM' },
  { title: 'The Return Journey', sub: 'Deep Work Results', id: 'n8_muJ84AbU' },
]

/** Client videos: thumbnail with a play ring, swaps to the YouTube player on tap. */
export function Videos({ videos = CLIENT_VIDEOS }: { videos?: Video[] }) {
  const [playing, setPlaying] = useState<string | null>(null)
  return (
    <div className="grid w220">
      {videos.map(v => (
        <div className="vid" key={v.id}>
          {playing === v.id ? (
            <div className="vid-box">
              <iframe src={`https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`} title={v.title}
                allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            </div>
          ) : (
            <button className="vid-box" onClick={() => setPlaying(v.id)} aria-label={`Play ${v.title}`}>
              <img src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`} alt="" />
              <span className="ring"><span><PlayIcon color="#F3EEE6" /></span></span>
            </button>
          )}
          <p style={{ fontWeight: 600, fontSize: 17 }}>{v.title}</p>
          <p style={{ fontSize: 14, color: '#5A554E' }}>{v.sub}</p>
        </div>
      ))}
    </div>
  )
}

/** One video behind a round play button (e.g. Alex's story). Opens in a light box. */
export function PlayButton({ id, label }: { id: string; label: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="play" aria-label={label} onClick={() => setOpen(true)}><PlayIcon /></button>
      {open && (
        <div role="dialog" aria-label={label} onClick={() => setOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(29,28,26,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ width: 'min(960px, 100%)', aspectRatio: '16/9' }} onClick={e => e.stopPropagation()}>
            <iframe src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`} title={label}
              style={{ width: '100%', height: '100%', border: 0, borderRadius: 3 }} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close"
            style={{ position: 'absolute', top: 20, right: 24, background: 'none', border: 'none', color: '#F3EEE6', fontSize: 30, cursor: 'pointer' }}>×</button>
        </div>
      )}
    </>
  )
}

/** Questions that open to show the answer. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="faq">
      {items.map((it, i) => (
        <div key={i}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            <span>{it.q}</span><span style={{ color: '#5A554E', fontSize: 22 }}>{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <div className="ans"><p className="p">{it.a}</p></div>}
        </div>
      ))}
    </div>
  )
}

/** "Join the Waitlist" button that opens a small email form (KYN). Posts to /api/convertkit/waitlist. */
export function WaitlistButton({ kind = 'clay', label = 'Join the Waitlist' }: { kind?: 'clay' | 'paper' | 'ink'; label?: string }) {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true); setMsg('')
    try {
      const r = await fetch('/api/convertkit/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })
      const d = await r.json().catch(() => ({}))
      if (r.ok) {
        try { (window as any).gtag?.('event', 'cor_waitlist_join') } catch {}
        setMsg('success')
      } else setMsg(d.error || 'Something went wrong. Please try again.')
    } catch {
      setMsg('Connection error. Please try again.')
    } finally { setBusy(false) }
  }

  return (
    <>
      <button className={`btn ${kind}`} onClick={() => setOpen(true)}>{label}</button>
      {open && (
        <div role="dialog" aria-label="Join the waitlist" onClick={() => setOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(29,28,26,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div className="tn-card paper" style={{ width: 'min(460px, 100%)', position: 'relative', textAlign: 'left', color: '#1D1C1A' }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setOpen(false)} aria-label="Close" style={{ position: 'absolute', top: 10, right: 14, background: 'none', border: 'none', fontSize: 26, cursor: 'pointer', color: '#5A554E' }}>×</button>
            {msg === 'success' ? (
              <>
                <h3 className="t3">You&apos;re on the list.</h3>
                <p className="p sm">We&apos;ll be in touch when doors open. Keep doing the work in the meantime.</p>
              </>
            ) : (
              <form onSubmit={submit} className="stack s16">
                <h3 className="t3">Join the Waitlist</h3>
                <p className="p sm">Be first to know when Know Your North opens.</p>
                <div className="field">
                  <label htmlFor="wl-email">Email</label>
                  <input id="wl-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" />
                </div>
                <div className="row"><button type="submit" className="btn clay" disabled={busy}>{busy ? 'Submitting...' : 'Join the Waitlist'}</button></div>
                {msg && <p className="p xs">{msg}</p>}
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}

/** Booking button: opens the Calendly page over the site (pop-up), so the visitor never leaves. Falls back to a new tab. */
export function BookButton({ url, kind = 'clay', children }: { url: string; kind?: 'clay' | 'paper' | 'ink' | 'line' | 'linelight'; children: React.ReactNode }) {
  const ensure = () => {
    if (typeof document === 'undefined') return
    if (!document.getElementById('calendly-css')) {
      const l = document.createElement('link'); l.id = 'calendly-css'; l.rel = 'stylesheet'
      l.href = 'https://assets.calendly.com/assets/external/widget.css'; document.head.appendChild(l)
    }
    if (!document.getElementById('calendly-js')) {
      const s = document.createElement('script'); s.id = 'calendly-js'; s.async = true
      s.src = 'https://assets.calendly.com/assets/external/widget.js'; document.body.appendChild(s)
    }
  }
  const open = (e: React.MouseEvent) => {
    e.preventDefault()
    try { (window as any).gtag?.('event', 'book_call_click', { url }) } catch {}
    const w = window as any
    if (w.Calendly?.initPopupWidget) { w.Calendly.initPopupWidget({ url }); return }
    ensure()
    let tries = 0
    const t = setInterval(() => {
      tries++
      if (w.Calendly?.initPopupWidget) { clearInterval(t); w.Calendly.initPopupWidget({ url }) }
      else if (tries > 25) { clearInterval(t); window.open(url, '_blank', 'noopener') }
    }, 120)
  }
  return <a className={`btn ${kind}`} href={url} onClick={open} onMouseEnter={ensure} onFocus={ensure}>{children}</a>
}
