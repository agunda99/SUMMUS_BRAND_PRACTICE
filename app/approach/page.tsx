import type { Metadata } from "next";
import Link from "next/link";
import { BookCallCta } from "@/components/cta/BookCallCta";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { InlineLinks } from "@/components/ui/InlineLinks";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROACH_COPY, ENGAGEMENT_STAGES, PRINCIPLES, WE_NEED_FROM_YOU, WE_WONT } from "@/lib/content/approach";

export const metadata: Metadata = {
  title: "How We Work: Structured, Senior-Led, Accountable",
  description: "Our principles, how an engagement runs, and what we need from you. Senior practitioners from first question to final handoff.",
  alternates: { canonical: "/approach" },
};

export default function ApproachPage() {
  return <>
    
    <PageHero crumbs={[{ label: "Approach" }]} eyebrow="Our approach" title="How We Work" intro={APPROACH_COPY.intro} />

    <section className="border-t border-charcoal/10 py-16 sm:py-20">
      <Container>
        <SectionHeading title="Principles" />
        <ol className="mt-10 space-y-6 lg:space-y-0">
          {PRINCIPLES.map((principle, index) => <li key={principle.title} style={{ "--i": index } as React.CSSProperties} className="lg:sticky lg:top-[calc(6.5rem+var(--i)*1.2rem)] lg:pb-10">
            <div className={`relative overflow-hidden rounded-md border border-white/12 p-7 text-white shadow-[0_24px_60px_rgba(7,13,26,.3)] sm:p-10 lg:grid lg:min-h-[250px] lg:grid-cols-[150px_1fr] lg:gap-8 ${index % 2 ? "bg-[#0e1830]" : "bg-ink"}`}>
              <p aria-hidden="true" className="outline-text font-serif text-7xl leading-none">0{index + 1}</p>
              <div><h3 className="mt-5 font-serif text-3xl sm:text-4xl lg:mt-0">{principle.title}</h3><p className="mt-4 max-w-2xl text-lg leading-8 text-white/80 [&_a]:font-semibold [&_a]:text-gold-soft [&_a]:underline [&_a]:underline-offset-4"><InlineLinks text={principle.body} /></p></div>
            </div>
          </li>)}
        </ol>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 bg-[#f7f7f5] py-16 sm:py-20">
      <Container>
        <SectionHeading title="How an engagement runs" />
        <ol className="relative mt-12 max-w-3xl space-y-12 pl-14">
          <div aria-hidden="true" className="vline" style={{ left: 15 }}><div className="vline__fill" /></div>
          {ENGAGEMENT_STAGES.map((item, index) => <li key={item.stage} className="relative">
            <span aria-hidden="true" className="step-dot absolute -left-14 top-0 flex size-8 items-center justify-center rounded-full border border-gold font-mono text-xs text-gold-ink">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="font-serif text-3xl">{item.stage}</h3>
            <p className="mt-3 text-lg leading-8 text-charcoal/75">{item.description}</p>
          </li>)}
        </ol>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-sm border border-charcoal/10 bg-white p-7 sm:p-9">
            <SectionHeading title="What we need from you" />
            <ul className="mt-6 space-y-4">{WE_NEED_FROM_YOU.map((item) => <li key={item} className="flex gap-3 leading-7 text-charcoal/75"><span aria-hidden="true" className="font-bold text-blue">✓</span>{item}</li>)}</ul>
          </div>
          <div className="rounded-sm border border-charcoal/10 bg-[#f7f7f5] p-7 sm:p-9">
            <SectionHeading title="What we won't do" />
            <ul className="mt-6 space-y-4">{WE_WONT.map((item) => <li key={item} className="flex gap-3 leading-7 text-charcoal/75"><span aria-hidden="true" className="font-bold text-gold-ink">×</span>{item}</li>)}</ul>
          </div>
        </div>
        <Link href="/tie-break-rules" className="mt-8 inline-block font-bold text-blue underline underline-offset-4">Read the Tie-Break Rules</Link>
      </Container>
    </section>
    <BookCallCta title="See how engagements are structured" body="Choose the model that fits the change ahead." />
  </>;
}
