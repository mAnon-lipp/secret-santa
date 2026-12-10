export function NoSpoilersRibbon({ className = '' }) {
  return (
    <div className={`candy-stripes border-y-4 border-cream p-1 ${className}`}>
      <p className="bg-candy px-4 py-2 text-center font-display text-sm font-black uppercase tracking-widest text-ink sm:text-lg">
        No spoilers <span aria-hidden="true">✦</span> Ho ho ho{' '}
        <span aria-hidden="true">✦</span> No spoilers
      </p>
    </div>
  )
}
