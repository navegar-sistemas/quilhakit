export function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth="4" aria-hidden className="shrink-0">
      <path d="M8 2v20M16 2v5M16 13v9" stroke="var(--ui-text)" />
      <path d="M2 8h3M11 8h11M2 16h11M19 16h3" stroke="var(--ui-accent)" />
    </svg>
  )
}
