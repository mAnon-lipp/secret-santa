import { useState } from 'react'
import {
  createAssignments,
  createParticipantId,
  isValidSession,
} from '../lib/secretSanta.js'

const STORAGE_KEY = 'secret-santa-session-v1'

function emptySession() {
  return { participants: [], assignments: null, revealed: [] }
}

function readSavedSession() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) {
      return { session: emptySession(), message: '' }
    }

    const parsed = JSON.parse(saved)
    if (!isValidSession(parsed)) {
      return {
        session: emptySession(),
        message: 'La session sauvegardée est invalide. Tu peux commencer une nouvelle partie.',
      }
    }

    return {
      session: {
        participants: parsed.participants,
        assignments: parsed.assignments,
        revealed: parsed.revealed,
      },
      message: '',
    }
  } catch (error) {
    console.error('Impossible de lire la session Secret Santa sauvegardée.', error)
    return {
      session: emptySession(),
      message: 'La session sauvegardée n’a pas pu être lue. Tu peux commencer une nouvelle partie.',
    }
  }
}

export function useSecretSantaSession() {
  const [initial] = useState(readSavedSession)
  const [session, setSession] = useState(initial.session)
  const [storageMessage, setStorageMessage] = useState(initial.message)

  function updateSession(nextSession) {
    setSession(nextSession)
    try {
      window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ version: 1, ...nextSession }),
      )
      setStorageMessage('')
    } catch (error) {
      console.error('Impossible de sauvegarder la session Secret Santa.', error)
      setStorageMessage('La sauvegarde locale est indisponible sur cet appareil.')
    }
  }

  function addParticipant(rawName) {
    const name = rawName.trim()
    if (!name) {
      return 'Écris un prénom avant de l’ajouter.'
    }

    if (
      session.participants.some(
        (participant) => participant.name.toLowerCase() === name.toLowerCase(),
      )
    ) {
      return `Doublon ! Un seul ${name} par soirée.`
    }

    updateSession({
      participants: [...session.participants, { id: createParticipantId(), name }],
      assignments: null,
      revealed: [],
    })
    return ''
  }

  function removeParticipant(id) {
    updateSession({
      participants: session.participants.filter((participant) => participant.id !== id),
      assignments: null,
      revealed: [],
    })
  }

  function startDraw() {
    if (session.participants.length < 3) {
      return false
    }

    const assignments = createAssignments(session.participants)
    updateSession({ ...session, assignments, revealed: [] })
    return true
  }

  function markRevealed(id) {
    if (!session.revealed.includes(id)) {
      updateSession({ ...session, revealed: [...session.revealed, id] })
    }
  }

  return {
    addParticipant,
    markRevealed,
    removeParticipant,
    session,
    startDraw,
    storageMessage,
  }
}
