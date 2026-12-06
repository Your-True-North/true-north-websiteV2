import { Page, Hero, Section, Split, Btn, Lined } from '@/app/components/tn/ui'

export default function About() {
  return (
    <Page>
      <Hero title="Coach, practitioner and guide, shaped by lived experience." photo="/brand/glasses.jpg" pos="center 25%" phonePos="center 20%">
        <div className="row"><Btn href="/work" kind="paper">Work With Me →</Btn></div>
      </Hero>

      <Section width="narrow">
        <div className="stack">
          <h2 className="t2">Hi, I&apos;m True.</h2>
          <p className="p">I don&apos;t believe anyone makes it through life unscathed. Feeling the full range of emotions is our gift, it&apos;s the whole purpose for being here. Being able to recognise and navigate those emotions so you avoid causing too much damage, to yourself and to others, that&apos;s where the work begins.</p>
          <p className="p">I have survived a hundred percent of the shit I&apos;ve been through so far. Addiction, depression and nearly everything in between, I have had my fair share. People ask would I change things, and honestly there are a few changes I would make, but I do not regret the experiences I went through because they gave me everything I needed to do this work.</p>
          <p className="p">I broke free. Built businesses. Became a professional athlete. On paper I thought I&apos;d made it, but I still felt disconnected, still lost, still carrying around something I couldn&apos;t name. I thought the external stuff would fix it.</p>
          <p className="p">So I stopped looking outward and started going inward, because it became evident that no amount of external change was making a difference to how I internally felt. I&apos;d done all the cliché things, ticked all the boxes, and still felt the same weight.</p>
          <p className="p">When I started to come out the other side I was told that my path was to pay it forward, to guide others going through their own blocked or difficult season. I was reluctant, but everything kept calling me to it.</p>
          <p className="p">So I spent more than a decade training with some of the best in the world. Breathwork, nervous system work, men&apos;s work, emotional mastery, somatic therapy, energy work. I did all of it on myself first, to feel myself and meet myself.</p>
          <p className="p strong">And that is the work I do with others.</p>
        </div>
      </Section>

      <Section bg="sand">
        <div className="grid">
          <div className="stack">
            <p className="quote">What I found was power, I found purpose and I found peace.</p>
            <p className="p">Now I help others find the same.</p>
          </div>
          <div className="stack">
            <p className="p">What I teach are real tools that work in the mind, the body and in life.</p>
            <Lined items={[
              "If you're stuck in anger, shame, anxiety or burnout,",
              "if you've lost motivation and can't find your edge,",
              "if you've lost yourself in the noise,",
              "if you know you're built for more but can't access it",
            ]} />
            <p className="p strong">I&apos;m here to walk beside you.</p>
            <div className="row"><Btn href="/work">Work With Me →</Btn></div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="stack">
          <p className="kicker">Professional Credentials</p>
          <h2 className="t2">Licences and Certifications</h2>
        </div>
        <div className="grid w440" style={{ gap: '28px 64px' }}>
          <p className="p sm">I&apos;m a certified coach and member of the ICF, EMCC and Association for Coaching, three of the most respected bodies in the coaching world.</p>
          <p className="p sm">I&apos;m a certified breathwork practitioner, recognised by the International Breathwork Foundation.</p>
          <p className="p sm">I hold formal certification in trauma informed somatic therapy, trained under some of the world&apos;s leading voices in the field including Dr Gabor Maté.</p>
          <p className="p sm">I&apos;ve completed Reiki Master training at the London Reiki Science Academy, grounding my energy work in structure and precision.</p>
        </div>
        <p className="p strong">Everything I share is built on deep training and lived experience. You&apos;re in safe hands.</p>
      </Section>

      <Split photo="/brand/breathwork.jpg" alt="True facilitating breathwork" pos="15% 30%" bg="sand" photoRight>
        <div className="stack">
          <h2 className="t2">Professional Experience</h2>
          <p className="p">My work is shaped by real life.</p>
          <p className="p">I&apos;ve lived through addiction, trauma, heartbreak and financial collapse. These experiences taught me what no training ever could, how to meet people where they are, with depth, with truth.</p>
          <p className="p">I spent over seven years running one of London&apos;s early corporate wellness companies, delivering coaching and mental health support inside global tech firms, pharmaceutical companies and construction leaders. I&apos;ve seen both sides of the system, the pressure on employees, the blind spots in leadership.</p>
          <p className="p">In my private practice I work with high performers across industries who&apos;ve hit external success but still feel empty. Over time I&apos;ve learnt how to cut through the noise and get to the root of what&apos;s missing, fast.</p>
          <p className="p strong">Clients leave with clarity, direction and a deeper connection to who they actually are.</p>
        </div>
      </Split>

      <Section bg="dark" width="narrow">
        <h2 className="t2">What I Believe</h2>
        <Lined items={[
          "You're blocked, and what's blocked can be moved.",
          'Your pain is part of your power, if you learn how to work with it.',
          "Feeling is what heals, and you can't think your way into it.",
          'Transformation happens in the body, and your body remembers what your mind forgot.',
        ]} />
      </Section>
    </Page>
  )
}
