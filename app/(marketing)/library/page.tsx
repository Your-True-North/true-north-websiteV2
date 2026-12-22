'use client'

import { useState } from 'react'
import { trackEvent } from '@/app/components/GoogleAnalytics'
import { Page, Hero, Section } from '@/app/components/tn/ui'

type Resource = { kind: string; title: string; body: string; href?: string; cta?: string; soon?: boolean; photo?: string; pos?: string }

const RESOURCES: Resource[] = [
  { kind: 'Free · 14 days', title: 'The Short Fuse', body: 'A 14-day course to help you release anger without guilt, shame or bottling it up. Five minutes a day to shift how you respond.', href: '/shortfuse', cta: 'Start The Short Fuse →', photo: '/brand/sofa.jpg', pos: '72% 30%' },
  { kind: 'Free quiz · a few minutes', title: 'The Anger Decoder', body: "In a few minutes you'll get a first look at what might be driving your anger, whether it's loud or quiet.", href: '/anger-decoder', cta: 'Take the Anger Decoder →' },
  { kind: 'PDF Guide', title: 'Realistic Anger Management', body: 'Five simple actions to minimise your anger response', photo: 'https://images.unsplash.com/photo-1503198515498-d0bd9ed16902?w=900&q=70&auto=format&fit=crop', pos: 'center' },
  { kind: 'Video Series', title: 'The Space Method', body: 'Break old patterns in 14 days by shifting the way you see, feel, and move through life.', photo: 'https://images.unsplash.com/photo-1518893647222-31f6b0dc2fb6?w=900&q=70&auto=format&fit=crop', pos: 'center 60%' },
  { kind: 'Ebook', title: 'A Mans Guide to Knowing Himself', body: 'The knowledge every man must have if he wants to lead himself and his life.', photo: 'https://images.unsplash.com/photo-1627893363380-2700f33433a6?w=900&q=70&auto=format&fit=crop', pos: 'center 40%' },
  { kind: 'PDF Template', title: 'Integration Journal', body: 'Track your transformation with clear prompts to support reflection, processing, and growth.', photo: 'https://images.unsplash.com/photo-1638537690617-ebc561143de0?w=900&q=70&auto=format&fit=crop', pos: 'center' },
  { kind: 'PDF Guide', title: 'Retain or Release', body: "A Man's Guide to Sexual Energy Mastery - should you release or retain? Most men are leaking their power without knowing it.", photo: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?w=900&q=70&auto=format&fit=crop', pos: 'center' },
  { kind: 'Audio practice', title: 'Awaken The Truth', body: 'A 5-minute mind-body audio to help ignite and empower as you start your day.', soon: true, photo: 'https://images.unsplash.com/photo-1563223588-f99cf9bdc6d6?w=900&q=70&auto=format&fit=crop', pos: 'center' },
  { kind: 'Coming soon', title: 'More Resources Coming Soon', body: 'Additional tools and practices are being crafted to support your transformation journey.', soon: true },
]

const PDFS: Record<string, string> = {
  'Realistic Anger Management': '/Realistic_Anger_Management.pdf',
  'Integration Journal': '/Integration_Journal.pdf',
  'A Mans Guide to Knowing Himself': '/A_Mans_Guide_to_Knowing_Himself.pdf',
  'Retain or Release': 'https://yourtruenorth.me/retain-or-release.pdf',
}

const successMessage = (name: string) => {
  if (PDFS[name]) return 'Check your email - your resource is on its way and should arrive within the next few minutes.'
  if (name === 'The Space Method') return `Check your email to start your 14-day ${name}. You'll receive a new video each day.`
  return 'Check your email for your resource and welcome sequence.'
}

export default function Library() {
  const [selected, setSelected] = useState('')
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const open = (name: string) => {
    trackEvent('resource_click', { resource: name })
    setSelected(name); setError(''); setDone(false)
  }
  const close = () => { setSelected(''); setDone(false); setEmail(''); setFirstName('') }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true); setError('')
    try {
      const r = await fetch('/api/convertkit/subscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, firstName, resource: selected }),
      })
      const d = await r.json().catch(() => ({}))
      if (r.ok) {
        trackEvent('library_signup', { resource: selected })
        setDone(true)
        const pdf = PDFS[selected]
        if (pdf) {
          const a = document.createElement('a')
          a.href = pdf; a.download = pdf.split('/').pop() || ''
          document.body.appendChild(a); a.click(); document.body.removeChild(a)
        }
        setTimeout(close, 5000)
      } else setError(d.error || 'Failed to subscribe. Please try again.')
    } catch {
      setError('Connection error. Please try again.')
    } finally { setBusy(false) }
  }

  return (
    <Page>
      <Hero title="Free Resource Library" sub="Tools for your transformation journey. Each resource is designed to support your return to authentic power."
        photo="/brand/presenting.jpg" alt="True presenting" pos="75% 25%" phonePos="center 25%" />

      <Section>
        <div className="grid cards">
          {RESOURCES.map(r => (
            <div className="stack s16" key={r.title}>
              <div className={`cover${r.soon ? ' soon' : ''}${r.photo || !r.soon ? ' art' : ''}`}>
                {r.photo && <div className="cover-photo" style={{ backgroundImage: `url(${r.photo})`, backgroundPosition: r.pos || 'center' }} />}
                <div className="cover-top"><img src="/brand/compass-white.png" alt="" /><p className="kicker">{r.kind}</p></div>
                {(r.photo || !r.soon) && <p className="cover-title">{r.title}</p>}
              </div>
              <h3 className="t3">{r.title}</h3>
              <p className="p" style={{ fontSize: 16 }}>{r.body}</p>
              {r.soon ? <p style={{ fontSize: 14, color: '#5A554E' }}>Coming soon</p>
                : r.href ? <a href={r.href} style={{ color: '#8A4B32', fontWeight: 600 }}>{r.cta}</a>
                : <button onClick={() => open(r.title)} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', color: '#1D1C1A', fontWeight: 500, fontSize: 16, cursor: 'pointer' }}>Access Resource →</button>}
            </div>
          ))}
        </div>
      </Section>

      {selected && (
        <div role="dialog" aria-label={selected} onClick={close}
          style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(29,28,26,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div className="tn-card paper" style={{ width: 'min(460px, 100%)', position: 'relative' }} onClick={e => e.stopPropagation()}>
            <button onClick={close} aria-label="Close" style={{ position: 'absolute', top: 10, right: 14, background: 'none', border: 'none', fontSize: 26, cursor: 'pointer', color: '#5A554E' }}>×</button>
            {done ? (
              <>
                <h3 className="t3">Thank you.</h3>
                <p className="p sm">{successMessage(selected)}</p>
              </>
            ) : (
              <form onSubmit={submit} className="stack s16">
                <p className="kicker">Free resource</p>
                <h3 className="t3">{selected}</h3>
                <div className="field"><label htmlFor="lib-name">First name</label><input id="lib-name" required value={firstName} onChange={e => setFirstName(e.target.value)} /></div>
                <div className="field"><label htmlFor="lib-email">Email</label><input id="lib-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} /></div>
                <div className="row"><button type="submit" className="btn clay" disabled={busy}>{busy ? 'Sending...' : 'Send it to me'}</button></div>
                {error && <p className="p xs">{error}</p>}
              </form>
            )}
          </div>
        </div>
      )}
    </Page>
  )
}
