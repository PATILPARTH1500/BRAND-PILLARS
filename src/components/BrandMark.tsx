interface BrandMarkProps {
  className?: string;
}

/**
 * Architectural 3-pillar geometric monogram representing BRAND PILLARS.
 * Central pillar carries the strategic Electric Blue accent.
 */
export function BrandMark({ className = 'w-5 h-5' }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="2" y="3" width="4.5" height="18" fill="currentColor" />
      <rect x="9.75" y="7" width="4.5" height="14" fill="#2563EB" />
      <rect x="17.5" y="3" width="4.5" height="18" fill="currentColor" />
    </svg>
  );
}
