/** Decorative ECG / heartbeat-line motif. Purely visual: hidden from AT. */
export default function HeartbeatLine({ className = '' }) {
  return (
    <svg
      className={`heartbeat ${className}`}
      viewBox="0 0 640 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="heartbeat__trace"
        d="M0 42 H120 l14-18 18 36 14-26 8 8 H300 l14-18 18 36 14-26 8 8 H640"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
