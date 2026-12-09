import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";
import { OrbitArt } from "@/components/art/OrbitArt";
import { HeroFx } from "@/components/motion/HeroFx";

interface Props {
  crumbs: Crumb[];
  eyebrow: ReactNode;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
  /** Right-hand visual. Omit for the orbit diagram, pass `null` for none, or pass your own element. */
  aside?: ReactNode | null;
}

/** Shared cinematic hero for every inner page: ink stage, aurora, grid, kinetic headline. */
export function PageHero({ crumbs, eyebrow, title, intro, children, aside }: Props) {
  const words = title.split(" ");
  const highlight = words.length <= 3 ? 1 : 2;
  const after = words.length * 70 + 250;
  const visual = aside === undefined ? <OrbitArt className="mx-auto hidden w-full max-w-sm lg:block" /> : aside;
  return <section className="relative isolate overflow-hidden bg-ink text-white">
    <div aria-hidden="true" className="aurora hero-parallax" /><div aria-hidden="true" className="grid-lines" /><div aria-hidden="true" className="grain" />
    <HeroFx />
    <Container className="relative">
      <Breadcrumbs items={crumbs} />
      <div className={`grid items-center gap-10 pb-16 pt-10 sm:pb-24 sm:pt-14 ${visual ? "lg:grid-cols-[1.25fr_0.75fr]" : ""}`}>
        <div className="hero-content">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-soft"><span aria-hidden="true" className="pulse-dot size-2 shrink-0 rounded-full bg-gold-soft" />{eyebrow}</p>
          <h1 className="mt-5 font-serif text-[2.4rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.5rem]">
            <span className="sr-only">{title}</span>
            <span aria-hidden="true">{words.map((word, index) => <span key={`${word}-${index}`}><span className={`word ${index >= words.length - highlight ? "text-gradient" : ""}`} style={{ "--i": index } as React.CSSProperties}>{word}</span>{" "}</span>)}</span>
          </h1>
          {intro && <div className="rise mt-6 max-w-3xl text-lg leading-8 text-white/75 sm:text-xl" style={{ animationDelay: `${after}ms` }}>{intro}</div>}
          {children && <div className="rise mt-8" style={{ animationDelay: `${after + 150}ms` }}>{children}</div>}
        </div>
        {visual}
      </div>
    </Container>
    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-soft/50 to-transparent" />
  </section>;
}
