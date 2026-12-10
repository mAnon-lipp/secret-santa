import { cva } from 'class-variance-authority'

const cardVariants = cva('relative', {
  variants: {
    tone: {
      paper: 'border-2 border-ink bg-cream text-ink shadow-print',
      candy: 'border-2 border-ink bg-candy text-ink shadow-print',
      dark: 'border-2 border-cream bg-ink text-cream shadow-candy',
      plain: 'border-2 border-ink bg-transparent text-ink shadow-print',
    },
  },
  defaultVariants: {
    tone: 'paper',
  },
})

export function Card({
  as: Element = 'section',
  children,
  className,
  tone,
  ...props
}) {
  return (
    <Element
      className={cardVariants({ className, tone })}
      {...props}
    >
      {children}
    </Element>
  )
}
