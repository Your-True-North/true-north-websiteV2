import { Page, Hero, Section, Btn, Numbered, CALL_1TO1 } from '@/app/components/tn/ui'
import { PlayButton, BookButton } from '@/app/components/tn/Interactive'

const Facts = ({ items }: { items: string[] }) => (
  <div className="facts">{items.map(i => <span key={i}>{i}</span>)}</div>
)

export default function WorkWithMe() {
  return (
    <Page>
      <Hero
        title="Three ways to work with me."
        sub="One to one, or in a small group of men. Both go to the root, both work with your mind and your body, and both are about the life your patterns have been costing you."
        photo="/brand/back.jpg" pos="center 62%" phonePos="center 72%"
      />

      <Section>
        <div className="tn-card lg sand">
          <div className="stack s14">
            <p className="kicker">Deep work · One to one</p>
            <h2 className="t2">1:1 Coaching</h2>
            <Facts items={['12 weeks', 'Just you and me', 'Limited spaces']} />
            <p className="p">A 12-week deep shift for those ready to break cycles, regulate emotion, and reclaim control.</p>
          </div>
          <div className="grid w280" style={{ gap: '28px 40px' }}>
            <Numbered items={[
              { title: 'Self Exploration', body: 'Identify the unconscious patterns running your life. Deep, honest self-awareness.' },
              { title: 'Self Discovery', body: "Enter the body. Access the subconscious through your body's stored intelligence." },
              { title: 'Personal Blueprint', body: 'Anchor new habits rooted in your values. Become more you.' },
            ]} />
          </div>
          <p className="quote">&ldquo;This is high-level, high-impact intensive work for those who are serious about change.&rdquo;</p>
          <div className="row">
            <BookButton url={CALL_1TO1}>Book your discovery call</BookButton>
            <PlayButton id="-k7UOEJf9wM" label="Watch Alex's story" />
          </div>
        </div>
      </Section>

      <Section bg="sand" tight>
        <div className="tn-card lg paper">
          <p className="kicker">Small group · Ten men</p>
          <h2 className="t2">The MAP: Men&apos;s Anger Programme</h2>
          <Facts items={['12 weeks', '10 men per cohort', '£333/month']} />
          <p className="p">An intensive programme that will give you more control of your reactions by learning and working through the pain you&apos;re carrying at the cause of the anger.</p>
          <div className="row"><Btn href="/the-map">See if The MAP is for you</Btn></div>
        </div>
      </Section>

      <Section tight>
        <div className="stack">
          <p className="kicker">Single sessions</p>
          <h2 className="t2">Feel the work first.</h2>
        </div>
        <div className="grid w380">
          <div className="tn-card sand">
            <h3 className="t3">Deep Release Breathwork Journey</h3>
            <Facts items={['120 minutes', '£120', 'Zoom or London']} />
            <p className="p sm">Deep somatic release and spiritual awakening, through conscious breathing and energy work.</p>
            <div className="row"><BookButton url="https://calendly.com/callwithmason/breathwork-journey" kind="line">Book now</BookButton></div>
          </div>
          <div className="tn-card sand">
            <h3 className="t3">Energy Healing Experience</h3>
            <Facts items={['90 minutes', '£90', 'Zoom or London']} />
            <p className="p sm">Deep energetic clearing and spiritual realignment. Reiki-based healing that works with your body&apos;s natural energy systems.</p>
            <div className="row"><BookButton url="https://calendly.com/callwithmason/energy-healing-experience" kind="line">Book now</BookButton></div>
          </div>
        </div>
      </Section>

      <Section bg="sand" width="mid" tight>
        <div className="tn-card paper">
          <p className="kicker">After The MAP</p>
          <h3 className="t3">Know Your North</h3>
          <p className="p sm">For men who&apos;ve completed The MAP and want to keep going with other men. Because transformation happens in relationship.</p>
          <div className="row"><Btn href="/circle" kind="line">Learn more</Btn></div>
        </div>
      </Section>

      <Section bg="dark" width="narrow" center>
        <h2 className="t2">Ready to begin your self-exploration?</h2>
        <p className="p">Whether you&apos;re ready for deep transformation or just starting to explore, there&apos;s a path that&apos;s right for where you are now.</p>
        <div className="row"><Btn href="/library" kind="linelight">Free Resources</Btn><Btn href="/contact" kind="clay">Let&apos;s Talk</Btn></div>
      </Section>
    </Page>
  )
}
