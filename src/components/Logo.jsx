export function Logo({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="currentColor" />
      <path
        d="M24 46V18h10a9 9 0 0 1 0 18h-10"
        fill="none"
        stroke="var(--bg)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  )
}
