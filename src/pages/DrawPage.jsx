import { useState } from 'react'
import { Button } from '../ui/Button.jsx'
import { Card } from '../ui/Card.jsx'
import { SectionHeading } from '../ui/SectionHeading.jsx'
import { GiftRevealCard } from '../components/draw/GiftRevealCard.jsx'
import { RevealParticipantCard } from '../components/draw/RevealParticipantCard.jsx'
import { SpoilerConfirmDialog } from '../components/draw/SpoilerConfirmDialog.jsx'

export function DrawPage({
  assignments,
  onBack,
  onMarkRevealed,
  onRestart,
  participants,
  revealed,
}) {
  const [confirmingId, setConfirmingId] = useState(null)
  const [revealingId, setRevealingId] = useState(null)
  const [warningOpen, setWarningOpen] = useState(false)
  const [summaryOpen, setSummaryOpen] = useState(false)
  const confirmingParticipant = participants.find(
    (participant) => participant.id === confirmingId,
  )
  const revealingParticipant = participants.find(
    (participant) => participant.id === revealingId,
  )
  const recipient = revealingParticipant
    ? participants.find(
        (participant) => participant.id === assignments[revealingParticipant.id],
      )
    : null
  const everyoneHasSeen = revealed.length === participants.length

  function closeReveal() {
    if (revealingParticipant) {
      onMarkRevealed(revealingParticipant.id)
    }
    setRevealingId(null)
  }

  return (
    <main className="page-transition min-h-dvh bg-ink px-5 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto flex min-h-[calc(100dvh-3rem)] w-full max-w-3xl flex-col sm:min-h-[calc(100dvh-5rem)]">
        <div className="mb-10 flex items-center justify-between">
          <Button onClick={onBack} size="sm" variant="outline">
            ← Participants
          </Button>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-cream">
            No spoilers <span className="text-candy">✦</span>
          </p>
        </div>

        <div className="grid gap-7">
          <SectionHeading
            description="Ton cadeau t’attend. Regarde seul·e, puis passe le téléphone."
            title={<>À toi<br />de jouer</>}
          />

          <p aria-live="polite" className="font-semibold text-muted">
            {revealed.length} / {participants.length} cadeaux révélés
          </p>

          <ul className="grid gap-4">
            {participants.map((participant) => (
              <li key={participant.id}>
                <RevealParticipantCard
                  name={participant.name}
                  onReveal={() => setConfirmingId(participant.id)}
                  revealed={revealed.includes(participant.id)}
                />
              </li>
            ))}
          </ul>

          {everyoneHasSeen && (
            <Card className="px-5 py-4 text-center font-semibold" tone="dark">
              Tout le monde a découvert son cadeau. La magie peut continuer&nbsp;!
            </Card>
          )}
        </div>

        <div className="mt-auto grid gap-4 pt-12">
          <Button onClick={() => setWarningOpen(true)} variant="outline">
            <span aria-hidden="true">🔒</span> Récapitulatif complet
          </Button>
          {everyoneHasSeen && (
            <Button onClick={onRestart} variant="dark">
              Refaire le tirage
            </Button>
          )}
        </div>
      </div>

      {revealingParticipant && recipient && (
        <GiftRevealCard
          giver={revealingParticipant.name}
          onClose={closeReveal}
          recipient={recipient.name}
        />
      )}

      <SpoilerConfirmDialog
        cancelLabel="Non, ce n’est pas moi"
        confirmLabel="Oui, c’est moi"
        onCancel={() => setConfirmingId(null)}
        onConfirm={() => {
          setRevealingId(confirmingId)
          setConfirmingId(null)
        }}
        open={Boolean(confirmingParticipant)}
        title={`Êtes-vous bien ${confirmingParticipant?.name} ?`}
      >
        Confirme ton identité avant de découvrir ton cadeau.
      </SpoilerConfirmDialog>

      <SpoilerConfirmDialog
        onCancel={() => setWarningOpen(false)}
        onConfirm={() => {
          setWarningOpen(false)
          setSummaryOpen(true)
        }}
        open={warningOpen}
      >
        Spoilers en vue&nbsp;: toutes les paires vont s’afficher. À n’utiliser qu’en cas d’oubli.
      </SpoilerConfirmDialog>

      {summaryOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/95 p-5"
          onClick={() => setSummaryOpen(false)}
        >
          <Card
            aria-labelledby="summary-title"
            aria-modal="true"
            className="my-auto grid w-full max-w-xl gap-6 p-6 sm:p-10"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <h2
              className="font-display text-3xl font-black uppercase text-candy sm:text-5xl"
              id="summary-title"
            >
              Le récap des cadeaux
            </h2>
            <ul className="grid gap-3">
              {participants.map((participant) => {
                const recipientName = participants.find(
                  (entry) => entry.id === assignments[participant.id],
                )?.name

                return (
                  <li
                    className="border-b border-muted/50 py-3 font-semibold"
                    key={participant.id}
                  >
                    {participant.name} <span aria-hidden="true">→</span> {recipientName}
                  </li>
                )
              })}
            </ul>
            <Button onClick={() => setSummaryOpen(false)}>Fermer le récapitulatif</Button>
          </Card>
        </div>
      )}
    </main>
  )
}
