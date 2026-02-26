import React, { useState, useEffect, useRef } from 'react'
import Nav from './components/Nav'
import Landing from './app/Landing'
import CharacterApp from './app/CharacterApp'
import styles from './App.module.css'

export default function App() {
  const [view, setView] = useState('landing') // 'landing' | 'app'
  const appMounted = useRef(false)

  // Cursor
  const cursorRef = useRef()
  const ringRef = useRef()
  const mouse = useRef({ x: 0, y: 0, rx: 0, ry: 0 })

  useEffect(() => {
    const move = e => { mouse.current.x = e.clientX; mouse.current.y = e.clientY }
    window.addEventListener('mousemove', move)

    let raf
    const animate = () => {
      const m = mouse.current
      if (cursorRef.current) { cursorRef.current.style.left = m.x + 'px'; cursorRef.current.style.top = m.y + 'px' }
      m.rx += (m.x - m.rx) * 0.14
      m.ry += (m.y - m.ry) * 0.14
      if (ringRef.current) { ringRef.current.style.left = m.rx + 'px'; ringRef.current.style.top = m.ry + 'px' }
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])

  const showApp = () => {
    setView('app')
    appMounted.current = true
    window.scrollTo(0, 0)
  }

  const showLanding = () => {
    setView('landing')
    window.scrollTo(0, 0)
  }

  const navTo = (id) => {
    if (view !== 'landing') setView('landing')
    setTimeout(() => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 80)
  }

  return (
    <>
      {/* Custom cursor */}
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />

      {/* Nav — always visible */}
      <Nav view={view} onShowLanding={showLanding} onShowApp={showApp} onNavTo={navTo} />

      {/* Landing */}
      <div className={styles.viewWrap} style={{ display: view === 'landing' ? 'block' : 'none' }}>
        <Landing onShowApp={showApp} onNavTo={navTo} />
      </div>

      {/* App */}
      <div className={styles.viewWrap} style={{
        display: view === 'app' ? 'flex' : 'none',
        flexDirection: 'column',
        minHeight: '100vh',
        paddingTop: 66,
        background: 'var(--bg)',
      }}>
        {/* Back button */}
        {view === 'app' && (
          <div style={{ padding: '14px 32px 0' }}>
            <button className={styles.backBtn} onClick={showLanding}>
              <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
                <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Back to Rivio
            </button>
          </div>
        )}
        {/* Always render CharacterApp once mounted to preserve state */}
        {appMounted.current && <CharacterApp />}
      </div>
    </>
  )
}
