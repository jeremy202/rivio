import React, { useState, useEffect } from 'react'
import RivioLogo from './RivioLogo'
import styles from './Nav.module.css'

export default function Nav({ view, onShowLanding, onShowApp, onNavTo }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo} onClick={onShowLanding}>
        <RivioLogo variant="fire" size={0.45} withDot={false} />
      </div>

      <ul className={styles.links}>
        <li><a onClick={() => onNavTo('how')}>How It Works</a></li>
        <li><a onClick={() => onNavTo('features')}>Features</a></li>
        <li><a onClick={() => onNavTo('pricing')}>Pricing</a></li>
        <li>
          <a onClick={onShowApp} className={styles.appLink}>
            <span className={styles.liveDot} />
            Launch App
          </a>
        </li>
      </ul>

      <button className={styles.cta} onClick={onShowApp}>
        Try Free →
      </button>
    </nav>
  )
}
