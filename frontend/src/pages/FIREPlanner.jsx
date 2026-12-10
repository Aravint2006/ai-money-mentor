import { useState } from 'react'
import SummaryPopup from '../components/SummaryPopup'

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY

export default function FIREPlanner({ onBack }) {
  const [form, setForm] = useState({
    age: '', monthly_income: '', monthly_expenses: '',
    current_savings: '', monthly_investment: '', target_retire_age: '',
    risk: 'Medium'
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [validationError, setValidationError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async () => {
    const requiredFields = ['age', 'monthly_income', 'monthly_expenses', 'current_savings', 'monthly_investment', 'target_retire_age']
    const missing = requiredFields.filter(k => !form[k] || form[k] === '')
    if (missing.length > 0) {
      setValidationError('Please fill in all fields before calculating your FIRE plan.')
      setTimeout(() => setValidationError(''), 4000)
      return
    }
    if (Number(form.target_retire_age) <= Number(form.age)) {
      setValidationError('Target retirement age must be greater than your current age.')
      setTimeout(() => setValidationError(''), 4000)
      return
    }
    setValidationError('')
    setLoading(true)
    try {
      const prompt = `You are an expert Indian financial planner. Calculate a FIRE (Financial Independence, Retire Early) plan for this user:
Age: ${form.age}
Monthly Income: ₹${form.monthly_income}
Monthly Expenses: ₹${form.monthly_expenses}
Current Savings: ₹${form.current_savings}
Monthly Investment: ₹${form.monthly_investment}
Target Retirement Age: ${form.target_retire_age}
Risk Appetite: ${form.risk}

Respond ONLY with valid JSON in this exact format:
{"fire_number": "<total corpus needed to retire e.g. ₹3.2 Crore>","current_trajectory_age": "<age they will reach FIRE at current savings rate>","monthly_sip_needed": "<monthly SIP needed to reach FIRE at target age>","years_to_fire": "<number of years to FIRE>","summary": "<2-3 sentence encouraging summary of their FIRE journey>","allocation": [{ "category": "Equity Mutual Funds", "percentage": 60, "amount": "<monthly amount>", "note": "<why>" },{ "category": "NPS / PPF", "percentage": 20, "amount": "<monthly amount>", "note": "<why>" },{ "category": "Emergency Fund", "percentage": 10, "amount": "<monthly amount>", "note": "<why>" },{ "category": "Gold / REITs", "percentage": 10, "amount": "<monthly amount>", "note": "<why>" }],"milestones": [{ "year": "<year>", "age": "<age>", "event": "<milestone e.g. First 10L saved>", "corpus": "<expected corpus>" },{ "year": "<year>", "age": "<age>", "event": "<milestone>", "corpus": "<expected corpus>" },{ "year": "<year>", "age": "<age>", "event": "<milestone>", "corpus": "<expected corpus>" },{ "year": "<year>", "age": "<age>", "event": "<FIRE achieved>", "corpus": "<final corpus>" }],"tips": ["<specific actionable tip 1 with Indian context>","<specific actionable tip 2>","<specific actionable tip 3>"]}`

      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GROQ_API_KEY}` },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 1200, temperature: 0.7
        })
      })
      const data = await res.json()
      let raw = data.choices[0].message.content.trim()
      if (raw.startsWith('```')) { raw = raw.split('```')[1]; if (raw.startsWith('json')) raw = raw.slice(4) }
      setResult(JSON.parse(raw.trim()))
    } catch (e) {
      alert('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { key: 'age', label: 'Current age', placeholder: '28' },
    { key: 'monthly_income', label: 'Monthly income', placeholder: '80000', prefix: '₹' },
    { key: 'monthly_expenses', label: 'Monthly expenses', placeholder: '45000', prefix: '₹' },
    { key: 'current_savings', label: 'Current total savings', placeholder: '500000', prefix: '₹' },
    { key: 'monthly_investment', label: 'Monthly investment', placeholder: '15000', prefix: '₹' },
    { key: 'target_retire_age', label: 'Target retirement age', placeholder: '45' },
  ]

  return (
    <div style={{ minHeight: '100vh', padding: '40px 24px 80px', background: 'var(--bg)' }}>
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 40% at 80% 20%, rgba(0,229,160,0.06) 0%, transparent 60%)'
      }} />
      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative' }}>
        <button onClick={onBack} style={{
          background: 'var(--surface2)', border: '1px solid var(--border)',
          color: 'var(--muted)', padding: '8px 16px', borderRadius: 100,
          cursor: 'pointer', fontSize: 13, marginBottom: 32,
          display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Plus Jakarta Sans', sans-serif"
        }}>← Back</button>

        {!result ? (
          <div style={{ maxWidth: 560, margin: '0 auto' }}>
            <div style={{
              display: 'inline-block', background: 'rgba(0,229,160,0.1)',
              border: '1px solid rgba(0,229,160,0.2)', color: 'var(--accent)',
              fontSize: 11, fontWeight: 700, padding: '5px 12px', borderRadius: 100,
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 16,
              fontFamily: "'Plus Jakarta Sans', sans-serif"
            }}>FIRE Path Planner</div>
            <h1 style={{
              fontFamily: "'Syne', sans-serif", fontSize: 40, fontWeight: 800,
              color: 'var(--text)', letterSpacing: '-1px', marginBottom: 12, lineHeight: 1.1
            }}>When can you<br />retire early? 🔥</h1>
            <p style={{
              color: 'var(--muted)', fontSize: 16, marginBottom: 36, lineHeight: 1.6,
              fontFamily: "'Plus Jakarta Sans', sans-serif"
            }}>Fill in your details and get a complete month-by-month FIRE roadmap.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {fields.map(f => (
                <div key={f.key}>
                  <label style={{
                    fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase',
                    letterSpacing: '0.5px', display: 'block', marginBottom: 8,
                    fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600
                  }}>{f.label}</label>
                  <div style={{ position: 'relative' }}>
                    {f.prefix && <span style={{
                      position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                      color: 'var(--muted)', fontSize: 15
                    }}>{f.prefix}</span>}
                    <input
                      type="number" placeholder={f.placeholder}
                      value={form[f.key]}
                      onChange={e => set(f.key, e.target.value)}
                      style={{
                        width: '100%', background: 'var(--surface2)',
                        border: '1px solid var(--border)', borderRadius: 10,
                        padding: `13px 16px 13px ${f.prefix ? '28px' : '16px'}`,
                        color: 'var(--text)', fontSize: 15, outline: 'none',
                        fontFamily: "'Plus Jakarta Sans', sans-serif"
                      }}
                    />
                  </div>
                </div>
              ))}

              <div>
                <label style={{
                  fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase',
                  letterSpacing: '0.5px', display: 'block', marginBottom: 8,
                  fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600
                }}>Risk appetite</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {['Low', 'Medium', 'High'].map(r => (
                    <button key={r} onClick={() => set('risk', r)} style={{
                      flex: 1, padding: '11px', borderRadius: 10, cursor: 'pointer',
                      fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, fontWeight: 600,
                      background: form.risk === r ? 'rgba(0,229,160,0.12)' : 'var(--surface2)',
                      border: form.risk === r ? '1px solid rgba(0,229,160,0.4)' : '1px solid var(--border)',
                      color: form.risk === r ? 'var(--accent)' : 'var(--muted)',
                      transition: 'all 0.15s'
                    }}>{r}</button>
                  ))}
                </div>
              </div>
            </div>

            {validationError && (
              <div style={{
                background: 'rgba(255,92,92,0.1)', border: '1px solid rgba(255,92,92,0.25)',
                borderRadius: 10, padding: '12px 16px', marginTop: 16,
                color: '#ff5c5c', fontSize: 13, fontWeight: 500,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                display: 'flex', alignItems: 'center', gap: 8
              }}>⚠️ {validationError}</div>
            )}
            <button onClick={handleSubmit} disabled={loading} style={{
              marginTop: 28, width: '100%', background: 'var(--accent)',
              border: 'none', borderRadius: 12, padding: '15px',
              color: '#0a0a0f', fontFamily: "'Syne', sans-serif",
              fontSize: 16, fontWeight: 800, cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1, transition: 'opacity 0.2s'
            }}>{loading ? 'Calculating your FIRE plan...' : 'Calculate my FIRE number 🔥'}</button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
              <SummaryPopup
                title="Your FIRE Plan Summary"
                content={`Your FIRE number is ${result.fire_number}. ${result.summary} You need a monthly SIP of ${result.monthly_sip_needed} to retire in ${result.years_to_fire} years. Key milestones: ${result.milestones?.map(m => `At age ${m.age} in ${m.year}: ${m.event} with corpus ${m.corpus}`).join('. ')}. Tips: ${result.tips?.join('. ')}`}
              />
            </div>

            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 16, marginBottom: 24
            }}>
              {[
                { label: 'FIRE number', value: result.fire_number, icon: '🎯' },
                { label: 'Monthly SIP needed', value: result.monthly_sip_needed, icon: '📈' },
                { label: 'Years to FIRE', value: result.years_to_fire + ' years', icon: '⏳' },
                { label: 'Retire by age', value: result.current_trajectory_age, icon: '🔥' },
              ].map((stat, i) => (
                <div key={i} style={{
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 16, padding: '22px'
                }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{stat.icon}</div>
                  <div style={{
                    fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800,
                    color: 'var(--accent)', marginBottom: 4
                  }}>{stat.value}</div>
                  <div style={{
                    fontSize: 12, color: 'var(--muted)', fontFamily: "'Plus Jakarta Sans', sans-serif",
                    textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600
                  }}>{stat.label}</div>
                </div>
              ))}
            </div>

            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 16, padding: '24px', marginBottom: 24
            }}>
              <h3 style={{
                fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800,
                color: 'var(--text)', marginBottom: 16
              }}>Your FIRE summary</h3>
              <p style={{
                color: 'var(--muted)', lineHeight: 1.8, fontSize: 15,
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}>{result.summary}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
              <div style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 16, padding: '24px'
              }}>
                <h3 style={{
                  fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 800,
                  color: 'var(--text)', marginBottom: 16
                }}>Recommended allocation</h3>
                {result.allocation?.map((a, i) => (
                  <div key={i} style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{
                        fontSize: 13, fontWeight: 600, color: 'var(--text)',
                        fontFamily: "'Plus Jakarta Sans', sans-serif"
                      }}>{a.category}</span>
                      <span style={{
                        fontSize: 13, color: 'var(--accent)', fontWeight: 700,
                        fontFamily: "'Plus Jakarta Sans', sans-serif"
                      }}>{a.percentage}% · {a.amount}</span>
                    </div>
                    <div style={{ height: 6, background: 'var(--surface2)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', width: `${a.percentage}%`,
                        background: 'var(--accent)', borderRadius: 3,
                        transition: 'width 1s ease'
                      }} />
                    </div>
                    <div style={{
                      fontSize: 12, color: 'var(--muted)', marginTop: 4,
                      fontFamily: "'Plus Jakarta Sans', sans-serif"
                    }}>{a.note}</div>
                  </div>
                ))}
              </div>

              <div style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 16, padding: '24px'
              }}>
                <h3 style={{
                  fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 800,
                  color: 'var(--text)', marginBottom: 16
                }}>Your milestones</h3>
                {result.milestones?.map((m, i) => (
                  <div key={i} style={{
                    display: 'flex', gap: 14, marginBottom: 16, alignItems: 'flex-start'
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                      background: i === result.milestones.length - 1 ? 'rgba(0,229,160,0.15)' : 'var(--surface2)',
                      border: `1px solid ${i === result.milestones.length - 1 ? 'rgba(0,229,160,0.3)' : 'var(--border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 14, fontWeight: 700, color: 'var(--accent)',
                      fontFamily: "'Syne', sans-serif"
                    }}>{i + 1}</div>
                    <div>
                      <div style={{
                        fontSize: 13, fontWeight: 700, color: 'var(--text)',
                        fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: 2
                      }}>{m.event}</div>
                      <div style={{
                        fontSize: 12, color: 'var(--muted)',
                        fontFamily: "'Plus Jakarta Sans', sans-serif"
                      }}>Age {m.age} · {m.year} · {m.corpus}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 16, padding: '24px', marginBottom: 24
            }}>
              <h3 style={{
                fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 800,
                color: 'var(--text)', marginBottom: 14
              }}>Pro tips for your FIRE journey</h3>
              {result.tips?.map((tip, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 12, marginBottom: 12, alignItems: 'flex-start'
                }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                  <span style={{
                    fontSize: 14, color: 'var(--muted)', lineHeight: 1.6,
                    fontFamily: "'Plus Jakarta Sans', sans-serif"
                  }}>{tip}</span>
                </div>
              ))}
            </div>

            <button onClick={() => setResult(null)} style={{
              background: 'var(--surface2)', border: '1px solid var(--border)',
              color: 'var(--muted)', padding: '12px 24px', borderRadius: 100,
              cursor: 'pointer', fontSize: 14, fontFamily: "'Plus Jakarta Sans', sans-serif"
            }}>← Recalculate</button>
          </>
        )}
      </div>
    </div>
  )
}
