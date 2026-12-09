import type { ReactNode } from "react";
interface Props { eyebrow?: string; title: ReactNode; intro?: ReactNode; align?: "left"|"center"; }
export function SectionHeading({ eyebrow, title, intro, align="left" }: Props) {
  return <div className={align==="center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
    {eyebrow && <p className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-ink ${align==="center" ? "justify-center" : ""}`}><span aria-hidden="true" className="h-px w-8 bg-gold" />{eyebrow}</p>}
    <h2 className="font-serif text-4xl leading-[1.08] text-charcoal sm:text-5xl">{title}</h2>
    {intro && <div className="mt-5 text-lg leading-8 text-charcoal/75">{intro}</div>}
  </div>;
}
