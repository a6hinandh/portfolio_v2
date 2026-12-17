/**
 * The site's one arrow. Drawn rather than typed, so it sits on the text's
 * centre line at the same weight as the letters, whatever the font: the
 * unicode arrows (→ ↗ ↓) render small and low in a mono face.
 *
 * `dir` points it. Callers add their own hover motion (translate-x-1 and the
 * like); the CSS `translate` property is applied before the rotation, so a
 * nudge goes the way the caller writes it whatever the arrow points at.
 */
const ROTATE = { right: 0, down: 90, left: 180, up: -90, out: -45 } as const;

export type ArrowDir = keyof typeof ROTATE;

export function Arrow({ dir = "right", className = "" }: { dir?: ArrowDir; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`arrow inline-block h-[1.05em] w-[1.05em] shrink-0 align-[-0.17em] ${className}`}
      style={{ rotate: `${ROTATE[dir]}deg` }}
    >
      <path d="M2.5 8h10.5M8.5 3.5 13 8l-4.5 4.5" />
    </svg>
  );
}
