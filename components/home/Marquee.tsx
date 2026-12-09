interface Props { items: string[]; }

/** Slow, decorative ticker of the eight layers. Duplicated track makes the loop seamless. */
export function Marquee({ items }: Props) {
  const track = (hidden: boolean) => <div className="marquee__track" aria-hidden={hidden || undefined}>
    {items.map((item, index) => <span key={item} className="flex items-center gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.28em] text-white/55">
      <span><span className="text-gold-soft">{String(index + 1).padStart(2, "0")}</span>&nbsp;&nbsp;{item}</span>
      <span aria-hidden="true" className="text-gold-soft/70">✦</span>
    </span>)}
  </div>;
  return <div className="marquee" aria-hidden="true">{track(false)}{track(true)}</div>;
}
