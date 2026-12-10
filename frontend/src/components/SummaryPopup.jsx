import { useState, useRef } from 'react'

function parseSummaryPoints(content) {
  if (!content) return []
  const sentences = content.split(/(?<=[.!?])\s+/)
  const points = sentences.filter(s => s.trim().length > 10)
  return points
}

export default function SummaryPopup({ content, title }) {
  const [open, setOpen] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [activePoint, setActivePoint] = useState(-1)
  const utteranceRef = useRef(null)
  const points = parseSummaryPoints(content)

  const speak = () => {
    if (!content) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(content)
    utterance.rate = 1.05
    utterance.pitch = 1
    utterance.lang = 'en-IN'
    utterance.onboundary = (e) => {
      if (e.name === 'word') {
        const spokenSoFar = content.substring(0, e.charIndex)
        const sentencesSoFar = spokenSoFar.split(/(?<=[.!?])\s+/).length - 1
        setActivePoint(Math.min(sentencesSoFar, points.length - 1))
      }
    }
    utterance.onend = () => { setSpeaking(false); setActivePoint(-1) }
    utteranceRef.current = utterance
    setSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }

  const stopSpeaking = () => {
    window.speechSynthesis.cancel()
    setSpeaking(false)
    setActivePoint(-1)
  }

  const handleClose = () => { setOpen(false); stopSpeaking() }

  if (!content) return null

  return (
    <>
      <button onClick={() => setOpen(true)} style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        background: 'rgba(0,229,160,0.1)', border: '1px solid rgba(0,229,160,0.25)',
        color: 'var(--accent)', borderRadius: 100, padding: '8px 18px',
        fontSize: 13, fontWeight: 600, cursor: 'pointer',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        transition: 'all 0.2s'
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
        Summary
      </button>

      {open && (
        <div
          onClick={(e) => e.target === e.currentTarget && handleClose()}
          style={{
            position: 'fixed', inset: 0, zIndex: 2000,
            background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24
          }}
        >
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 24, width: '100%', maxWidth: 580,
            maxHeight: '85vh', display: 'flex', flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 24px 64px rgba(0,0,0,0.3)'
          }}>
            <div style={{
              padding: '24px 28px 16px',
              borderBottom: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              flexShrink: 0
            }}>
              <div>
                <div style={{
                  fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
                  letterSpacing: '1px', color: 'var(--accent)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: 4
                }}>AI Summary</div>
                <h3 style={{
                  fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800,
                  color: 'var(--text)', margin: 0
                }}>{title || 'Summary'}</h3>
              </div>
              <button onClick={handleClose} style={{
                background: 'var(--surface2)', border: '1px solid var(--border)',
                borderRadius: '50%', width: 34, height: 34, cursor: 'pointer',
                color: 'var(--muted)', fontSize: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>✕</button>
            </div>

            <div style={{
              padding: '20px 28px',
              overflowY: 'auto', flex: 1,
              display: 'flex', flexDirection: 'column', gap: 10
            }}>
              {points.map((point, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 14, alignItems: 'flex-start',
                  padding: '12px 16px',
                  borderRadius: 12,
                  background: activePoint === i ? 'rgba(0,229,160,0.08)' : 'var(--surface2)',
                  border: activePoint === i ? '1px solid rgba(0,229,160,0.25)' : '1px solid var(--border)',
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                    background: activePoint === i ? 'var(--accent)' : 'var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontWeight: 700,
                    color: activePoint === i ? '#0a0a0f' : 'var(--muted)',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    transition: 'all 0.3s ease',
                    marginTop: 1
                  }}>{i + 1}</div>
                  <p style={{
                    margin: 0,
                    fontSize: 14, lineHeight: 1.75,
                    color: activePoint === i ? 'var(--text)' : 'var(--muted)',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: activePoint === i ? 500 : 400,
                    transition: 'all 0.3s ease'
                  }}>{point}</p>
                </div>
              ))}
            </div>

            <div style={{
              padding: '16px 28px 24px',
              borderTop: '1px solid var(--border)',
              display: 'flex', gap: 10, alignItems: 'center',
              flexShrink: 0
            }}>
              <button onClick={speaking ? stopSpeaking : speak} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: speaking ? 'rgba(255,92,92,0.1)' : 'rgba(0,229,160,0.1)',
                border: speaking ? '1px solid rgba(255,92,92,0.3)' : '1px solid rgba(0,229,160,0.3)',
                color: speaking ? '#ff5c5c' : 'var(--accent)',
                borderRadius: 100, padding: '10px 20px',
                fontSize: 13, fontWeight: 600, cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: 'all 0.2s'
              }}>
                {speaking ? (
                  <>
                    <span style={{
                      width: 8, height: 8, borderRadius: '50%',
                      background: '#ff5c5c',
                      display: 'inline-block',
                      animation: 'pulse 0.8s infinite'
                    }} />
                    Stop reading
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
                    </svg>
                    Read aloud
                  </>
                )}
              </button>
              <span style={{
                fontSize: 12, color: 'var(--muted)',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}>{points.length} key points</span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
