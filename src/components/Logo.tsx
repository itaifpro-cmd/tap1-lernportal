import { useId } from 'react';

/** Logo: stilisierte "1" mit Haken – Teil 1 abhaken. */
export function Logo({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8166f0" />
          <stop offset="1" stopColor="#5537d0" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${id}-g)`} />
      {/* um 3 Einheiten nach links, damit „1“ und Haken optisch mittig sitzen */}
      <g transform="translate(-3 0)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 14.5 20 11v18" strokeWidth="3.2" />
        <path d="M24.5 23.5 27 26l4.5-5" strokeOpacity=".85" strokeWidth="2.6" />
      </g>
    </svg>
  );
}
