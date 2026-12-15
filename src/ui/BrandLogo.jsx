export function BrandLogo({ className = '' }) {
  return (
    <img
      alt="Secret Santa — No spoilers"
      className={`block h-auto object-contain ${className}`}
      decoding="async"
      height="1040"
      src={`${import.meta.env.BASE_URL}secret-santa-logo.png`}
      width="1040"
    />
  )
}
