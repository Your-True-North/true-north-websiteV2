import { Page, Hero, Section, Split, Btn, Lined, CALL_MAP } from '@/app/components/tn/ui'
import { Videos, Faq } from '@/app/components/tn/Interactive'

const SPOTS_TOTAL = 10
const SPOTS_TAKEN = 3 // update as cohort fills
const SPOTS_LEFT = `${SPOTS_TOTAL - SPOTS_TAKEN} of ${SPOTS_TOTAL} spots remaining`

const Call = ({ free }: { free?: boolean }) => <Btn href={CALL_MAP} kind="clay">{free ? 'Book your free discovery call →' : 'Book your discovery call →'}</Btn>

const stats = [['Somatic therapy, trained by', 'Gabor Maté'], ['Certified Coach', 'ICF + EMCC'], ['Structured programme', '12 Weeks'], ['Per cohort, maximum', '10 Men']]

const pillars = [
  { label: 'Weeks 1–4', title: 'Self Exploration', body: "Your outer world is a reflection of your inner world. You can't change every situation that triggers you, but you can change how you relate to it. The awareness gets sharp enough that you see the pattern before it plays out." },
  { label: 'Weeks 5–8', title: 'Self Discovery', body: 'Out of the head and into the body, through somatic experiencing, nervous system work and parts work.' },
  { label: 'Weeks 9–12', title: 'Personal Blueprint', body: 'Building what you actually want in your relationships, your work and your emotional life.' },
]

const details = [
  ['Duration', '12 weeks of structured, deep work'],
  ['Format', 'Live group sessions on Zoom with True and your cohort, Tuesdays at 7am UK time'],
  ['Spots', '10 men per cohort'],
  ['Investment', '£333 per month'],
  ['Methods', 'Somatic therapy, nervous system work, breathwork and direct coaching'],
]

const faqs = [
  { q: "I've tried therapy before. How is this different?", a: 'Traditional therapy helps you understand the story. Somatic work changes the pattern in the body, where it actually lives. A lot of the men who come to me have done talk therapy and can explain their anger perfectly, and it still happens. This work goes into the nervous system and the body, to where the pattern was formed.' },
  { q: 'What does a typical session look like?', a: "Sessions are live and intimate, with True and your cohort of 10 men. We combine direct conversation, somatic practices, breathwork and parts work, depending on where you are in the programme. Every session is structured but responsive to what's actually happening for you that week." },
  { q: '£333 a month feels like a lot.', a: "Aviva's Family Finances Report (January 2018) put the average cost of a UK divorce or separation at £14,561. The toll on your children, your relationship and your own health is harder to put a number on. Ask yourself what you'll keep paying if nothing changes." },
  { q: "I'm not sure I'm ready.", a: 'Book the call and say exactly that. Readiness is something we work out together on the call. The fact that you\'ve read this far already tells me something.' },
]

export default function TheMap() {
  return (
    <Page>
      <Hero
        kicker={`The MAP · 12-week programme · ${SPOTS_LEFT}`}
        title="You already know your anger is costing you."
        sub="You've tried the breathing exercises, the counting to ten, the promises to yourself that this time would be different. None of it touched what your anger is actually protecting. That's what this programme goes after."
        photo="/brand/profile.jpg" pos="center 30%" phonePos="center 35%"
      >
        <div className="stack s10">
          <div className="row"><Call free /></div>
          <p className="p xs">No commitment. No pressure. A real conversation.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 24, borderTop: '1px solid rgba(243,238,230,0.2)', paddingTop: 26 }}>
          {stats.map(([a, b]) => (
            <div key={a} className="stack s10" style={{ gap: 6 }}>
              <p style={{ fontSize: 13, color: '#D8D1C5' }}>{a}</p>
              <p style={{ fontSize: 20, fontWeight: 500 }}>{b}</p>
            </div>
          ))}
        </div>
      </Hero>

      <Section width="mid">
        <div className="stack">
          <p className="kicker">What it costs you</p>
          <h2 className="t2">This is what anger looks like when no one&apos;s watching.</h2>
        </div>
        <Lined items={[
          "You react to things that shouldn't bother you, and you know it in the moment but you can't stop.",
          "Your partner has stopped telling you when something's wrong because they know how you'll respond.",
          'Your kids go quiet around you when your mood shifts.',
          'You carry guilt after every outburst, but the apology cycle keeps repeating.',
          "You feel a constant low-level tension that you've accepted as normal.",
        ]} />
        <p className="quote">&ldquo;None of this makes you a bad person. But it is shaping your life in ways you can feel but might not be ready to admit yet.&rdquo;</p>
      </Section>

      <Section bg="sand">
        <div className="stack">
          <p className="kicker">What changes</p>
          <h2 className="t2">Men who did the work.</h2>
        </div>
        <Videos />
        <div className="row"><Call /></div>
      </Section>

      <Section width="narrow">
        <div className="stack">
          <p className="kicker">The real problem</p>
          <h2 className="t2">If any of it had worked, you wouldn&apos;t be here.</h2>
          <p className="p">The breathing, the walking away and the promises all target the symptom. Your anger is protection, a layer of armour over something older that got lodged in your nervous system long before you had the words for it.</p>
          <p className="p strong">Until you meet what&apos;s underneath, nothing changes for good. That&apos;s what these twelve weeks are for.</p>
        </div>
      </Section>

      <Section bg="sand">
        <div className="stack">
          <p className="kicker">The programme</p>
          <h2 className="t2">Three pillars, four weeks each.</h2>
        </div>
        <div className="grid w280" style={{ gap: '32px 40px' }}>
          {pillars.map(p => (
            <div className="num" key={p.title}>
              <p className="kicker">{p.label}</p>
              <h3 className="t3">{p.title}</h3>
              <p className="p sm">{p.body}</p>
            </div>
          ))}
        </div>
        <div className="row"><Call /></div>
      </Section>

      <Split photo="/brand/glasses.jpg" alt="True" pos="center 25%" bg="dark">
        <div className="stack">
          <p className="kicker">Who holds the space</p>
          <h2 className="t2">I&apos;ve been where you are.</h2>
          <p className="p">I came from a world where violence was the only language. Drugs, chaos, aggression. My anger used to scare people, and there were times it scared me too. I&apos;d react over nothing and the shame that followed was crushing.</p>
          <p className="p">What changed me was learning to meet the pain my anger was guarding: the hurt I&apos;d carried since I was young, and the grief I didn&apos;t even know was there. That&apos;s the work I hold space for now.</p>
          <p className="p">I&apos;m selective about who I work with, because this work needs readiness. The call is where we find out together.</p>
          <div className="row"><Call /></div>
        </div>
      </Split>

      <Section>
        <div className="grid w440">
          <div className="stack">
            <p className="kicker">This is for you if</p>
            <Lined items={[
              'You know your anger is a problem but have never said it out loud.',
              "You've tried to control it on your own and it keeps coming back.",
              "You're tired of the outburst, the guilt, the promise and the repeat.",
              'You want to be someone your kids, your partner and you yourself can genuinely respect.',
            ]} />
          </div>
          <div className="stack">
            <p className="kicker">This won&apos;t suit you if</p>
            <Lined items={[
              "You're looking for a quick fix.",
              "You're not willing to be honest with yourself.",
              "You think your anger is everyone else's fault.",
            ]} />
          </div>
        </div>
      </Section>

      <Section bg="sand" width="mid">
        <div className="stack">
          <p className="kicker">The details</p>
          <h2 className="t2">Everything you need to know.</h2>
        </div>
        <div>
          {details.map(([a, b]) => (
            <div key={a} style={{ borderTop: '1px solid rgba(29,28,26,0.15)', padding: '18px 0', display: 'grid', gridTemplateColumns: 'minmax(110px, 200px) 1fr', gap: 20 }}>
              <p className="kicker" style={{ paddingTop: 4 }}>{a}</p>
              <p className="p strong">{b}</p>
            </div>
          ))}
        </div>
        <div className="stack s10">
          <p className="p">Aviva&apos;s Family Finances Report put the average cost of a UK divorce or separation at £14,561. The toll on your children, your relationship and your own health is harder to put a number on.</p>
          <p style={{ fontSize: 13, color: '#5A554E' }}>Source: Aviva, Family Finances Report, January 2018.</p>
        </div>
        <p className="p">The first step is a conversation. We&apos;ll talk honestly, I&apos;ll ask you some questions and you&apos;ll ask me some. By the end we&apos;ll both know whether this is the right fit.</p>
        <div className="row"><Call /></div>
      </Section>

      <Section width="mid">
        <div className="stack">
          <p className="kicker">Common questions</p>
          <h2 className="t2">What men ask before they book.</h2>
        </div>
        <Faq items={faqs} />
      </Section>

      <Section bg="dark" width="narrow" center>
        <p className="kicker">{SPOTS_LEFT}</p>
        <h2 className="t2">The people in your life need you to do this work.</h2>
        <p className="p">Book the call. That is all this is.</p>
        <div className="row"><Call free /></div>
        <p className="p xs">A real conversation. No pitch. No obligation.</p>
      </Section>
    </Page>
  )
}
