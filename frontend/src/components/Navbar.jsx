import { useState, useEffect } from 'react'

export default function Navbar({ onHome, theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const isDark = theme === 'dark'

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
      padding: '0 32px',
      height: 60,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: isDark ? 'rgba(10,10,15,0.92)' : 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(16px)',
      borderBottom: isDark ? '1px solid rgba(0,229,160,0.12)' : '1px solid rgba(0,0,0,0.08)',
      boxShadow: isDark ? '0 1px 20px rgba(0,0,0,0.4)' : '0 1px 16px rgba(0,0,0,0.06)',
      transition: 'all 0.3s ease'
    }}>
      <button onClick={onHome} style={{
        background: 'none', border: 'none', cursor: 'pointer',
        fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800,
        color: isDark ? '#00e5a0' : '#0a9e6e',
        letterSpacing: '-0.5px', display: 'flex', alignItems: 'center', gap: 8
      }}>
        <span style={{
          background: isDark ? 'rgba(0,229,160,0.15)' : 'rgba(10,158,110,0.1)',
          border: isDark ? '1px solid rgba(0,229,160,0.25)' : '1px solid rgba(10,158,110,0.2)',
          borderRadius: 8, width: 32, height: 32,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16
        }}>₹</span>
        MoneyMentor
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={onHome} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500,
          color: isDark ? 'rgba(240,239,232,0.7)' : 'rgba(0,0,0,0.6)',
          padding: '6px 14px', borderRadius: 8,
          transition: 'color 0.2s'
        }}>Home</button>

        <button onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} style={{
          background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
          border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.1)',
          borderRadius: 20, padding: '7px 16px', cursor: 'pointer',
          fontSize: 13, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600,
          color: isDark ? '#f0efe8' : '#1a1a1a',
          display: 'flex', alignItems: 'center', gap: 6,
          transition: 'all 0.2s'
        }}>{isDark ? '☀️ Light' : '🌙 Dark'}</button>
      </div>
    </nav>
  )
}
