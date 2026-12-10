export function SectionHeading({
  description,
  eyebrow,
  title,
  className = '',
}) {
  return (
    <header className={`space-y-4 ${className}`}>
      {eyebrow && (
        <p className="font-display text-sm font-bold uppercase tracking-widest text-cream sm:text-base">
          {eyebrow}
        </p>
      )}
      <h1 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tight text-candy sm:text-7xl">
        {title}
      </h1>
      {description && (
        <p className="max-w-prose text-lg leading-relaxed text-cream sm:text-xl">
          {description}
        </p>
      )}
    </header>
  )
}
