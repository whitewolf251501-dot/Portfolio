export function BrandMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="22" stroke="url(#mw-gold)" strokeWidth="1.2" strokeOpacity="0.45" />
      <path
        d="M32 6 L37 27 L58 32 L37 37 L32 58 L27 37 L6 32 L27 27 Z"
        fill="url(#mw-gold)"
      />
      <path
        d="M32 16 L35 29 L48 32 L35 35 L32 48 L29 35 L16 32 L29 29 Z"
        fill="#0b1120"
        fillOpacity="0.35"
      />
      <path d="M18 18 L46 46 M46 18 L18 46" stroke="#f5d38c" strokeWidth="1" strokeOpacity="0.4" />
      <circle cx="32" cy="32" r="3" fill="#fff7dc" />
      <defs>
        <linearGradient id="mw-gold" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde7ad" />
          <stop offset="50%" stopColor="#f0c674" />
          <stop offset="100%" stopColor="#b88130" />
        </linearGradient>
      </defs>
    </svg>
  );
}
