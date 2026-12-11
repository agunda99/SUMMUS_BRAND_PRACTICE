import { LOGO, LOGO_COLORS } from "@/components/layout/logo-paths";

/** Decorative intro. Hidden by default; the inline script in the layout turns it on for the first visit of a session. */
export function Intro() {
  const colors = LOGO_COLORS.dark.contours;
  return <div className="intro" aria-hidden="true">
    <div className="intro__inner">
      <svg className="intro__mark" viewBox="14 2 36 60" width="64" height="107" fill="none" strokeWidth={LOGO.strokeWidth}>
        {LOGO.contours.map((d, i) => <path key={i} d={d} stroke={colors[i]} pathLength="1" style={{ "--i": i } as React.CSSProperties} />)}
      </svg>
      <p className="intro__word">Summus</p>
      <p className="intro__sub">Brand Practice</p>
    </div>
  </div>;
}
