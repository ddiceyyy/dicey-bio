export const Logo = ({ size = 28, className = "" }) => (
  <svg
    data-testid="brand-logo-mark"
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    className={className}
    aria-label="Dicey"
  >
    <rect x="2.5" y="2.5" width="27" height="27" rx="8" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="10" cy="10" r="2.3" fill="currentColor" />
    <circle cx="16" cy="16" r="2.3" fill="currentColor" />
    <circle cx="22" cy="22" r="2.3" fill="currentColor" />
  </svg>
);
