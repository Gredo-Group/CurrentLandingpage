/** Official-style Google Play triangle mark — inherits `currentColor`. */
export function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M3.6 2.2c-.3.2-.5.6-.5 1.1v17.4c0 .5.2.9.5 1.1l.1.1 9.7-9.7v-.4L3.7 2.1l-.1.1Z" />
      <path d="m14.2 12.8-2.3 2.3 3.1 1.8 3.7-2.1c.7-.4.7-1.1 0-1.5l-3.7-2.1-3.1 1.8 2.3 2.3v-.5Z" />
      <path d="m11.9 8.9 2.3 2.3 3.1-1.8-9.6-5.5 4.2 5Z" />
      <path d="m11.9 15.1-4.2 5 9.6-5.5-3.1-1.8-2.3 2.3Z" />
    </svg>
  );
}
