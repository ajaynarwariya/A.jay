// The "A" brand mark — a rounded tile with a white→blue gradient "A".
// Matches app/icon.svg (the favicon). Reused in the nav and footer.
export function BrandMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Ajay logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="brand-a" x1="26" y1="22" x2="74" y2="78" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="24" fill="#0F1117" />
      <path
        d="M28 76 L50 24 L72 76"
        stroke="url(#brand-a)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M37.5 60 H62.5" stroke="url(#brand-a)" strokeWidth="9" strokeLinecap="round" fill="none" />
    </svg>
  );
}
