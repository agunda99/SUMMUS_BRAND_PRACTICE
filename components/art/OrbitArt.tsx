/** Decorative system diagram: eight nodes (the layers) orbiting a shared core. Pure SVG + CSS, no JavaScript. */
const NODES = [
  { ring: "a", r: 62, a: 20 }, { ring: "a", r: 62, a: 200 },
  { ring: "b", r: 112, a: 80 }, { ring: "b", r: 112, a: 170 }, { ring: "b", r: 112, a: 290 },
  { ring: "c", r: 162, a: 40 }, { ring: "c", r: 162, a: 150 }, { ring: "c", r: 162, a: 250 },
] as const;

export function OrbitArt({ className = "" }: { className?: string }) {
  const point = (r: number, a: number) => [200 + r * Math.cos((a * Math.PI) / 180), 200 + r * Math.sin((a * Math.PI) / 180)];
  return <svg viewBox="0 0 400 400" aria-hidden="true" className={className} fill="none">
    <defs>
      <radialGradient id="orbit-core" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#E6BD7B" stopOpacity=".95" /><stop offset="1" stopColor="#E6BD7B" stopOpacity="0" /></radialGradient>
      <linearGradient id="orbit-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4da8ff" stopOpacity=".55" /><stop offset="1" stopColor="#E6BD7B" stopOpacity=".35" /></linearGradient>
    </defs>
    <circle cx="200" cy="200" r="46" fill="url(#orbit-core)" />
    <circle cx="200" cy="200" r="8" fill="#E6BD7B" />
    {[62, 112, 162, 190].map((r) => <circle key={r} cx="200" cy="200" r={r} stroke="url(#orbit-ring)" strokeWidth="1" strokeDasharray={r === 190 ? "2 7" : undefined} opacity={r === 190 ? 0.5 : 0.7} />)}
    {(["a", "b", "c"] as const).map((ring) => <g key={ring} className={`orbit orbit--${ring}`}>
      {NODES.filter((node) => node.ring === ring).map((node, i) => { const [x, y] = point(node.r, node.a); return <g key={i}><circle cx={x} cy={y} r="11" fill="#4da8ff" opacity=".18" /><circle cx={x} cy={y} r="4.5" fill={i % 2 ? "#E6BD7B" : "#8ec5ff"} /></g>; })}
    </g>)}
  </svg>;
}
