import Link from 'next/link'

export default function TnFooter() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <div className="foot-top">
          <div className="stack s14" style={{ maxWidth: 340 }}>
            <img src="/brand/compass-black.png" alt="True" style={{ width: 34, height: 34 }} />
            <p className="p xs" style={{ color: '#5A554E' }}>Transform Your Pain Into Power. Authentic transformation through somatic therapy, breathwork, and energy healing.</p>
          </div>
          <div className="foot-cols">
            <div>
              <p style={{ fontWeight: 600 }}>Work With Me</p>
              <Link href="/work">1:1 Coaching</Link>
              <Link href="/the-map">The MAP</Link>
              <Link href="/library">Library</Link>
              <Link href="/contact">Discovery Call</Link>
            </div>
            <div>
              <p style={{ fontWeight: 600 }}>Learn</p>
              <Link href="/about">My Story</Link>
              <Link href="/shortfuse">The Short Fuse</Link>
              <Link href="/library">Weekly Wisdom</Link>
              <Link href="/#stories">Client Stories</Link>
            </div>
            <div>
              <p style={{ fontWeight: 600 }}>Connect</p>
              <a href="mailto:navigate@yourtruenorth.me">Email</a>
              <a href="https://wa.me/447449052909" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href="https://instagram.com/your_truenorth_" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="http://linkedin.com/in/true-north-0b55a533/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://www.youtube.com/@Your_TrueNorth" target="_blank" rel="noopener noreferrer">YouTube</a>
            </div>
          </div>
        </div>
        <p style={{ fontSize: 18 }}>&ldquo;Where you are now does not have to be where you end up.&rdquo;</p>
        <div className="foot-bottom">
          <span>&copy; 2024 Your True North. All rights reserved.</span>
          <span><Link href="/privacy">Privacy</Link> · Based in London</span>
        </div>
      </div>
    </footer>
  )
}
