export function Lantern({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 70" className={className} aria-hidden="true">
      <line x1="20" y1="0" x2="20" y2="10" stroke="var(--gold)" strokeWidth="1.5" />
      <rect x="13" y="9" width="14" height="4" rx="1" fill="var(--gold)" />
      <ellipse cx="20" cy="34" rx="16" ry="21" fill="var(--blush)" opacity="0.9" />
      <path d="M12 16 Q8 34 12 52 M28 16 Q32 34 28 52 M20 13 V55" stroke="var(--gold)" strokeWidth="0.8" fill="none" opacity="0.6" />
      <rect x="13" y="54" width="14" height="4" rx="1" fill="var(--gold)" />
      <line x1="20" y1="58" x2="20" y2="68" stroke="var(--gold)" strokeWidth="1.5" />
    </svg>
  );
}
