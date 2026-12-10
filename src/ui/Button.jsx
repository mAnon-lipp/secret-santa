import { cva } from 'class-variance-authority'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-3 rounded-full font-display font-bold uppercase tracking-wide transition-[transform,box-shadow,background-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-snow disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'border-2 border-ink bg-candy text-ink shadow-print hover:translate-x-1 hover:translate-y-1 hover:shadow-none',
        dark:
          'border-2 border-cream bg-ink text-cream shadow-candy hover:translate-x-1 hover:translate-y-1 hover:shadow-none',
        paper:
          'border-2 border-ink bg-cream text-ink shadow-print hover:translate-x-1 hover:translate-y-1 hover:shadow-none',
        outline:
          'border-2 border-cream bg-transparent text-cream hover:bg-cream hover:text-ink',
        icon: 'border-0 bg-transparent text-ink hover:bg-candy',
      },
      size: {
        sm: 'min-h-10 px-4 py-2 text-sm',
        md: 'min-h-12 px-6 py-3',
        lg: 'min-h-16 px-8 py-4 text-lg sm:text-xl',
      },
    },
    defaultVariants: {
      size: 'md',
      variant: 'primary',
    },
  },
)

export function Button({
  children,
  className,
  disabled,
  size,
  type = 'button',
  variant,
  ...props
}) {
  return (
    <button
      className={buttonVariants({ className, size, variant })}
      disabled={disabled || undefined}
      type={type}
      {...props}
    >
      {children}
    </button>
  )
}
