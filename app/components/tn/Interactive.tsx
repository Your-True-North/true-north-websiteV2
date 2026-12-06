'use client'

import { useState } from 'react'
import { PlayIcon } from './ui'

export type Video = { id: string; title: string; sub: string }

export const CLIENT_VIDEOS: Video[] = [
  { title: 'From Chaos to Clarity', sub: 'Real Client Story', id: '7Y1upKm8bZk' },
  { title: 'Breaking the Cycle', sub: 'Authentic Transformation', id: 'ubCK70jYQDI' },
  { title: 'Finding My Power', sub: 'Client Journey', id: 'UfbMIxlCzgM' },
  { title: 'The Return Journey', sub: 'Deep Work Results', id: 'n8_muJ84AbU' },
]

/** Client videos: thumbnail with a play ring, swaps to the YouTube player on tap. */
export function Videos({ videos = CLIENT_VIDEOS }: { videos?: Video[] }) {
  const [playing, setPlaying] = useState<string | null>(null)
  return (
    <div className="grid w220">
      {videos.map(v => (
        <div className="vid" key={v.id}>
          {playing === v.id ? (
            <div className="vid-box">
              <iframe src={`https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`} title={v.title}
                allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            </div>
          ) : (
            <button className="vid-box" onClick={() => setPlaying(v.id)} aria-label={`Play ${v.title}`}>
              <img src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`} alt="" />
              <span className="ring"><span><PlayIcon color="#F3EEE6" /></span></span>
            </button>
          )}
          <p style={{ fontWeight: 600, fontSize: 17 }}>{v.title}</p>
          <p style={{ fontSize: 14, color: '#5A554E' }}>{v.sub}</p>
        </div>
      ))}
    </div>
  )
}

/** One video behind a round play button (e.g. Alex's story). Opens in a light box. */
export function PlayButton({ id, label }: { id: string; label: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="play" aria-label={label} onClick={() => setOpen(true)}><PlayIcon /></button>
      {open && (
        <div role="dialog" aria-label={label} onClick={() => setOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(29,28,26,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ width: 'min(960px, 100%)', aspectRatio: '16/9' }} onClick={e => e.stopPropagation()}>
            <iframe src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`} title={label}
              style={{ width: '100%', height: '100%', border: 0, borderRadius: 3 }} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close"
            style={{ position: 'absolute', top: 20, right: 24, background: 'none', border: 'none', color: '#F3EEE6', fontSize: 30, cursor: 'pointer' }}>×</button>
        </div>
      )}
    </>
  )
}

/** Questions that open to show the answer. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="faq">
      {items.map((it, i) => (
        <div key={i}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            <span>{it.q}</span><span style={{ color: '#5A554E', fontSize: 22 }}>{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <div className="ans"><p className="p">{it.a}</p></div>}
        </div>
      ))}
    </div>
  )
}
