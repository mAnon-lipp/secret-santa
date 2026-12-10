import { useState } from 'react'
import { ParticipantForm } from '../components/participants/ParticipantForm.jsx'
import { ParticipantList } from '../components/participants/ParticipantList.jsx'
import { Button } from '../ui/Button.jsx'
import { Card } from '../ui/Card.jsx'
import { SectionHeading } from '../ui/SectionHeading.jsx'

export function ParticipantsPage({
  hasExistingDraw,
  onAdd,
  onBack,
  onRemove,
  onStart,
  participants,
}) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const canStart = participants.length >= 3

  function handleSubmit(event) {
    event.preventDefault()
    const message = onAdd(name)

    if (message) {
      setError(message)
      return
    }

    setName('')
    setError('')
  }

  return (
    <main className="page-transition flex min-h-dvh flex-col bg-ink px-5 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col">
        <div className="mb-10 flex items-center justify-between">
          <Button onClick={onBack} size="sm" variant="outline">
            ← Accueil
          </Button>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-cream">
            Secret Santa <span className="text-candy">✦</span>
          </p>
        </div>

        <div className="grid gap-8">
          <SectionHeading
            description="Ajoute chaque personne une seule fois. Le tirage démarre à partir de trois invité·es."
            title={<>C’est qui<br />dans la bande&nbsp;?</>}
          />

          <ParticipantForm
            error={error}
            onChange={(event) => {
              setName(event.target.value)
              if (error) {
                setError('')
              }
            }}
            onSubmit={handleSubmit}
            submitLabel="Ajouter"
            value={name}
          />

          <p aria-live="polite" className="font-semibold text-cream">
            {participants.length} participant{participants.length === 1 ? '' : '·es'}
            {!canStart && (
              <span className="text-muted"> · encore {3 - participants.length} minimum</span>
            )}
          </p>

          <ParticipantList onRemove={onRemove} participants={participants} />

          {hasExistingDraw && (
            <Card className="px-4 py-3 text-sm font-semibold" tone="dark">
              Le tirage est déjà prêt. Ajouter ou retirer quelqu’un lancera une nouvelle partie.
            </Card>
          )}
        </div>

        <div className="mt-auto pt-12">
          <Button
            className="w-full"
            disabled={!canStart}
            onClick={onStart}
            size="lg"
          >
            {hasExistingDraw ? 'Reprendre le tirage' : 'Lancer le tirage'}{' '}
            <span aria-hidden="true">✦</span>
          </Button>
          {!canStart && (
            <p className="mt-3 text-center text-sm text-muted">
              Il faut au moins 3 participant·es pour jouer.
            </p>
          )}
        </div>
      </div>
    </main>
  )
}
