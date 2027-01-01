interface BrandMarkProps {
  className?: string;
}

/**
 * Vibrant 3-pillar geometric monogram representing Brand Pillars Studios.
 * Coral, cobalt blue, and marigold amber pillars express energy and craft.
 */
export function BrandMark({ className = 'w-5 h-5' }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="2" y="3" width="4.5" height="18" fill="#C62E18" />
      <rect x="9.75" y="7" width="4.5" height="14" fill="#2457F5" />
      <rect x="17.5" y="3" width="4.5" height="18" fill="#F59E0B" />
    </svg>
  );
}
