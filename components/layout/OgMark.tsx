import { LOGO, LOGO_COLORS } from "@/components/layout/logo-paths";

/** The contour-S mark for generated share images (Satori-compatible SVG). */
export function OgMark({ height = 96 }: { height?: number }) {
  const width = (height * 36) / 60;
  return <svg width={width} height={height} viewBox="14 2 36 60" fill="none" strokeWidth={LOGO.strokeWidth}>
    {LOGO.contours.map((d, i) => <path key={i} d={d} stroke={LOGO_COLORS.dark.contours[i]} />)}
  </svg>;
}
