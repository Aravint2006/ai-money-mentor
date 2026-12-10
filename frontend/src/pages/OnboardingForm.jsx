import { useState } from 'react'
import { getHealthScore } from '../api'
import styles from './OnboardingForm.module.css'

const STEPS = [
  { id: 1, title: 'Basic info', sub: "Let's start with the basics" },
  { id: 2, title: 'Income & expenses', sub: 'Your monthly cash flow' },
  { id: 3, title: 'Savings & investments', sub: 'Where your money works' },
  { id: 4, title: 'Debt & insurance', sub: 'Protection and liabilities' },
  { id: 5, title: 'Tax & retirement', sub: 'Planning for the future' },
]

const defaultForm = {
  age: '',
  monthly_income: '',
  monthly_expenses: '',
  emergency_fund_months: '',
  has_health_insurance: false,
  has_life_insurance: false,
  monthly_investment: '',
  investment_types: [],
  monthly_emi: '',
  uses_80c: false,
  has_nps_ppf: false,
}

const INVEST_OPTIONS = ['Mutual Funds / SIP', 'Stocks', 'FD / RD', 'Gold', 'Real Estate', 'PPF / NPS']

export default function OnboardingForm({ onResult, onBack }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(defaultForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [validationMsg, setValidationMsg] = useState('')

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const toggleInvest = (opt) => {
    setForm(f => ({
      ...f,
      investment_types: f.investment_types.includes(opt)
        ? f.investment_types.filter(x => x !== opt)
        : [...f.investment_types, opt]
    }))
  }

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    try {
      const payload = {
        ...form,
        age: Number(form.age),
        monthly_income: Number(form.monthly_income),
        monthly_expenses: Number(form.monthly_expenses),
        emergency_fund_months: Number(form.emergency_fund_months),
        monthly_investment: Number(form.monthly_investment),
        monthly_emi: Number(form.monthly_emi),
      }
      const res = await getHealthScore(payload)
      onResult(res.data)
    } catch (e) {
      setError('Something went wrong. Please check your API key and try again.')
    } finally {
      setLoading(false)
    }
  }

  const progress = ((step - 1) / (STEPS.length - 1)) * 100

  return (
    <div className={styles.wrap}>
      <div className={styles.bg} />

      <div className={styles.card}>
        {/* Header */}
        <div className={styles.header}>
          <button className={styles.back} onClick={step === 1 ? onBack : () => setStep(s => s - 1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <div className={styles.stepInfo}>
            <span className={styles.stepLabel}>Step {step} of {STEPS.length}</span>
            <div className={styles.progressBar}><div className={styles.progressFill} style={{ width: `${progress}%` }} /></div>
          </div>
        </div>

        {/* Title */}
        <div className={styles.titleBlock}>
          <h2 className={styles.title}>{STEPS[step-1].title}</h2>
          <p className={styles.sub}>{STEPS[step-1].sub}</p>
        </div>

        {/* Step content */}
        <div className={styles.fields}>
          {step === 1 && (
            <Field label="Your age" hint="Years">
              <input type="number" placeholder="28" value={form.age} onChange={e => set('age', e.target.value)} onKeyDown={e => e.key === 'Enter' && document.querySelector('button.next')?.click()} className={styles.input} />
            </Field>
          )}

          {step === 2 && (<>
            <Field label="Monthly take-home income" hint="₹">
              <input type="number" placeholder="75000" value={form.monthly_income} onChange={e => set('monthly_income', e.target.value)} onKeyDown={e => e.key === 'Enter' && document.querySelector('button.next')?.click()} className={styles.input} />
            </Field>
            <Field label="Monthly expenses" hint="₹ (rent + food + bills + lifestyle)">
              <input type="number" placeholder="45000" value={form.monthly_expenses} onChange={e => set('monthly_expenses', e.target.value)} onKeyDown={e => e.key === 'Enter' && document.querySelector('button.next')?.click()} className={styles.input} />
            </Field>
          </>)}

          {step === 3 && (<>
            <Field label="Emergency fund" hint="How many months of expenses saved?">
              <input type="number" placeholder="3" value={form.emergency_fund_months} onChange={e => set('emergency_fund_months', e.target.value)} onKeyDown={e => e.key === 'Enter' && document.querySelector('button.next')?.click()} className={styles.input} />
            </Field>
            <Field label="Monthly investment amount" hint="₹ (SIPs + stocks + any savings)">
              <input type="number" placeholder="10000" value={form.monthly_investment} onChange={e => set('monthly_investment', e.target.value)} onKeyDown={e => e.key === 'Enter' && document.querySelector('button.next')?.click()} className={styles.input} />
            </Field>
            <Field label="Where do you invest?" hint="Select all that apply">
              <div className={styles.chips}>
                {INVEST_OPTIONS.map(opt => (
                  <button
                    key={opt}
                    type="button"
                    className={`${styles.chip} ${form.investment_types.includes(opt) ? styles.chipActive : ''}`}
                    onClick={() => toggleInvest(opt)}
                  >{opt}</button>
                ))}
              </div>
            </Field>
          </>)}

          {step === 4 && (<>
            <Field label="Monthly EMI / debt payments" hint="₹ (home loan + car + personal loans)">
              <input type="number" placeholder="0" value={form.monthly_emi} onChange={e => set('monthly_emi', e.target.value)} onKeyDown={e => e.key === 'Enter' && document.querySelector('button.next')?.click()} className={styles.input} />
            </Field>
            <Field label="Insurance">
              <div className={styles.toggleRow}>
                <Toggle label="Health insurance" checked={form.has_health_insurance} onChange={v => set('has_health_insurance', v)} />
                <Toggle label="Life / term insurance" checked={form.has_life_insurance} onChange={v => set('has_life_insurance', v)} />
              </div>
            </Field>
          </>)}

          {step === 5 && (<>
            <Field label="Tax saving">
              <Toggle label="I use 80C deductions (ELSS, LIC, PPF, etc.)" checked={form.uses_80c} onChange={v => set('uses_80c', v)} />
            </Field>
            <Field label="Retirement planning">
              <Toggle label="I contribute to NPS or PPF" checked={form.has_nps_ppf} onChange={v => set('has_nps_ppf', v)} />
            </Field>
          </>)}
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <>
          {validationMsg && (
            <div style={{
              background: 'rgba(255,92,92,0.1)', border: '1px solid rgba(255,92,92,0.25)',
              borderRadius: 10, padding: '11px 16px', marginBottom: 12,
              color: '#ff5c5c', fontSize: 13, fontWeight: 500,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              display: 'flex', alignItems: 'center', gap: 8
            }}>⚠️ {validationMsg}</div>
          )}
          <button
            className={`${styles.next} next`}
            onClick={() => {
              if (step === 1 && !form.age) { setValidationMsg('Please enter your age.'); setTimeout(() => setValidationMsg(''), 3000); return }
              if (step === 2 && (!form.monthly_income || !form.monthly_expenses)) { setValidationMsg('Please enter your income and expenses.'); setTimeout(() => setValidationMsg(''), 3000); return }
              if (step === 3 && (!form.emergency_fund_months || !form.monthly_investment)) { setValidationMsg('Please fill in emergency fund and investment amount.'); setTimeout(() => setValidationMsg(''), 3000); return }
              if (step === 4 && form.monthly_emi === '') { setValidationMsg('Please enter your monthly EMI (enter 0 if none).'); setTimeout(() => setValidationMsg(''), 3000); return }
              setValidationMsg('')
              if (step < STEPS.length) setStep(s => s + 1)
              else handleSubmit()
            }}
            disabled={loading}
          >
            {loading ? <span className={styles.spinner} /> : null}
            {loading ? 'Analysing your finances...' : step < STEPS.length ? 'Continue' : 'Get my score'}
            {!loading && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>}
          </button>
        </>
      </div>
    </div>
  )
}

function Field({ label, hint, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label style={{ fontSize: 13, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
        {label} {hint && <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>— {hint}</span>}
      </label>
      {children}
    </div>
  )
}

function Toggle({ label, checked, onChange }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', padding: '12px 0' }}>
      <div style={{
        width: 44, height: 24, borderRadius: 12, background: checked ? 'var(--accent)' : 'var(--surface2)',
        border: '1px solid var(--border)', position: 'relative', transition: 'background 0.2s', flexShrink: 0
      }} onClick={() => onChange(!checked)}>
        <div style={{
          width: 18, height: 18, borderRadius: '50%', background: '#fff',
          position: 'absolute', top: 2, left: checked ? 22 : 2, transition: 'left 0.2s'
        }} />
      </div>
      <span style={{ fontSize: 15, color: 'var(--text)' }}>{label}</span>
    </label>
  )
}
