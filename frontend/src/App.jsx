import { useState, useEffect } from 'react'
import LandingPage from './pages/LandingPage'
import OnboardingForm from './pages/OnboardingForm'
import ScoreDashboard from './pages/ScoreDashboard'
import LifeEventAdvisor from './pages/LifeEventAdvisor'
import FIREPlanner from './pages/FIREPlanner'
import ChatBot from './components/ChatBot'
import Navbar from './components/Navbar'

export default function App() {
  const [page, setPage] = useState('landing')
  const [scoreData, setScoreData] = useState(null)
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light') {
      root.style.setProperty('--bg', '#f7f7f2')
      root.style.setProperty('--surface', '#ffffff')
      root.style.setProperty('--surface2', '#f0f0ea')
      root.style.setProperty('--border', 'rgba(0,0,0,0.07)')
      root.style.setProperty('--text', '#111111')
      root.style.setProperty('--muted', 'rgba(0,0,0,0.5)')
      root.style.setProperty('--accent', '#0a9e6e')
      root.style.setProperty('--accent2', '#5b4fd4')
      root.style.setProperty('--danger', '#d93025')
      root.style.setProperty('--warn', '#e37400')
    } else {
      root.style.setProperty('--bg', '#0a0a0f')
      root.style.setProperty('--surface', '#13131a')
      root.style.setProperty('--surface2', '#1c1c26')
      root.style.setProperty('--border', 'rgba(255,255,255,0.08)')
      root.style.setProperty('--text', '#f0efe8')
      root.style.setProperty('--muted', 'rgba(240,239,232,0.5)')
      root.style.setProperty('--accent', '#00e5a0')
      root.style.setProperty('--accent2', '#7c6af7')
    }
  }, [theme])

  return (
    <>
      <Navbar onHome={() => setPage('landing')} theme={theme} setTheme={setTheme} />
      <div style={{ paddingTop: 60 }}>
        {page === 'landing' && (
          <LandingPage
            onStart={() => setPage('form')}
            onLifeEvent={() => setPage('lifeevent')}
            onFIRE={() => setPage('fire')}
          />
        )}
        {page === 'form' && (
          <OnboardingForm
            onResult={(data) => { setScoreData(data); setPage('score') }}
            onBack={() => setPage('landing')}
          />
        )}
        {page === 'score' && (
          <ScoreDashboard
            data={scoreData}
            onRetake={() => setPage('form')}
          />
        )}
        {page === 'lifeevent' && <LifeEventAdvisor onBack={() => setPage('landing')} />}
        {page === 'fire' && <FIREPlanner onBack={() => setPage('landing')} />}
      </div>
      <ChatBot />
    </>
  )
}
