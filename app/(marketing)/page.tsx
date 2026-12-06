'use client'
import { useState, useEffect } from 'react'
import FoundingPopup from '@/app/components/FoundingPopup'
import { Page, Hero, Section, Split, Bar, Btn } from '@/app/components/tn/ui'
import { Videos } from '@/app/components/tn/Interactive'

export default function Home() {
  const [showFoundingPopup, setShowFoundingPopup] = useState(false)

  useEffect(() => {
    if (window.location.search.includes('join')) setShowFoundingPopup(true)
  }, [])

  return (
    <Page>
      <Hero
        title="Your patterns are a symptom of something deeper."
        sub="Anger. Addiction. ADHD? Can't settle, can't switch off, there in body and somewhere else in your head. Different faces of the same thing, and they cost you the same: your peace at home, your patience with the people you love, and the man you know you could be. Your body is still reacting to threats that no longer exist. This work goes to the root."
        photo="/brand/serious.jpg" pos="center 18%" phonePos="center top"
      >
        <div className="row">
          <Btn href="/work" kind="paper">Work With Me</Btn>
          <Btn href="/about" kind="linelight">My Story</Btn>
        </div>
      </Hero>

      <Section bg="sand">
        <div className="grid">
          <div className="stack">
            <h2 className="t2">Becoming who you really are.</h2>
            <p className="p">Without the stuff that pulled you away from your North: the armour, the habits and the reactions you picked up to get through.</p>
            <p className="p">That&apos;s the work. Strip back what was built for survival and meet what&apos;s been there the whole time.</p>
            <p className="p strong">Then feel from him, think from him, move from him and live from him.</p>
          </div>
          <div className="stack s14" style={{ justifyContent: 'center' }}>
            <p className="quote">&ldquo;You already have the answers. You just lost access to them. This work clears the way back.&rdquo;</p>
            <p className="p xs">Core Principle</p>
          </div>
        </div>
      </Section>

      <Bar>ICF Certified Transformational Coach · Somatic Therapy Practitioner (Gabor Maté trained) · Reiki Master · Breathwork Facilitator · 10+ years in men&apos;s transformation work</Bar>

      <Section>
        <div className="stack">
          <h2 className="t2">What we work with.</h2>
          <p className="p">Whatever brought you here, whether it&apos;s anger, addiction or a head that won&apos;t switch off, underneath it&apos;s the same nervous system running an old protection pattern. These are the four ways I work with it.</p>
        </div>
        <div className="grid w440">
          <div className="stack s10"><h3 className="t3">Somatic Therapy</h3><p className="p sm">Your body holds what your mind forgot. We work with sensation, breath and stored emotion to release trauma and restore safety in your nervous system. We work body first.</p></div>
          <div className="stack s10"><h3 className="t3">Breathwork</h3><p className="p sm">Your breath regulates everything. These sessions clear stuck energy, move emotion and create space for clarity and release. It&apos;s simple, powerful and ancient.</p></div>
          <div className="stack s10"><h3 className="t3">Energy Work</h3><p className="p sm">Your field carries more than feeling. It holds patterns, imprints and memory. This work clears what no longer belongs and restores your natural state of presence.</p></div>
          <div className="stack s10"><h3 className="t3">Integrative Coaching</h3><p className="p sm">Where it all comes together: nervous system, psychology, emotion and direction. We build the change, grounded in somatic practice and held by real accountability.</p></div>
        </div>
      </Section>

      <section className="sand" id="stories">
        <div className="wrap">
          <h2 className="t2">Men who did the work.</h2>
          <Videos />
        </div>
      </section>

      <Split photo="/brand/back.jpg" alt="True looking out over the mountains" pos="center 60%">
        <div className="stack">
          <h2 className="t2">We go to the root.</h2>
          <p className="p">A lot of what&apos;s out there teaches you to manage the symptoms, cope a bit better and think a bit differently.</p>
          <p className="p">This work goes underneath, into the body and into the patterns running your life without your permission, the parts of you that shut down years ago and never came back online.</p>
          <p className="p strong">When that shifts, you feel it at home first: more patience, less guilt, and more of you actually in the room.</p>
        </div>
      </Split>

      <Section bg="dark" width="narrow" center>
        <h2 className="t2">Ready to stop circling and start moving?</h2>
        <p className="p">The path isn&apos;t comfortable. But neither is staying where you are.</p>
        <div className="row"><Btn href="/contact" kind="clay">Book a Discovery Call</Btn></div>
      </Section>

      <FoundingPopup isOpen={showFoundingPopup} onClose={() => setShowFoundingPopup(false)} />
    </Page>
  )
}
