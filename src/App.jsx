import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useSecretSantaSession } from './hooks/useSecretSantaSession.js'
import { HomePage } from './pages/HomePage.jsx'
import { ParticipantsPage } from './pages/ParticipantsPage.jsx'
import { DrawPage } from './pages/DrawPage.jsx'

gsap.registerPlugin(useGSAP)

function App() {
  const [screen, setScreen] = useState('home')
  const screenRef = useRef(null)
  const {
    addParticipant,
    markRevealed,
    removeParticipant,
    session,
    startDraw,
    storageMessage,
  } = useSecretSantaSession()

  useGSAP(
    () => {
      if (screen === 'home') {
        return
      }

      gsap.fromTo(
        '.page-transition',
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' },
      )
    },
    { dependencies: [screen], scope: screenRef, revertOnUpdate: true },
  )

  function openDraw() {
    if (session.assignments || startDraw()) {
      setScreen('draw')
    }
  }

  return (
    <div
      className="min-h-dvh min-w-80 bg-ink font-body text-cream antialiased scheme-dark"
      ref={screenRef}
    >
      {storageMessage && (
        <p
          className="fixed inset-x-4 top-4 z-[60] mx-auto max-w-xl border-2 border-cream bg-santa px-4 py-3 text-center font-semibold text-cream shadow-print"
          role="status"
        >
          {storageMessage}
        </p>
      )}

      {screen === 'participants' ? (
        <ParticipantsPage
          hasExistingDraw={Boolean(session.assignments)}
          onAdd={addParticipant}
          onBack={() => setScreen('home')}
          onRemove={removeParticipant}
          onStart={openDraw}
          participants={session.participants}
        />
      ) : screen === 'draw' && session.assignments ? (
        <DrawPage
          assignments={session.assignments}
          onBack={() => setScreen('participants')}
          onMarkRevealed={markRevealed}
          onRestart={startDraw}
          participants={session.participants}
          revealed={session.revealed}
        />
      ) : (
        <HomePage onStart={() => setScreen('participants')} />
      )}
    </div>
  )
}

export default App
