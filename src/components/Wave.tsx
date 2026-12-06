/** Wellen-Übergang. `from` = Farbe oben, `to` = Farbe des nächsten Abschnitts (CSS-Variablen). */
export default function Wave({ from = 'var(--bg)', to = 'var(--sand)', flip = false }: { from?: string; to?: string; flip?: boolean }) {
  return (
    <svg
      className="wave"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ background: from, ['--to' as string]: to, transform: flip ? 'scaleX(-1)' : undefined }}
    >
      <path d="M0 40 C 180 80 360 0 540 32 S 900 76 1080 36 S 1350 10 1440 30 V80 H0 Z" />
    </svg>
  );
}
