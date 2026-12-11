export function isValidSession(value) {
  if (
    !value ||
    value.version !== 1 ||
    !Array.isArray(value.participants) ||
    !Array.isArray(value.revealed) ||
    (value.assignments !== null &&
      (typeof value.assignments !== 'object' || Array.isArray(value.assignments)))
  ) {
    return false
  }

  const ids = value.participants.map((participant) => participant?.id)
  const names = value.participants.map((participant) =>
    typeof participant?.name === 'string' ? participant.name.trim().toLowerCase() : '',
  )

  if (
    value.participants.some(
      (participant) =>
        typeof participant?.id !== 'string' ||
        typeof participant.name !== 'string' ||
        participant.name.trim() === '',
    ) ||
    new Set(ids).size !== ids.length ||
    new Set(names).size !== names.length
  ) {
    return false
  }

  const participantIds = new Set(ids)
  if (
    value.revealed.some((id) => !participantIds.has(id)) ||
    new Set(value.revealed).size !== value.revealed.length
  ) {
    return false
  }

  if (value.assignments === null) {
    return value.revealed.length === 0
  }

  const assignments = Object.entries(value.assignments)
  const recipients = assignments.map(([, recipientId]) => recipientId)

  return (
    ids.length >= 3 &&
    assignments.length === ids.length &&
    assignments.every(
      ([giverId, recipientId]) =>
        participantIds.has(giverId) &&
        participantIds.has(recipientId) &&
        giverId !== recipientId,
    ) &&
    new Set(recipients).size === ids.length
  )
}

export function createAssignments(participants) {
  if (participants.length < 2) {
    throw new RangeError('At least two participants are required to create assignments.')
  }
  if (new Set(participants.map((participant) => participant.id)).size !== participants.length) {
    throw new TypeError('Participant IDs must be unique to create assignments.')
  }

  let recipients
  do {
    recipients = [...participants]

    for (let index = recipients.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1))
      ;[recipients[index], recipients[swapIndex]] = [recipients[swapIndex], recipients[index]]
    }
  } while (participants.some((participant, index) => participant.id === recipients[index].id))

  return Object.fromEntries(
    participants.map((participant, index) => [participant.id, recipients[index].id]),
  )
}

export function createParticipantId() {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}
