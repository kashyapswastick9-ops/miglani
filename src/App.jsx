import { useState, useCallback } from 'react'
import LandingPage from './pages/LandingPage'
import ApologyPage from './pages/ApologyPage'

function App() {
  const [phase, setPhase] = useState('landing') // 'landing' | 'transitioning' | 'apology'

  const handleHeartClick = useCallback(() => {
    if (phase !== 'landing') return
    setPhase('transitioning')

    // After the transition animations complete (~1.8s), reveal the apology page
    setTimeout(() => {
      setPhase('apology')
    }, 1800)
  }, [phase])

  return (
    <div className="relative min-h-dvh bg-gradient-to-br from-blue-50 via-indigo-50/60 to-purple-50/40">
      {/* Landing page — visible until transition completes */}
      {phase !== 'apology' && (
        <LandingPage
          onHeartClick={handleHeartClick}
          isTransitioning={phase === 'transitioning'}
        />
      )}

      {/* Apology page — fades in after transition */}
      {phase === 'apology' && (
        <ApologyPage />
      )}
    </div>
  )
}

export default App
