import type { LayerSlug } from "@/types";

const BLUE = "#005A9C";
const GOLD = "#B88A44";
const TINT = "#DCE9F2";
const SAND = "#F1E6D3";

interface Props { slug: LayerSlug; className?: string; label?: string; }

/** Original abstract illustrations, one per layer, drawn as inline SVG (no image files to host). */
export function LayerArt({ slug, className = "", label }: Props) {
  return <svg viewBox="0 0 400 300" role="img" aria-label={label ?? `Abstract illustration for the ${slug} layer`} className={`art-float ${className}`} xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" rx="6" fill="#ffffff" fillOpacity="0.94" />
    {art[slug]}
  </svg>;
}

const art: Record<LayerSlug, React.ReactNode> = {
  // a north star at the centre of widening rings
  strategy: <g>{[120, 90, 60, 30].map((r, i) => <circle key={r} cx="200" cy="150" r={r} fill={i % 2 ? "#fff" : TINT} stroke={BLUE} strokeOpacity=".35" />)}<circle cx="200" cy="150" r="9" fill={GOLD} /><path d="M200 20v50M200 230v50M70 150h50M280 150h50" stroke={BLUE} strokeWidth="2" strokeLinecap="round" /></g>,
  // overlapping colour discs
  expression: <g><circle cx="160" cy="130" r="80" fill={BLUE} fillOpacity=".75" /><circle cx="235" cy="150" r="80" fill={GOLD} fillOpacity=".7" /><circle cx="195" cy="205" r="70" fill={TINT} fillOpacity=".95" stroke={BLUE} strokeOpacity=".3" /></g>,
  // blocks fitting into a grid
  structure: <g>{[[60,50,130,90],[200,50,140,50],[200,110,60,90],[270,110,70,90],[60,150,130,50],[60,210,280,40]].map(([x,y,w,h],i) => <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill={i % 3 === 0 ? BLUE : i % 3 === 1 ? TINT : SAND} stroke={BLUE} strokeOpacity=".3" />)}</g>,
  // a journey of connected touchpoints
  encounter: <g><path d="M50 220 C 110 80, 170 260, 230 130 S 330 70, 350 90" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9" />{[[50,220],[140,170],[230,130],[300,100],[350,90]].map(([cx,cy],i) => <g key={i}><circle cx={cx} cy={cy} r="20" fill="#fff" stroke={i === 2 ? GOLD : BLUE} strokeWidth="3" /><circle cx={cx} cy={cy} r="7" fill={i === 2 ? GOLD : BLUE} /></g>)}</g>,
  // protected core inside nested rounded squares
  stewardship: <g>{[130, 100, 70].map((s, i) => <rect key={s} x={200 - s} y={150 - s * 0.85} width={s * 2} height={s * 1.7} rx={22 - i * 4} fill={i === 1 ? TINT : "#fff"} stroke={BLUE} strokeOpacity={0.35 + i * 0.2} strokeWidth="2" />)}<circle cx="200" cy="150" r="22" fill={GOLD} /><path d="M190 150l7 7 14-15" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g>,
  // rising bars with a trend line
  evidence: <g>{[50, 90, 70, 130, 170, 210].map((h, i) => <rect key={i} x={60 + i * 50} y={250 - h} width="32" height={h} rx="3" fill={i === 5 ? GOLD : i % 2 ? TINT : BLUE} fillOpacity={i === 5 ? 1 : 0.85} />)}<path d="M76 190 L126 160 L176 175 L226 120 L276 90 L326 50" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><line x1="50" y1="250" x2="350" y2="250" stroke={BLUE} strokeOpacity=".4" /></g>,
  // four quarter-arcs turning like a year
  season: <g>{[0, 1, 2, 3].map((i) => <path key={i} d={["M200 150 L200 40 A110 110 0 0 1 310 150 Z","M200 150 L310 150 A110 110 0 0 1 200 260 Z","M200 150 L200 260 A110 110 0 0 1 90 150 Z","M200 150 L90 150 A110 110 0 0 1 200 40 Z"][i]} fill={[BLUE, GOLD, TINT, SAND][i]} fillOpacity={i < 2 ? 0.85 : 1} stroke="#fff" strokeWidth="3" />)}<circle cx="200" cy="150" r="20" fill="#fff" /></g>,
  // a decision tree: one authority, clear branches
  governance: <g><path d="M200 70 V110 M200 110 H110 V160 M200 110 H290 V160 M110 160 V200 M110 200 H70 V235 M110 200 H150 V235 M290 160 V200 M290 200 H250 V235 M290 200 H330 V235" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><circle cx="200" cy="55" r="24" fill={GOLD} />{[[110,175],[290,175]].map(([cx,cy]) => <circle key={cx} cx={cx} cy={cy} r="18" fill={BLUE} />)}{[70,150,250,330].map((cx) => <circle key={cx} cx={cx} cy="248" r="13" fill="#fff" stroke={BLUE} strokeWidth="3" />)}</g>,
};
