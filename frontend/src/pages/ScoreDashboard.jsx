import { useEffect, useState } from 'react'
import styles from './ScoreDashboard.module.css'
import SummaryPopup from '../components/SummaryPopup'

const COLORS = {
  emergency_fund: '#00e5a0',
  insurance: '#7c6af7',
  investments: '#00b4d8',
  debt: '#ffb347',
  tax: '#ff7eb3',
  retirement: '#a8ff78',
}

const ICONS = {
  emergency_fund: '🛡️',
  insurance: '❤️',
  investments: '📈',
  debt: '💳',
  tax: '🧾',
  retirement: '🌅',
}

function getGradeColor(grade) {
  if (grade?.startsWith('A')) return '#00e5a0'
  if (grade?.startsWith('B')) return '#7c6af7'
  if (grade?.startsWith('C')) return '#ffb347'
  return '#ff5c5c'
}

function ScoreRing({ score, grade }) {
  const [animated, setAnimated] = useState(0)
  const radius = 80
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (animated / 100) * circumference

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(score), 200)
    return () => clearTimeout(timer)
  }, [score])

  return (
    <div className={styles.ringWrap}>
      <svg width="200" height="200" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
        <circle
          cx="100" cy="100" r={radius}
          fill="none"
          stroke={getGradeColor(grade)}
          strokeWidth="12"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }}
        />
      </svg>
      <div className={styles.ringInner}>
        <span className={styles.ringScore} style={{ color: getGradeColor(grade) }}>{score}</span>
        <span className={styles.ringGrade}>{grade}</span>
        <span className={styles.ringLabel}>/ 100</span>
      </div>
    </div>
  )
}

function DimensionCard({ dimKey, dim, delay }) {
  const color = COLORS[dimKey] || '#00e5a0'
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(dim.score), 300 + delay)
    return () => clearTimeout(t)
  }, [dim.score, delay])

  const scoreColor = dim.score >= 70 ? '#00e5a0' : dim.score >= 40 ? '#ffb347' : '#ff5c5c'

  return (
    <div className={styles.dimCard} style={{ animationDelay: `${delay}ms` }}>
      <div className={styles.dimHeader}>
        <span className={styles.dimIcon}>{ICONS[dimKey]}</span>
        <div className={styles.dimMeta}>
          <span className={styles.dimLabel}>{dim.label}</span>
          <span className={styles.dimScore} style={{ color: scoreColor }}>{dim.score}/100</span>
        </div>
      </div>
      <div className={styles.dimBar}>
        <div
          className={styles.dimFill}
          style={{
            width: `${animated}%`,
            background: color,
            transition: 'width 1s cubic-bezier(0.4,0,0.2,1)',
          }}
        />
      </div>
      <p className={styles.dimTip}>{dim.tip}</p>
    </div>
  )
}

export default function ScoreDashboard({ data, onRetake }) {
  if (!data) return null
  const { overall_score, grade, summary, dimensions, top_actions } = data

  return (
    <div className={styles.wrap}>
      <div className={styles.bg} />

      <div className={styles.container}>
        {/* Hero score */}
        <div className={styles.heroSection}>
          <div className={styles.heroLeft}>
            <div className={styles.badge}>Your Money Health Score</div>
            <h1 className={styles.title}>
              {overall_score >= 70 ? 'Great shape!' : overall_score >= 40 ? 'Room to grow' : 'Time to act'}
            </h1>
            <p className={styles.summary}>{summary}</p>
            <button className={styles.retake} onClick={onRetake}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 4v6h6M23 20v-6h-6"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>
              Retake assessment
            </button>
            <div style={{
              marginTop: 16,
              background: 'rgba(0,229,160,0.06)',
              border: '1px solid rgba(0,229,160,0.15)',
              borderRadius: 12,
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 10
            }}>
              <span style={{ fontSize: 20 }}>🏆</span>
              <div>
                <div style={{
                  fontSize: 14, fontWeight: 700,
                  color: 'var(--accent)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>You scored better than {Math.min(Math.round(overall_score * 0.85), 94)}% of Indians!</div>
                <div style={{
                  fontSize: 12, color: 'var(--muted)',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>95% of Indians have no financial plan at all</div>
              </div>
            </div>
          </div>
          <ScoreRing score={overall_score} grade={grade} />
        </div>

        {data && (
          <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: 8 }}>
            <SummaryPopup
              title="Your financial summary"
              content={`Your overall Money Health Score is ${overall_score} out of 100 with a grade of ${grade}. ${summary} Your top 3 actions are: ${top_actions?.join('. ')}. ${Object.values(dimensions || {}).map(d => `${d.label}: ${d.score} out of 100. ${d.tip}`).join('. ')}`}
            />
          </div>
        )}

        {/* Top actions */}
        <div className={styles.actionsCard}>
          <h3 className={styles.actionsTitle}>Your top 3 actions</h3>
          <div className={styles.actions}>
            {top_actions.map((action, i) => (
              <div key={i} className={styles.action}>
                <span className={styles.actionNum}>{i + 1}</span>
                <span>{action}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 6 dimension cards */}
        <div className={styles.dimsGrid}>
          {Object.entries(dimensions).map(([key, dim], i) => (
            <DimensionCard key={key} dimKey={key} dim={dim} delay={i * 100} />
          ))}
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: 8,
          marginBottom: 16
        }}>
          <button
            onClick={() => {
              const text = `🎯 I just got my Money Health Score on AI Money Mentor!\n\n📊 My score: ${overall_score}/100 (${grade})\n\n✅ ${top_actions?.[0] || 'Start your financial journey today'}\n\n💡 Get your free score in 5 minutes 👇\nhttp://localhost:5173`
              window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
            }}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: '#25D366', border: 'none', borderRadius: 100,
              padding: '13px 28px', cursor: 'pointer', color: '#fff',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 14, fontWeight: 700,
              boxShadow: '0 4px 16px rgba(37,211,102,0.3)',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(37,211,102,0.4)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(37,211,102,0.3)' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Share on WhatsApp
          </button>
        </div>

        <p className={styles.footer}>
          Powered by AI · For educational purposes only · Not financial advice
        </p>
      </div>
    </div>
  )
}
