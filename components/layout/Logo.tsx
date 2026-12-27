import { LOGO, LOGO_COLORS } from "@/components/layout/logo-paths";

interface Props {
  /** "light" for white backgrounds, "dark" for ink or blue backgrounds. */
  variant?: "light" | "dark";
  /** Drops the "Brand Practice" line, for small spaces. */
  compact?: boolean;
  /** Larger "Brand Practice" line, for header-sized use where the standard one gets too small to read. */
  bigTag?: boolean;
  className?: string;
}

/** The Summus lockup as inline SVG. Decorative: wrap it in a link or heading that carries the accessible name. */
export function Logo({ variant = "light", compact = false, bigTag = false, className }: Props) {
  const c = LOGO_COLORS[variant];
  return <svg viewBox={`0 0 ${LOGO.width} 64`} aria-hidden="true" focusable="false" className={className}>
    <g transform={`translate(${LOGO.markTx} 0)`} fill="none" strokeWidth={LOGO.strokeWidth}>
      {LOGO.contours.map((d, i) => <path key={i} d={d} stroke={c.contours[i]} />)}
    </g>
    <path d={compact ? LOGO.wordmarkCompact : LOGO.wordmark} fill={c.word} />
    {!compact && <path d={bigTag ? LOGO.descriptorLarge : LOGO.descriptor} fill={c.descriptor} />}
  </svg>;
}
