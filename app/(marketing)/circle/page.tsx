import { Page, Hero, Section, Lined, Numbered } from '@/app/components/tn/ui'
import { WaitlistButton } from '@/app/components/tn/Interactive'

const inside = [
  { title: 'Two live deep sessions each month', body: 'Built around expansion topics that reveal the pattern underneath your decisions. You apply them to your real-life situations so the work moves you forward, as well as inward.' },
  { title: 'Two somatic regulation sessions', body: "To help release what's been stuck and weighing you down. We build real capacity you can use." },
  { title: 'Quarterly community goal mapping review', body: "So you know exactly where you're tightening and where you're slipping." },
  { title: 'Exclusive supporting content', body: 'We take a holistic approach: somatics, the psyche, and grounded spiritual perspectives. Because understanding how and why you operate is one of the most powerful forms of growth.' },
  { title: 'Private community', body: "A private community of men doing the work properly. Big egos trying to out-perform don't last long here." },
]

const how = [
  { title: 'See it.', body: "Catch the pattern that is running while understanding what's underneath it." },
  { title: 'Regulate it.', body: "Your body still holds what the mind doesn't want to deal with. We release what's been stored over the years and build the capacity to hold pressure without reverting, through breathwork, somatic work and practical tools that stop the spiral before it starts." },
  { title: 'Become it.', body: 'Who does your goal require you to be? We close that gap. This cycle repeats, applied to real situations, until the old programme loses its grip and we rewrite a new one.' },
  { title: 'Nothing to perform', body: "There's no small talk and nothing to prove, just men doing the real work, quietly and consistently." },
  { title: 'Coming back to yourself', body: 'The work brings you back to who you are underneath the survival, the pain and the patterns.' },
  { title: 'Nothing to fix', body: "You're here to return to what has always been underneath, waiting to be remembered." },
]

export default function KnowYourNorth() {
  return (
    <Page>
      <Hero kicker="Know Your North" title={<>Drown out the noise.<br />Find your direction.</>}
        sub="For men who've completed The MAP and want to keep going with other men."
        photo="/brand/silhouette.jpg" pos="62% 45%" phonePos="66% center">
        <div className="row"><WaitlistButton kind="paper" /></div>
      </Hero>

      <Section width="narrow">
        <div className="stack">
          <p className="p">I believe, I feel, that our whole purpose for being here is to reconnect with our truth. The part of us that lives underneath the conditioning. Underneath everything we were told to be.</p>
          <p className="p">And that&apos;s real. That matters.</p>
          <p className="p">But I&apos;ve come to see that there&apos;s something we need before that.</p>
          <p className="p strong">Direction. Knowing where we&apos;re going. And being able to navigate the obstacles that stand between here and there.</p>
          <p className="p">Because here&apos;s what I know about men: when we have clear direction, everything changes. The overwhelm softens. The anxiety loses its grip. The uncertainty stops feeling like a threat and starts feeling like a road.</p>
          <p className="p">Know Your North is a community built for that.</p>
          <p className="p strong">For finding alignment with where you&apos;re supposed to be going. And then actually going there.</p>
        </div>
      </Section>

      <Section bg="sand" width="narrow">
        <div className="stack">
          <h3 className="t3">I&apos;m True, and I&apos;m in this work with you.</h3>
          <p className="p">I spent years in the same cycle, and still have my moments. Two steps forward, one back. Building things and burning them. Knowing what I was doing and doing it anyway. The pattern expressed itself in many ways: from procrastination through to violence, addiction, and a level of self-destruction.</p>
          <p className="p">What changed me was sustained, structured work designed to get underneath the story you tell yourself and work with what&apos;s actually stored in the body.</p>
        </div>
      </Section>

      <Section>
        <div className="stack">
          <h2 className="t2">What&apos;s inside.</h2>
          <p className="p">This work follows a clear path: nervous system work and body work, so the change comes from the inside out.</p>
        </div>
        <div className="grid w440">
          {inside.map(i => <div className="stack s10" key={i.title}><h3 className="t3">{i.title}</h3><p className="p sm">{i.body}</p></div>)}
        </div>
      </Section>

      <Section bg="dark" width="mid">
        <div className="stack">
          <h2 className="t2">Rewriting old code.</h2>
          <p className="p">You&apos;re currently running old code that was written long before you were old enough to question it. When this code continues to run unchecked, it shapes your relationships, your opportunities, and your ability to hold what you build.</p>
          <p className="p strong">When the code is interrupted, something changes.</p>
        </div>
        <Lined items={[
          'You stop sabotaging the very thing you say you want.',
          'You respond instead of react.',
          "You stay steady when things don't go your way.",
          'You make decisions without second-guessing yourself afterwards.',
        ]} />
      </Section>

      <Section>
        <h2 className="t2">How we work.</h2>
        <div className="grid"><Numbered items={how} /></div>
      </Section>

      <Section bg="sand" width="mid">
        <div className="stack">
          <h2 className="t2">Here&apos;s what I&apos;ve learned about doing this work in a container.</h2>
          <p className="p">I&apos;ve sat in rooms with men I&apos;d never normally meet. Entrepreneurs, other coaches, business owners. Men who seem like they have it together. And I found they were all running the same patterns I was, just dressed differently.</p>
        </div>
        <Lined items={[
          'Hearing another man describe his fear of success made me see my own fear of failure.',
          'Watching someone else catch their sabotage mid-sentence gave me the language to catch mine.',
          "And knowing I wasn't the only one, and I wasn't behind, kept me showing up when the work got hard.",
        ]} />
      </Section>

      <section>
        <div className="wrap center" style={{ maxWidth: 640 }}>
          <h2 className="t2">Join KYN.</h2>
          <p className="p">For men who&apos;ve completed The MAP. KYN is where you get clear on who you are and razor focused on where you&apos;re going.</p>
          <div className="tn-card sand" style={{ padding: 44, width: '100%', alignItems: 'center' }}>
            <p className="p strong" style={{ fontSize: 34 }}>£25/month</p>
            <p className="p">Founding membership. Fixed for life for founding members.</p>
            <div className="row"><WaitlistButton /></div>
            <p className="p xs">No contracts. Cancel anytime. You&apos;re in control.</p>
          </div>
        </div>
      </section>
    </Page>
  )
}
