import { cva } from 'class-variance-authority'
import { Button } from '../../ui/Button.jsx'
import { Card } from '../../ui/Card.jsx'

const revealCardVariants = cva(
  'flex min-h-24 items-center justify-between gap-4 px-5 py-4 sm:px-7',
  {
    variants: {
      revealed: {
        false: '',
        true: 'border-dashed border-muted bg-transparent text-muted shadow-none',
      },
    },
    defaultVariants: {
      revealed: false,
    },
  },
)

const participantNameVariants = cva(
  'min-w-0 break-words font-display text-2xl font-bold uppercase sm:text-3xl',
  {
    variants: {
      revealed: {
        false: '',
        true: 'line-through',
      },
    },
    defaultVariants: {
      revealed: false,
    },
  },
)

export function RevealParticipantCard({
  name,
  onReveal,
  revealed = false,
}) {
  return (
    <Card
      className={revealCardVariants({ revealed })}
      as="article"
      tone={revealed ? 'plain' : 'paper'}
    >
      <p className={participantNameVariants({ revealed })}>{name}</p>
      {revealed ? (
        <span className="shrink-0 font-display font-bold uppercase">
          Vu <span aria-hidden="true">✓</span>
        </span>
      ) : (
        <Button onClick={onReveal} size="sm" variant="dark">
          Révèle
        </Button>
      )}
    </Card>
  )
}
