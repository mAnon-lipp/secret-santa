import { Button } from '../../ui/Button.jsx'
import { Card } from '../../ui/Card.jsx'

export function SpoilerConfirmDialog({
  cancelLabel = 'Non, je reste sage',
  children,
  confirmLabel = 'Oui, je craque',
  onCancel,
  onConfirm,
  open,
  title = "T’es sûr·e ?",
}) {
  if (!open) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/90 p-5"
      onClick={onCancel}
    >
      <div className="relative w-full max-w-2xl" onClick={(event) => event.stopPropagation()}>
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-x-2 translate-y-2 bg-candy"
        />
        <span
          aria-hidden="true"
          className="absolute -right-2 -top-12 z-20 size-20 rounded-full border-[5px] border-ink bg-santa shadow-print sm:-right-4 sm:-top-14 sm:size-24"
        >
          <span className="absolute left-4 top-3 h-3 w-8 -rotate-45 rounded-full bg-cream sm:left-5 sm:top-4" />
          <span className="absolute -right-1 -top-7 h-5 w-7 rotate-12 rounded-sm bg-snow" />
        </span>
        <Card
          aria-labelledby="spoiler-dialog-title"
          aria-modal="true"
          className="candy-stripes relative w-full p-2 !shadow-none"
          onClick={(event) => event.stopPropagation()}
          role="alertdialog"
          tone="plain"
        >
          <div className="grid gap-5 bg-cream px-5 py-8 text-ink sm:gap-7 sm:px-10 sm:py-10">
            <h2
              className="font-display text-4xl font-black uppercase sm:text-5xl"
              id="spoiler-dialog-title"
            >
              {title}
            </h2>
            <div className="text-lg leading-relaxed sm:text-2xl">{children}</div>
            <div className="grid gap-4">
              <Button onClick={onConfirm}>{confirmLabel}</Button>
              <Button
                className="!rounded-none !shadow-none"
                onClick={onCancel}
                variant="paper"
              >
                {cancelLabel}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
