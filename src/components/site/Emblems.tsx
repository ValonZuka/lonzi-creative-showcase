// Brand characters: the lynx (Studio — precision, craft) and the eagle (Academy — vision, teaching).
// Same 2.5 line weight, navy stroke, single accent detail.
type P = { className?: string; title?: string };

export function LynxMark({ className, title = "Rrëqebull" }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} role="img" aria-label={title}>
      <path
        d="M14 10l8 13M50 10l-8 13M14 10l2 18M50 10l-2 18"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 28c0-6 7-9 16-9s16 3 16 9v6c0 10-7 18-16 20-9-2-16-10-16-20v-6Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M16 38l-6 4M16 44l-5 6M48 38l6 4M48 44l5 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M23 33l5 2M41 33l-5 2" stroke="var(--accent-brand)" strokeWidth="3" strokeLinecap="round" />
      <path d="M29 43h6l-3 3-3-3Z" fill="currentColor" />
      <path d="M32 46v3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function EagleMark({ className, title = "Shqiponjë" }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} role="img" aria-label={title}>
      <path
        d="M32 24C24 14 13 12 4 16c6 3 9 7 11 13-4 1-7 4-8 8 6-2 12-1 17 2"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 24c8-10 19-12 28-8-6 3-9 7-11 13 4 1 7 4 8 8-6-2-12-1-17 2"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 39c2 7 4 12 8 17 4-5 6-10 8-17-2-6-4-11-8-15-4 4-6 9-8 15Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M32 24c-1-5 1-9 5-10l3 3-4 1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="35.5" cy="17.5" r="1.5" fill="var(--accent-brand)" />
      <path d="M28 56l-3 4M32 57v4M36 56l3 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function LabsMark({ className }: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path d="M24 8h16M27 8v18L12 52c-2 4 0 6 4 6h32c4 0 6-2 4-6L37 26V8" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M18 42h28" stroke="var(--accent-brand)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
