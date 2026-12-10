import { useId } from 'react'

export function TextInput({
  className = '',
  error,
  id,
  label,
  onChange,
  placeholder,
  value,
  ...props
}) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = error ? `${inputId}-error` : undefined

  return (
    <div className={`grid gap-2 ${className}`}>
      <label
        className="font-display text-sm font-bold uppercase tracking-widest text-cream sm:text-base"
        htmlFor={inputId}
      >
        {label}
      </label>
      <input
        aria-describedby={errorId}
        aria-invalid={Boolean(error)}
        className="min-h-16 w-full border-2 border-candy bg-cream px-5 py-3 text-lg font-semibold text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        id={inputId}
        onChange={onChange}
        placeholder={placeholder}
        value={value}
        {...props}
      />
      {error && (
        <p className="font-semibold text-candy" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
