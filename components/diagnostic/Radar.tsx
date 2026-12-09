interface Point { label: string; value: number; }

/** Animated radar of the eight layer scores (1 to 5). Pure SVG. */
export function Radar({ points }: { points: Point[] }) {
  const cx = 200, cy = 178, max = 118, n = points.length;
  const pos = (i: number, r: number) => { const a = (-90 + (360 / n) * i) * (Math.PI / 180); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const shape = points.map((p, i) => pos(i, (p.value / 5) * max).join(",")).join(" ");
  const summary = points.map((p) => `${p.label} ${p.value} of 5`).join(", ");
  return <svg viewBox="0 0 400 360" role="img" aria-label={`Radar chart of your eight layer scores: ${summary}`} className="mx-auto w-full max-w-md">
    <defs><linearGradient id="radar-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#005A9C" stopOpacity=".55" /><stop offset="1" stopColor="#B88A44" stopOpacity=".55" /></linearGradient></defs>
    {[1, 2, 3, 4, 5].map((level) => <polygon key={level} points={points.map((_, i) => pos(i, (level / 5) * max).join(",")).join(" ")} fill="none" stroke="#1a1a1a" strokeOpacity={level === 5 ? 0.22 : 0.09} />)}
    {points.map((_, i) => { const [x, y] = pos(i, max); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#1a1a1a" strokeOpacity=".09" />; })}
    <g className="radar-shape"><polygon points={shape} fill="url(#radar-fill)" stroke="#005A9C" strokeWidth="2" strokeLinejoin="round" />
      {points.map((p, i) => { const [x, y] = pos(i, (p.value / 5) * max); return <circle key={p.label} cx={x} cy={y} r="4.5" fill={p.value <= 3 ? "#B88A44" : "#005A9C"} stroke="#fff" strokeWidth="1.5" />; })}</g>
    {points.map((p, i) => { const [x, y] = pos(i, max + 26); const anchor = Math.abs(x - cx) < 6 ? "middle" : x > cx ? "start" : "end"; return <text key={p.label} x={x} y={y + 4} textAnchor={anchor} fontSize="12" fontWeight="600" fill="#1a1a1a" fillOpacity=".8">{p.label}</text>; })}
  </svg>;
}
