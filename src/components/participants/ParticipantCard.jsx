import { Button } from '../../ui/Button.jsx'
import { Card } from '../../ui/Card.jsx'

export function ParticipantCard({
  name,
  onRemove,
  tone = 'paper',
}) {
  return (
    <Card
      className="flex min-h-20 items-center gap-4 overflow-hidden px-5 py-4"
      tone={tone}
    >
      <span
        aria-hidden="true"
        className="candy-stripes absolute inset-y-0 left-0 w-4"
      />
      <p className="min-w-0 flex-1 break-words pl-3 font-display text-2xl font-bold uppercase sm:text-3xl">
        {name}
      </p>
      {onRemove && (
        <Button
          aria-label={`Retirer ${name}`}
          className="h-14 w-14 min-h-14 min-w-14 shrink-0 rounded-full !p-0 text-5xl leading-none"
          size="md"
          variant="icon"
          onClick={onRemove}
        >
          <span aria-hidden="true">×</span>
        </Button>
      )}
    </Card>
  )
}
