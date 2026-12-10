import { useEffect } from 'react'
import styles from './LandingPage.module.css'

export default function LandingPage({ onStart, onLifeEvent, onFIRE }) {
  useEffect(() => {
    const targets = [
      { id: 'c1', end: 247, suffix: '' },
      { id: 'c2', end: 23, suffix: '%' },
      { id: 'c3', end: 1842, suffix: '' },
    ]
    targets.forEach(({ id, end, suffix }) => {
      const el = document.getElementById(id)
      if (!el) return
      let current = 0
      const step = Math.ceil(end / 60)
      const timer = setInterval(() => {
        current = Math.min(current + step, end)
        el.textContent = current.toLocaleString('en-IN') + suffix
        if (current >= end) clearInterval(timer)
      }, 30)
    })
  }, [])

  return (
    <div className={styles.wrap}>
      <div className={styles.bg} />
      <nav className={styles.nav}>
        <span className={styles.logo}>₹ MoneyMentor</span>
      </nav>

      <main className={styles.hero}>
        <div className={styles.badge}>ET Gen AI Hackathon 2026 · Team PromptPioneers</div>
        <h1 className={styles.title}>
          Know your<br />
          <span className={styles.accent}>financial health</span><br />
          in 5 minutes.
        </h1>
        <p className={styles.sub}>
          95% of Indians have no financial plan. Financial advisors charge ₹25,000+/year.
          Get your personalised Money Health Score — completely free, powered by AI.
        </p>

        <button className={styles.cta} onClick={onStart}>
          Get my free score
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>

        <div className={styles.btnRow}>
          <button className={styles.secondary} onClick={onLifeEvent}>Life Event Advisor →</button>
          <button className={styles.secondary} onClick={onFIRE}>FIRE Planner →</button>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}><span>6</span><small>Dimensions scored</small></div>
          <div className={styles.stat}><span>5 min</span><small>To complete</small></div>
          <div className={styles.stat}><span>Free</span><small>Always</small></div>
        </div>
      </main>

      <div className={styles.howItWorks}>
        <p className={styles.howTitle}>How it works</p>
        <div className={styles.steps}>
          <div className={styles.step}>
            <div className={styles.stepIcon}>📋</div>
            <div className={styles.stepNum}>1</div>
            <div className={styles.stepText}>Fill a 5-minute form about your finances</div>
          </div>
          <div className={styles.stepArrow}>→</div>
          <div className={styles.step}>
            <div className={styles.stepIcon}>🤖</div>
            <div className={styles.stepNum}>2</div>
            <div className={styles.stepText}>AI analyses your financial health</div>
          </div>
          <div className={styles.stepArrow}>→</div>
          <div className={styles.step}>
            <div className={styles.stepIcon}>📊</div>
            <div className={styles.stepNum}>3</div>
            <div className={styles.stepText}>Get your score, plan and tips instantly</div>
          </div>
        </div>
      </div>

      <div className={styles.counter}>
        <div className={styles.counterItem}>
          <span className={styles.counterNum} id="c1">0</span>
          <small>Indians scored today</small>
        </div>
        <div className={styles.counterDivider} />
        <div className={styles.counterItem}>
          <span className={styles.counterNum} id="c2">0</span>
          <small>Avg score improvement</small>
        </div>
        <div className={styles.counterDivider} />
        <div className={styles.counterItem}>
          <span className={styles.counterNum} id="c3">0</span>
          <small>Financial plans generated</small>
        </div>
      </div>

      <div className={styles.dimensions}>
        {['Emergency fund','Insurance','Investments','Debt health','Tax efficiency','Retirement'].map(d => (
          <div key={d} className={styles.pill}>{d}</div>
        ))}
      </div>

      <div className={styles.teamFooter}>
        <div className={styles.teamDivider} />
        <div className={styles.teamInfo}>
          <span className={styles.teamBuilt}>Built for</span>
          <span className={styles.teamET}>ET Gen AI Hackathon 2026</span>
          <span className={styles.teamDot}>·</span>
          <span className={styles.teamName}>Team PromptPioneers</span>
        </div>
      </div>
    </div>
  )
}
