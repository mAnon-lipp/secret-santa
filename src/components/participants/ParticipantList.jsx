import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ParticipantCard } from './ParticipantCard.jsx'

export function ParticipantList({
  emptyMessage = 'La liste attend ses premiers cadeaux.',
  onRemove,
  participants,
}) {
  const listRef = useRef(null)
  const previousIds = useRef(new Set())
  const removingIds = useRef(new Set())
  const { contextSafe } = useGSAP({ scope: listRef })
  const animateRemove = contextSafe((item, onComplete) => {
    gsap.to(item, {
      autoAlpha: 0,
      x: 18,
      duration: 0.22,
      ease: 'power2.in',
      onComplete,
    })
  })

  useGSAP(
    () => {
      const items = Array.from(
        listRef.current?.querySelectorAll('[data-participant-id]') ?? [],
      )
      const addedItems = items.filter(
        (item) => !previousIds.current.has(item.dataset.participantId),
      )

      if (addedItems.length > 0) {
        gsap.fromTo(
          addedItems,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.07,
            ease: 'power2.out',
          },
        )
      }

      previousIds.current = new Set(
        items.map((item) => item.dataset.participantId),
      )
    },
    { dependencies: [participants.length], scope: listRef, revertOnUpdate: true },
  )

  function handleRemove(id) {
    if (!onRemove || removingIds.current.has(id)) {
      return
    }

    const item = Array.from(
      listRef.current?.querySelectorAll('[data-participant-id]') ?? [],
    ).find((element) => element.dataset.participantId === id)

    if (!item) {
      onRemove(id)
      return
    }

    removingIds.current.add(id)
    animateRemove(item, () => onRemove(id))
  }

  return (
    <div ref={listRef}>
      {participants.length === 0 ? (
        <p className="border-2 border-dashed border-muted px-5 py-8 text-center text-cream">
          {emptyMessage}
        </p>
      ) : (
        <ul className="grid gap-4">
          {participants.map((participant, index) => (
            <li data-participant-id={participant.id} key={participant.id}>
              <ParticipantCard
                name={participant.name}
                onRemove={onRemove ? () => handleRemove(participant.id) : undefined}
                tone={index % 2 === 0 ? 'paper' : 'candy'}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
