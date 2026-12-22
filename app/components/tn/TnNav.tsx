'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const ADMIN_EMAIL = 'kyn@yourtruenorth.me'

export default function TnNav() {
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)
  const [navH, setNavH] = useState(0)
  const navRef = useRef<HTMLElement>(null)
  const [user, setUser] = useState<any>(null)
  const pathname = usePathname()

  useEffect(() => {
    try {
      const u = localStorage.getItem('user')
      setUser(u ? JSON.parse(u) : null)
    } catch {
      setUser(null)
    }
    setOpen(false)
  }, [pathname])

  // Menu stays with you as you scroll: after the first screenful it pins to the top as a slim dark bar.
  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > 160
      if (past && navRef.current && !navH) setNavH(navRef.current.offsetHeight)
      setStuck(past)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [navH])

  const isAdmin = user && user.email?.toLowerCase() === ADMIN_EMAIL

  const goLogin = (e: React.MouseEvent) => {
    e.preventDefault()
    localStorage.clear()
    sessionStorage.clear()
    window.location.replace('/auth/login')
  }

  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&display=swap" />
      {stuck && <div aria-hidden="true" style={{ height: navH }} />}
      <nav ref={navRef} className={`tn-nav${stuck ? ' stuck' : ''}`} aria-label="Main">
        <Link href="/" className="tn-logo" aria-label="Home">
          <img src="/brand/compass-white.png" alt="True" />
        </Link>
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F3EEE6" strokeWidth="1.3" strokeLinecap="round">
            <path d="M6.2 5.6A8 8 0 0 1 19.6 9" />
            <path d="M4.4 8.6a8 8 0 0 0-.4 2.6c0 1.6.2 3 .6 4.2" />
            <path d="M8 18.6c-.9-1.9-1.4-4.2-1.4-6.6a5.4 5.4 0 0 1 10.8 0c0 .8 0 1.6-.1 2.3" />
            <path d="M17 17.4c-.3 1.2-.7 2.3-1.2 3.2" />
            <path d="M11.4 21.2c-1.3-2.4-2.1-5.6-2.1-9a2.7 2.7 0 0 1 5.4 0c0 3-.5 5.4-1.3 7.4" />
            <path d="M12 12c0 2.6.4 5 1.1 7" />
            <path d="M20 12.8c0 1.8-.3 3.6-.8 5.2" />
          </svg>
        </button>
        <div className={`tn-links${open ? ' open' : ''}`}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/work">Work With Me</Link>
          <Link href="/library">Library</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/organisations">For Organisations</Link>
          {isAdmin && <Link href="/admin/dashboard">Admin</Link>}
          {user ? <Link href="/members" className="muted">Dashboard</Link> : <a href="/auth/login" className="muted" onClick={goLogin}>Login</a>}
        </div>
      </nav>
    </>
  )
}
