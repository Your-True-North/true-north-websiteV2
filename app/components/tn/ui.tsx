import React from 'react'
import TnNav from './TnNav'
import TnFooter from './TnFooter'
import './tn.css'

export const CALL_1TO1 = 'https://calendly.com/callwithmason/shift-elevate-application-call-clone'
export const CALL_MAP = 'https://calendly.com/callwithmason/the-map'

const SHADE = '#1D1C1A 0%, #1D1C1A 27%, rgba(29,28,26,0.72) 42%, rgba(29,28,26,0.35) 56%, rgba(29,28,26,0) 72%'

/** Page shell: new design, own menu and footer. */
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <div className="tn">
      {children}
      <TnFooter />
    </div>
  )
}

type HeroProps = {
  title: React.ReactNode
  sub?: React.ReactNode
  kicker?: string
  photo: string
  alt?: string
  pos?: string
  phonePos?: string
  left?: number
  shade?: string
  children?: React.ReactNode
}

/** One hero for every page: full-bleed photo of True, words over the dark side. */
export function Hero({ title, sub, kicker, photo, alt = 'True', pos = 'center 18%', phonePos = 'center top', left = 28, shade, children }: HeroProps) {
  return (
    <header className="hero">
      <img className="hero-img" src={photo} alt={alt}
        style={{ left: `${left}%`, width: `${100 - left}%`, objectPosition: pos, ['--pp' as any]: phonePos }} />
      <div className="hero-shade" style={{ background: `linear-gradient(90deg, ${shade || SHADE})` }} />
      <TnNav />
      <div className="hero-text">
        <div>
          {kicker && <p className="kicker">{kicker}</p>}
          <h1 className="t1">{title}</h1>
          {sub && <p className="p">{sub}</p>}
          {children}
        </div>
      </div>
    </header>
  )
}

/** Light hero: dark menu bar, words on paper (Contact only). */
export function LightHero({ title, sub }: { title: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <>
      <header className="tn-navbar"><TnNav /></header>
      <section className="paper">
        <div className="lighthero">
          <div>
            <h1 className="t1">{title}</h1>
            {sub && <p className="p">{sub}</p>}
          </div>
        </div>
      </section>
    </>
  )
}

export function Section({ children, bg, width, center, tight }: { children: React.ReactNode; bg?: 'dark' | 'sand' | 'paper'; width?: 'narrow' | 'mid'; center?: boolean; tight?: boolean }) {
  return (
    <section className={bg || ''}>
      <div className={['wrap', width, center ? 'center' : '', tight ? 'tight' : ''].filter(Boolean).join(' ')}>{children}</div>
    </section>
  )
}

export function Split({ photo, alt, pos = 'center', children, bg, photoRight }: { photo: string; alt: string; pos?: string; children: React.ReactNode; bg?: 'dark' | 'sand'; photoRight?: boolean }) {
  const img = <img className="photo" src={photo} alt={alt} style={{ objectPosition: pos }} />
  return (
    <section className={bg || ''}>
      <div className="split">
        {photoRight ? <>{children}{img}</> : <>{img}{children}</>}
      </div>
    </section>
  )
}

export function Bar({ children }: { children: React.ReactNode }) {
  return <div className="bar"><p>{children}</p></div>
}

export function Btn({ href, kind = 'ink', children, external }: { href: string; kind?: 'ink' | 'paper' | 'clay' | 'line' | 'linelight'; children: React.ReactNode; external?: boolean }) {
  const ext = external || href.startsWith('http')
  return <a className={`btn ${kind}`} href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
}

export function Lined({ items }: { items: React.ReactNode[] }) {
  return <div className="lined">{items.map((t, i) => <div key={i}><p className="p strong">{t}</p></div>)}</div>
}

export function Numbered({ items }: { items: { title: string; body: string; label?: string }[] }) {
  return (
    <>
      {items.map((it, i) => (
        <div className="num" key={i}>
          <p className={it.label ? 'kicker' : ''} style={it.label ? undefined : { fontSize: 14, color: '#5A554E' }}>{it.label || String(i + 1).padStart(2, '0')}</p>
          <h3 className="t3">{it.title}</h3>
          {it.body && <p className="p sm">{it.body}</p>}
        </div>
      ))}
    </>
  )
}

export const PlayIcon = ({ color = '#1D1C1A' }: { color?: string }) => (
  <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M2 1.5v15l12.5-7.5z" fill={color} /></svg>
)
