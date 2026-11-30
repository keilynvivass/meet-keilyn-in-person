export function KoiFish({ className = "", color = "var(--koi)" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 50" className={className} aria-hidden="true">
      <path d="M8 25 C30 6, 70 6, 92 22 L114 10 L106 25 L114 40 L92 28 C70 44, 30 44, 8 25 Z" fill={color} opacity="0.9" />
      <ellipse cx="45" cy="20" rx="10" ry="5" fill="var(--ivory)" opacity="0.7" />
      <circle cx="20" cy="22" r="2" fill="var(--jade)" />
    </svg>
  );
}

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
