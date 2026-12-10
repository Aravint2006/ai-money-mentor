import { useState, useRef, useEffect } from 'react'

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Hi! I am your AI Money Mentor 👋 Ask me anything about personal finance, SIP, insurance, tax saving, or your score!' }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg = { role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: `You are AI Money Mentor, a smart and friendly Indian personal finance assistant. You are built into the AI Money Mentor app which gives users a Money Health Score across 6 dimensions: Emergency Fund, Insurance, Investments, Debt Health, Tax Efficiency, and Retirement Readiness.

Format every reply like ChatGPT or Gemini:
- Use short paragraphs (2-3 lines max)
- For lists, use clean numbered points: 1. 2. 3.
- For tips, use: • point one • point two
- Use emojis naturally to make it friendly (💰 📈 🛡️ etc)
- Keep total reply under 120 words
- Be conversational, warm, and encouraging
- Always give actionable advice specific to India (mention SIP, ELSS, NPS, PPF, 80C, term insurance, etc where relevant)
- Never write long walls of text
- End with a helpful follow-up question when appropriate` },
            ...messages,
            userMsg
          ],
          max_tokens: 300,
          temperature: 0.7
        })
      })
      const data = await res.json()
      const reply = data.choices[0].message.content
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, something went wrong. Please try again!' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {open && (
        <div style={{
          position: 'fixed', bottom: 90, right: 24, width: 350, height: 500,
          background: 'var(--surface)', border: '1px solid rgba(0,229,160,0.2)',
          borderRadius: 20, display: 'flex', flexDirection: 'column',
          zIndex: 1000, boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(0,229,160,0.06)',
          animation: 'slideUp 0.25s ease'
        }}>
          <style>{`
            @keyframes slideUp {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes blink {
              0%, 100% { opacity: 1; }
              50% { opacity: 0; }
            }
            .chat-messages::-webkit-scrollbar { width: 4px; }
            .chat-messages::-webkit-scrollbar-track { background: transparent; }
            .chat-messages::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
            .chat-input:focus { border-color: rgba(0,229,160,0.4) !important; }
            .send-btn:hover { background: #00c98a !important; transform: scale(1.05); }
            .send-btn:disabled { opacity: 0.5; cursor: not-allowed; }
          `}</style>

          {/* Header */}
          <div style={{
            padding: '16px 20px', borderBottom: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', gap: 12,
            background: 'rgba(0,229,160,0.04)', borderRadius: '20px 20px 0 0'
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(0,229,160,0.3), rgba(124,106,247,0.3))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, border: '1px solid rgba(0,229,160,0.2)'
            }}>₹</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.3px' }}>Money Mentor AI</div>
              <div style={{ fontSize: 11, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', animation: 'blink 2s infinite' }}></span>
                Online · Powered by Llama 3
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{
              marginLeft: 'auto', background: 'var(--border)', border: 'none',
              color: 'var(--muted)', fontSize: 14, cursor: 'pointer',
              width: 28, height: 28, borderRadius: '50%', display: 'flex',
              alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s'
            }}>✕</button>
          </div>

          {/* Messages */}
          <div className="chat-messages" style={{
            flex: 1, overflowY: 'auto', padding: '16px',
            display: 'flex', flexDirection: 'column', gap: 14
          }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
                gap: 8, alignItems: 'flex-end'
              }}>
                {m.role === 'assistant' && (
                  <div style={{
                    width: 26, height: 26, borderRadius: '50%', flexShrink: 0,
                    background: 'rgba(0,229,160,0.15)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: 12,
                    border: '1px solid rgba(0,229,160,0.2)'
                  }}>₹</div>
                )}
                <div style={{
                  maxWidth: '78%', padding: '10px 14px',
                  borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  fontSize: 13, lineHeight: 1.6, whiteSpace: 'pre-wrap',
                  background: m.role === 'user' ? 'rgba(0,229,160,0.12)' : 'var(--surface2)',
                  color: m.role === 'user' ? 'var(--accent)' : 'var(--text)',
                  border: m.role === 'user' ? '1px solid rgba(0,229,160,0.2)' : '1px solid var(--border)'
                }}>{m.content}</div>
              </div>
            ))}
            {loading && (
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
                <div style={{
                  width: 26, height: 26, borderRadius: '50%',
                  background: 'rgba(0,229,160,0.15)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', fontSize: 12,
                  border: '1px solid rgba(0,229,160,0.2)'
                }}>₹</div>
                <div style={{
                  padding: '12px 16px', borderRadius: '16px 16px 16px 4px',
                  background: 'var(--surface2)', border: '1px solid var(--border)',
                  display: 'flex', gap: 4, alignItems: 'center'
                }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)',
                      animation: `blink 1.2s infinite ${i * 0.2}s`
                    }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{
            padding: '12px 16px', borderTop: '1px solid var(--border)',
            display: 'flex', gap: 8, alignItems: 'center'
          }}>
            <input
              className="chat-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask about SIP, tax, insurance..."
              style={{
                flex: 1, background: 'var(--surface2)',
                border: '1px solid var(--border)',
                borderRadius: 12, padding: '10px 14px', color: 'var(--text)',
                fontSize: 13, outline: 'none', transition: 'border-color 0.2s'
              }}
            />
            <button className="send-btn" onClick={send} disabled={loading} style={{
              background: 'var(--accent)', border: 'none', borderRadius: 12,
              width: 40, height: 40, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s', flexShrink: 0
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--bg)" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Tooltip on hover */}
      {hovered && !open && (
        <div style={{
          position: 'fixed', bottom: 30, right: 88,
          background: 'var(--surface)', border: '1px solid rgba(0,229,160,0.25)',
          borderRadius: 20, padding: '6px 12px',
          fontSize: 12, fontWeight: 600, color: 'var(--accent)', zIndex: 999,
          boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
          animation: 'slideUp 0.2s ease',
          whiteSpace: 'nowrap', letterSpacing: '0.3px'
        }}>
          AI Chatbot
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setOpen(o => !o)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: 'fixed', bottom: 24, right: 24, width: 56, height: 56,
          borderRadius: '50%', background: open ? 'var(--surface2)' : 'var(--accent)',
          border: open ? '1px solid rgba(0,229,160,0.3)' : 'none',
          cursor: 'pointer', zIndex: 1000,
          boxShadow: hovered ? '0 8px 30px rgba(0,229,160,0.5)' : '0 4px 20px rgba(0,229,160,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s', transform: hovered ? 'scale(1.1)' : 'scale(1)'
        }}
      >
        {open
          ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--bg)" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        }
      </button>
    </>
  )
}
