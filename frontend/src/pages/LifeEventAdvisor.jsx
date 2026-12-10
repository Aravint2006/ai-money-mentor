import { useState } from 'react'
import SummaryPopup from '../components/SummaryPopup'

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY

const EVENTS = [
  { id: 'bonus', icon: '💰', label: 'Got a bonus', desc: 'How to deploy your windfall smartly' },
  { id: 'marriage', icon: '💍', label: 'Getting married', desc: 'Joint financial planning for couples' },
  { id: 'baby', icon: '👶', label: 'New baby', desc: 'Planning for your child\'s future' },
  { id: 'inheritance', icon: '🏠', label: 'Got inheritance', desc: 'Managing sudden wealth wisely' },
  { id: 'health', icon: '🏥', label: 'Health emergency', desc: 'Handle sudden medical expenses wisely' },
  { id: 'home', icon: '🏡', label: 'Buying a home', desc: 'Smart home buying financial plan' },
]

const QUESTIONS = {
  bonus: [
    { key: 'amount', label: 'Bonus amount', placeholder: '500000', prefix: '₹' },
    { key: 'existing_debt', label: 'Existing EMI per month', placeholder: '20000', prefix: '₹' },
    { key: 'emergency_fund', label: 'Emergency fund (months)', placeholder: '3', prefix: '' },
    { key: 'tax_bracket', label: 'Tax bracket', type: 'select', options: ['5%', '10%', '15%', '20%', '30%'] },
  ],
  marriage: [
    { key: 'combined_income', label: 'Combined monthly income', placeholder: '150000', prefix: '₹' },
    { key: 'wedding_cost', label: 'Expected wedding cost', placeholder: '1000000', prefix: '₹' },
    { key: 'age', label: 'Your age', placeholder: '28', prefix: '' },
    { key: 'has_insurance', label: 'Have health insurance?', type: 'select', options: ['Yes', 'No'] },
  ],
  baby: [
    { key: 'income', label: 'Monthly household income', placeholder: '100000', prefix: '₹' },
    { key: 'age', label: 'Your age', placeholder: '30', prefix: '' },
    { key: 'savings', label: 'Current savings', placeholder: '500000', prefix: '₹' },
    { key: 'has_term', label: 'Have term insurance?', type: 'select', options: ['Yes', 'No'] },
  ],
  inheritance: [
    { key: 'amount', label: 'Inheritance amount', placeholder: '2000000', prefix: '₹' },
    { key: 'income', label: 'Monthly income', placeholder: '80000', prefix: '₹' },
    { key: 'age', label: 'Your age', placeholder: '35', prefix: '' },
    { key: 'risk', label: 'Risk appetite', type: 'select', options: ['Low', 'Medium', 'High'] },
  ],
  health: [
    { key: 'medical_cost', label: 'Expected medical cost', placeholder: '200000', prefix: '₹' },
    { key: 'savings', label: 'Current savings', placeholder: '300000', prefix: '₹' },
    { key: 'has_insurance', label: 'Have health insurance?', type: 'select', options: ['Yes', 'No'] },
    { key: 'monthly_income', label: 'Monthly income', placeholder: '60000', prefix: '₹' },
  ],
  home: [
    { key: 'budget', label: 'Home budget', placeholder: '5000000', prefix: '₹' },
    { key: 'income', label: 'Monthly income', placeholder: '100000', prefix: '₹' },
    { key: 'savings', label: 'Current savings', placeholder: '1000000', prefix: '₹' },
    { key: 'age', label: 'Your age', placeholder: '32', prefix: '' },
  ],
}

export default function LifeEventAdvisor({ onBack }) {
  const [step, setStep] = useState('select')
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [form, setForm] = useState({})
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [validationError, setValidationError] = useState('')

  const handleEventSelect = (event) => {
    setSelectedEvent(event)
    setForm({})
    setStep('form')
  }

  const handleSubmit = async () => {
    const questions = QUESTIONS[selectedEvent.id]
    const unanswered = questions.filter(q => !form[q.key] || form[q.key] === '')
    if (unanswered.length > 0) {
      setValidationError(`Please fill in: ${unanswered.map(q => q.label).join(', ')}`)
      setTimeout(() => setValidationError(''), 4000)
      return
    }
    setValidationError('')
    setLoading(true)
    try {
      const formDetails = Object.entries(form).map(([k, v]) => `${k}: ${v}`).join(', ')
      const prompt = `You are an expert Indian personal finance advisor. A user has the following life event: "${selectedEvent.label}".
User details: ${formDetails}
Give a comprehensive, personalised financial action plan for this life event. Format your response as JSON:
{"headline": "<encouraging one-line headline>","summary": "<2-3 sentence overview of their situation>","actions": [{ "priority": "High", "title": "<action title>", "detail": "<specific actionable advice with Indian financial context>" },{ "priority": "High", "title": "<action title>", "detail": "<specific actionable advice>" },{ "priority": "Medium", "title": "<action title>", "detail": "<specific actionable advice>" },{ "priority": "Medium", "title": "<action title>", "detail": "<specific actionable advice>" },{ "priority": "Low", "title": "<action title>", "detail": "<specific actionable advice>" }],"key_numbers": [{ "label": "<metric name>", "value": "<calculated value with ₹ or %>", "note": "<brief explanation>" },{ "label": "<metric name>", "value": "<calculated value>", "note": "<brief explanation>" },{ "label": "<metric name>", "value": "<calculated value>", "note": "<brief explanation>" }]}
Use Indian financial products: SIP, ELSS, NPS, PPF, term insurance, FD, etc. Be specific with numbers. Respond ONLY with valid JSON.`

      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GROQ_API_KEY}` },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 1000,
          temperature: 0.7
        })
      })
      const data = await res.json()
      let raw = data.choices[0].message.content.trim()
      if (raw.startsWith('```')) { raw = raw.split('```')[1]; if (raw.startsWith('json')) raw = raw.slice(4) }
      setResult(JSON.parse(raw.trim()))
      setStep('result')
    } catch (e) {
      alert('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const priorityColor = { High: '#ff5c5c', Medium: '#ffb347', Low: '#00e5a0' }

  return (
    <div style={{ minHeight: '100vh', padding: '40px 24px 80px', background: 'var(--bg)', position: 'relative' }}>
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 40% at 70% 30%, rgba(124,106,247,0.07) 0%, transparent 60%)'
      }} />
      <div style={{ maxWidth: 860, margin: '0 auto', position: 'relative' }}>

        {/* Back button */}
        <button onClick={onBack} style={{
          background: 'var(--border)', border: '1px solid var(--border)',
          color: 'var(--muted)', padding: '8px 16px', borderRadius: 100,
          cursor: 'pointer', fontSize: 13, marginBottom: 32, display: 'flex', alignItems: 'center', gap: 6
        }}>← Back</button>

        {/* Step: Select event */}
        {step === 'select' && (
          <>
            <div style={{ marginBottom: 40 }}>
              <div style={{
                display: 'inline-block', background: 'rgba(124,106,247,0.12)',
                border: '1px solid rgba(124,106,247,0.2)', color: 'var(--accent2)',
                fontSize: 11, fontWeight: 600, padding: '5px 12px', borderRadius: 100,
                textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 16
              }}>Life Event Advisor</div>
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 42, fontWeight: 800, color: 'var(--text)', letterSpacing: '-1px', marginBottom: 12 }}>
                What's happening<br />in your life?
              </h1>
              <p style={{ color: 'var(--muted)', fontSize: 16 }}>Get a personalised financial action plan for your life event.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
              {EVENTS.map(event => (
                <button key={event.id} onClick={() => handleEventSelect(event)} style={{
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 16, padding: '24px', textAlign: 'left', cursor: 'pointer',
                  transition: 'all 0.2s', color: 'var(--text)'
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(124,106,247,0.4)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  <div style={{ fontSize: 32, marginBottom: 12 }}>{event.icon}</div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{event.label}</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)' }}>{event.desc}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Step: Form */}
        {step === 'form' && selectedEvent && (
          <div style={{ maxWidth: 520, margin: '0 auto' }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>{selectedEvent.icon}</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, color: 'var(--text)', marginBottom: 8 }}>{selectedEvent.label}</h2>
            <p style={{ color: 'var(--muted)', marginBottom: 32 }}>Tell us a bit more to personalise your plan.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {QUESTIONS[selectedEvent.id].map(q => (
                <div key={q.key}>
                  <label style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 8 }}>{q.label}</label>
                  {q.type === 'select' ? (
                    <select value={form[q.key] || ''} onChange={e => setForm(f => ({ ...f, [q.key]: e.target.value }))} style={{
                      width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)',
                      borderRadius: 10, padding: '13px 16px', color: 'var(--text)', fontSize: 15, outline: 'none'
                    }}>
                      <option value="">Select...</option>
                      {q.options.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <div style={{ position: 'relative' }}>
                      {q.prefix && <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', fontSize: 15 }}>{q.prefix}</span>}
                      <input
                        type="number"
                        placeholder={q.placeholder}
                        value={form[q.key] || ''}
                        onChange={e => setForm(f => ({ ...f, [q.key]: e.target.value }))}
                        style={{
                          width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)',
                          borderRadius: 10, padding: `13px 16px 13px ${q.prefix ? '28px' : '16px'}`,
                          color: 'var(--text)', fontSize: 15, outline: 'none'
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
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
              marginTop: 32, width: '100%', background: 'var(--accent2)', border: 'none',
              borderRadius: 12, padding: '15px', color: '#fff', fontFamily: "'Syne', sans-serif",
              fontSize: 15, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
            }}>
              {loading ? 'Building your plan...' : 'Get my financial plan →'}
            </button>
          </div>
        )}

        {/* Step: Result */}
        {step === 'result' && result && (
          <>
            <div style={{
              background: 'var(--surface)', border: '1px solid rgba(124,106,247,0.2)',
              borderRadius: 20, padding: '32px', marginBottom: 24
            }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{selectedEvent.icon}</div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: 'var(--text)', marginBottom: 12 }}>{result.headline}</h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '0' }}>{result.summary}</p>
              <div style={{ marginTop: 16, marginBottom: 4 }}>
                <SummaryPopup
                  title={`${selectedEvent.label} — Financial Plan`}
                  content={`${result.headline}. ${result.summary} Your key numbers: ${result.key_numbers?.map(k => `${k.label} is ${k.value}. ${k.note}`).join('. ')}. Your action plan: ${result.actions?.map(a => `${a.priority} priority — ${a.title}: ${a.detail}`).join('. ')}`}
                />
              </div>
            </div>

            {/* Key numbers */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
              {result.key_numbers?.map((kn, i) => (
                <div key={i} style={{
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 16, padding: '20px'
                }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: 'var(--accent2)', marginBottom: 4 }}>{kn.value}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>{kn.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '0', lineHeight: '1.7' }}>{kn.note}</div>
                </div>
              ))}
            </div>

            {/* Action items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>Your action plan</h3>
              {result.actions?.map((action, i) => (
                <div key={i} style={{
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 14, padding: '20px', display: 'flex', gap: 16
                }}>
                  <div style={{
                    flexShrink: 0, padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 700,
                    height: 'fit-content', marginTop: 2,
                    background: `${priorityColor[action.priority]}15`,
                    color: priorityColor[action.priority],
                    border: `1px solid ${priorityColor[action.priority]}30`
                  }}>{action.priority}</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>{action.title}</div>
                    <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '0' }}>{action.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => { setStep('select'); setResult(null) }} style={{
              marginTop: 24, background: 'var(--border)', border: '1px solid var(--border)',
              color: 'var(--muted)', padding: '12px 24px', borderRadius: 100,
              cursor: 'pointer', fontSize: 14
            }}>← Try another event</button>
          </>
        )}
      </div>
    </div>
  )
}
