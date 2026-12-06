'use client'
import { useState } from 'react'
import Script from 'next/script'
import { trackEvent } from '@/app/components/GoogleAnalytics'
import { Page, LightHero, Section, Lined, Btn, CALL_1TO1 } from '@/app/components/tn/ui'

const OPTIONS = ['1:1 Coaching Program', "The MAP (Men's Anger Programme)", 'Know Your North (KYN)', 'Individual Sessions (Breathwork/Energy)', 'Not sure yet - exploring options', 'Other']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', calling: '', support: '' })
  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const book = (e: React.FormEvent) => {
    e.preventDefault()
    trackEvent('book_discovery_call', { value: 5 })
    const w = window as any
    if (w.Calendly) {
      w.Calendly.initPopupWidget({
        url: CALL_1TO1,
        prefill: { name: form.name, email: form.email, customAnswers: { a1: form.calling, a2: form.support } },
      })
    } else {
      const params = new URLSearchParams()
      if (form.name) params.append('name', form.name)
      if (form.email) params.append('email', form.email)
      window.open(`${CALL_1TO1}?${params.toString()}`, '_blank')
    }
  }

  return (
    <Page>
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="afterInteractive" />
      <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />

      <LightHero title="Let's Talk" sub="Ready to explore what's possible? Let's have a real conversation." />

      <section>
        <div className="split" style={{ alignItems: 'start', paddingTop: 56, paddingBottom: 100 }}>
          <form className="tn-card sand" style={{ padding: 44, gap: 18 }} onSubmit={book}>
            <h2 className="t2">Discovery Call</h2>
            <p className="p">A conversation about where you are, where you want to go, and whether this work is right for you.</p>
            <div className="field"><label htmlFor="c-name">Name *</label><input id="c-name" name="name" required value={form.name} onChange={set} /></div>
            <div className="field"><label htmlFor="c-email">Email *</label><input id="c-email" name="email" type="email" required value={form.email} onChange={set} /></div>
            <div className="field"><label htmlFor="c-calling">What&apos;s led you to book this call? *</label><textarea id="c-calling" name="calling" required value={form.calling} onChange={set} /></div>
            <div className="field">
              <label htmlFor="c-support">What support are you looking for? *</label>
              <select id="c-support" name="support" required value={form.support} onChange={set}>
                <option value="">Select one...</option>
                {OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div className="row"><button type="submit" className="btn clay">Schedule Discovery Call →</button></div>
            <p style={{ fontSize: 14, color: '#5A554E' }}>Your info will be passed to Calendly for scheduling.</p>
          </form>
          <div className="stack s48">
            <div className="stack s16">
              <h3 className="t3">What to Expect</h3>
              <Lined items={['A 45-minute call', 'We explore where you are and where you want to go', "I share how I work and what's involved", "We see if there's mutual fit", 'No pressure, no hard sell', 'Complete confidentiality']} />
            </div>
            <div className="stack s16">
              <h3 className="t3">Before We Talk</h3>
              <p className="p">This work is intense. It&apos;s for people who are:</p>
              <Lined items={['Ready to feel their feelings', 'Tired of surface-level solutions', 'Committed to real change', 'Open to working with the body', 'Willing to be uncomfortable']} />
            </div>
          </div>
        </div>
      </section>

      <Section bg="sand" tight>
        <div className="grid w280" style={{ gap: 24 }}>
          <div className="tn-card paper"><h3 className="t3">Not Ready Yet?</h3><p className="p" style={{ fontSize: 16 }}>Start with the free resources in the Library. Come back when you&apos;re ready to go deeper.</p><div className="row"><Btn href="/library" kind="line">Explore Free Resources</Btn></div></div>
          <div className="tn-card paper"><h3 className="t3">The Short Fuse</h3><p className="p" style={{ fontSize: 16 }}>Free, 14 days. Five minutes a day to shift how you respond to anger.</p><div className="row"><Btn href="/shortfuse" kind="line">Start for free</Btn></div></div>
          <div className="tn-card paper"><h3 className="t3">Weekly Insights</h3><p className="p" style={{ fontSize: 16 }}>Raw thoughts on transformation</p><div className="row"><Btn href="/library" kind="line">Subscribe</Btn></div></div>
        </div>
      </Section>

      <Section bg="dark" width="mid" center tight>
        <p className="quote">&ldquo;Where you are now does not have to be where you end up.&rdquo;</p>
      </Section>
    </Page>
  )
}
