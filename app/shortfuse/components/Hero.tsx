import Image from 'next/image'
import s from '../shortfuse.module.css'
import OptInForm from './OptInForm'

export default function Hero() {
  return (
    <section className={`${s.hero} ${s.navy} ${s.heroFull}`}>
      <Image
        className={s.heroBg}
        src="/brand/sofa.jpg"
        alt="Portrait of True"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: 'cover' }}
      />
      <div className={s.heroShade} />
      <div className={`${s.wrap} ${s.heroInner}`}>
        <div className={s.heroCopy}>
          <p className={s.forWho}>For men carrying anger, dissatisfaction, and a short fuse they&apos;re tired of.</p>
          <h1 className={s.mega}>It&apos;s never really about what triggers you.</h1>
          <p className={s.lede}>
            In the moment, you don&apos;t see it. The reaction is bigger than the thing. <em>The Short Fuse</em> is a free 14 day course to help you find what&apos;s actually lighting it.
          </p>
          <OptInForm id="top" button="Start the free course" fine="One short video a day. Unsubscribe any time." />
          <p className={s.heroCap}>True. Used to be short fused and highly reactive.</p>
        </div>
      </div>
    </section>
  )
}
