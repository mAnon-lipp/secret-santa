export function Snowflake({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 48 48"
    >
      <path
        d="M24 4v40M6.68 14l34.64 20M6.68 34l34.64-20M18 7.6l6 6 6-6M18 40.4l6-6 6 6M7.6 18l6 6-6 6M40.4 18l-6 6 6 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </svg>
  )
}
