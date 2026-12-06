'use client'

import { useState } from 'react'
import { Page, Hero, Section, Split, Lined, Numbered } from '@/app/components/tn/ui'

const LOGOS = ['Takeda', 'Boehringer Ingelheim', 'dunnhumby', 'Apollo Insurance', 'Eventbrite', 'Marvel', 'Apple', 'Berkeley Group', 'Willmott Dixon', 'Orlebar Brown', 'Discover International', 'Synergy']
const SERVICES = ['Executive Coaching', 'Group Leadership Programme', 'Breathwork & Nervous System Workshop', 'Bespoke Retreat', 'Other / Not sure yet']

const OFFERS = [
  { title: 'One-to-One Executive Coaching', body: 'Deep individual work for leaders navigating pressure, transition or growth. Six to twelve month engagements built around what your leader actually needs.' },
  { title: 'Group Leadership Programmes', body: 'Cohort-based programmes combining somatic awareness, emotional intelligence and strategic thinking. Designed for leadership teams and high-potential cohorts.' },
  { title: 'Breathwork & Nervous System Workshops', body: 'Evidence-based group sessions that create immediate shifts in regulation, presence and team connection. Half-day and full-day formats available.' },
  { title: 'Bespoke Retreats', body: 'Full-day and residential experiences designed in collaboration with your organisation. We build the container; you bring the people who need it most.' },
]

function ContactForm({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ name: '', organisation: '', email: '', serviceInterest: '', message: '' })
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setBusy(true); setError('')
    try {
      const r = await fetch('/api/contact/organisations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const d = await r.json().catch(() => ({}))
      if (d.success) setDone(true)
      else setError('Something went wrong. Please email navigate@yourtruenorth.me directly.')
    } catch {
      setError('Something went wrong. Please email navigate@yourtruenorth.me directly.')
    } finally { setBusy(false) }
  }

  return (
    <div role="dialog" aria-label="Get in touch" onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(29,28,26,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, overflowY: 'auto' }}>
      <div className="tn-card paper" style={{ width: 'min(520px, 100%)', position: 'relative', margin: 'auto' }} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close" style={{ position: 'absolute', top: 10, right: 14, background: 'none', border: 'none', fontSize: 26, cursor: 'pointer', color: '#5A554E' }}>×</button>
        {done ? (
          <>
            <h3 className="t3">Thank you.</h3>
            <p className="p sm">I&apos;ll be in touch shortly. In the meantime, feel free to reach out directly by email or WhatsApp.</p>
          </>
        ) : (
          <form onSubmit={submit} className="stack s16">
            <p className="kicker">Get in touch</p>
            <h3 className="t3">Let&apos;s have a conversation</h3>
            <p className="p sm">Tell me about your organisation and what you&apos;re looking to achieve. I read every enquiry personally.</p>
            <div className="field"><label htmlFor="o-name">Name *</label><input id="o-name" name="name" required value={form.name} onChange={set} /></div>
            <div className="field"><label htmlFor="o-org">Organisation</label><input id="o-org" name="organisation" value={form.organisation} onChange={set} /></div>
            <div className="field"><label htmlFor="o-email">Email *</label><input id="o-email" name="email" type="email" required value={form.email} onChange={set} /></div>
            <div className="field">
              <label htmlFor="o-svc">Service interest</label>
              <select id="o-svc" name="serviceInterest" value={form.serviceInterest} onChange={set}>
                <option value="">Select a service</option>
                {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="field"><label htmlFor="o-msg">Message *</label><textarea id="o-msg" name="message" required value={form.message} onChange={set} /></div>
            <div className="row"><button type="submit" className="btn clay" disabled={busy}>{busy ? 'Sending...' : 'Send a message'}</button></div>
            {error && <p className="p xs">{error}</p>}
            <p style={{ fontSize: 14, color: '#5A554E' }}>navigate@yourtruenorth.me · <a href="https://wa.me/447449052909" target="_blank" rel="noreferrer" style={{ color: '#5A554E', textDecoration: 'underline' }}>WhatsApp</a></p>
          </form>
        )}
      </div>
    </div>
  )
}

export default function Organisations() {
  const [open, setOpen] = useState(false)
  const Talk = ({ kind = 'clay', label = 'Get in touch' }: { kind?: string; label?: string }) =>
    <button className={`btn ${kind}`} onClick={() => setOpen(true)}>{label}</button>

  return (
    <Page>
      <Hero kicker="For Organisations" title="When your people are well, your organisation performs"
        sub="I deliver evidence-based leadership coaching, breathwork and group programmes to organisations that understand the connection between inner wellbeing and outer performance."
        photo="/brand/breathwork.jpg" alt="True facilitating a breathwork session" pos="center 30%" phonePos="center 28%" left={46}
        shade="#1D1C1A 0%, #1D1C1A 45%, rgba(29,28,26,0.4) 52%, rgba(29,28,26,0) 62%">
        <div className="row">
          <Talk kind="paper" label="Let's have a conversation" />
          <a className="btn linelight" href="#services">View my services</a>
        </div>
      </Hero>

      <div className="dark" style={{ borderTop: '1px solid rgba(243,238,230,0.08)' }}>
        <div className="wrap center" style={{ paddingTop: 44, paddingBottom: 56, gap: 26 }}>
          <p className="kicker">Trusted by global organisations</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '18px 44px' }}>
            {LOGOS.map(l => <span key={l} style={{ fontSize: 15, letterSpacing: 1, textTransform: 'uppercase', color: '#D8D1C5' }}>{l}</span>)}
          </div>
        </div>
      </div>

      <Section>
        <div className="grid w440">
          <div className="stack">
            <p className="kicker">The challenge</p>
            <h2 className="t2">The performance gap most organisations don&apos;t talk about</h2>
            <p className="p">Burnout, disconnection and reactive leadership are costly, yet most interventions address symptoms rather than root causes. I work at the level where lasting change actually happens.</p>
          </div>
          <div className="stack">
            <p className="kicker">What I see</p>
            <Lined items={[
              "Leaders who can't regulate themselves can't lead others effectively",
              'Stress and disconnection are contagious, and so is calm',
              'Sustainable performance needs an embodied foundation as well as an intellectual one',
              'The body holds the patterns that hold organisations back',
            ]} />
          </div>
        </div>
      </Section>

      <section className="sand" id="services">
        <div className="wrap">
          <div className="stack">
            <p className="kicker">What I offer</p>
            <h2 className="t2">Programmes tailored to what your organisation actually needs</h2>
          </div>
          <div className="grid w440"><Numbered items={OFFERS} /></div>
        </div>
      </section>

      <Split photo="/brand/presenting.jpg" alt="True presenting" pos="75% 30%">
        <div className="stack s28">
          <div className="stack">
            <p className="kicker">My approach</p>
            <h2 className="t2">Three principles that guide everything I do</h2>
          </div>
          <div className="stack s10"><h3 className="t3">Somatic</h3><p className="p sm">I work with the body as well as the mind. Nervous system regulation is the foundation of sustainable leadership.</p></div>
          <div className="stack s10"><h3 className="t3">Systemic</h3><p className="p sm">Individual change ripples outward. I look at the person, the team and the organisational field together to create lasting impact.</p></div>
          <div className="stack s10"><h3 className="t3">Sustained</h3><p className="p sm">I build capacity that stays with your people after the engagement ends, and compounds over time.</p></div>
        </div>
      </Split>

      <Section bg="dark" width="mid">
        <div className="stack s14">
          <p className="quote">&ldquo;The most impactful leadership development I&apos;ve experienced in twenty years. It changed how I lead — and how I live.&rdquo;</p>
          <p className="p xs">Director, Fortune 500 company</p>
        </div>
        <Lined items={['✓ Confidential and fully tailored to your context', '✓ Works alongside existing L&D programmes', '✓ Evidence-based somatic methodology', '✓ Measurable outcomes agreed upfront']} />
      </Section>

      <Split photo="/brand/serious.jpg" alt="True" pos="center 20%">
        <div className="stack">
          <p className="kicker">Who you&apos;ll work with</p>
          <h2 className="t2">True</h2>
          <p className="kicker">Founder · Somatic Therapy Practitioner</p>
          <p className="p">True is a leadership coach, breathwork facilitator and somatic practitioner with over a decade of experience working with executives, founders and high-performance teams across Europe and the US.</p>
          <p className="p">His work draws on Somatic Experiencing, nervous system science and depth psychology to create the conditions for real, lasting change at both the individual and organisational level.</p>
          <div className="row"><Talk kind="ink" /></div>
        </div>
      </Split>

      <Section bg="sand" width="narrow" center>
        <p className="kicker">Get in touch</p>
        <h2 className="t2">Support your people.<br />Strengthen performance.</h2>
        <p className="p">I read every enquiry personally. If we&apos;re a good fit, we&apos;ll schedule a no-commitment conversation about what&apos;s possible for your organisation.</p>
        <div className="row"><Talk /></div>
        <p className="p strong" style={{ fontSize: 16 }}>navigate@yourtruenorth.me · WhatsApp +44 7449 052909</p>
      </Section>

      <Section width="mid" center tight>
        <p style={{ fontSize: 13, lineHeight: 1.7, color: '#5A554E' }}>Your True North is a trading name of Mason Roberts. All coaching, breathwork and energy healing services are provided for personal development purposes only and do not constitute medical, psychological or therapeutic treatment. If you are experiencing a mental health crisis please contact a qualified medical professional. Confidentiality is maintained throughout all client relationships.</p>
      </Section>

      {open && <ContactForm onClose={() => setOpen(false)} />}
    </Page>
  )
}
