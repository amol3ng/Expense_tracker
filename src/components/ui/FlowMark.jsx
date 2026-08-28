// The signature element: a single continuous line that dips and rises like a cash-flow
// waveform. Used small as the wordmark glyph, and large (muted) as a decorative watermark
// on the hero and dashboard header — always the same path, just rescaled and re-colored.
export default function FlowMark({ className = "", animate = false, strokeWidth = 3 }) {
  return (
    <svg viewBox="0 0 64 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M2 24C10 24 10 8 18 8C26 8 26 24 34 24C42 24 42 8 50 8C54 8 58 12 62 16"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={animate ? "120" : undefined}
        strokeDashoffset={animate ? "120" : undefined}
        className={animate ? "animate-flow" : ""}
      />
    </svg>
  );
}
