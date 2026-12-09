import type { Metadata } from "next";
import Link from "next/link";
import { BookCallCta } from "@/components/cta/BookCallCta";
import { Quiz } from "@/components/diagnostic/Quiz";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { InlineLinks } from "@/components/ui/InlineLinks";
import { Reveal } from "@/components/motion/Reveal";
import { DIAGNOSTIC_INTRO, SCORE_LIMITS } from "@/lib/content/diagnostic-copy";

export const metadata: Metadata = {
  title: "Free 2-Minute Brand Check",
  description: "Rate eight statements and see which layers of your brand to look at first. Free, private, and about two minutes.",
  alternates: { canonical: "/diagnostic" },
};

export default function DiagnosticPage() {
  return <>
    <PageHero crumbs={[{ label: "Diagnostic" }]} eyebrow="2-minute diagnostic" title={DIAGNOSTIC_INTRO.title} intro={DIAGNOSTIC_INTRO.body} aside={null}>
      <ol className="grid gap-3 md:grid-cols-3">
        {DIAGNOSTIC_INTRO.steps.map((step, index) => <li key={step} className="flex gap-3 rounded-md border border-white/12 bg-white/[.05] p-4 leading-6 text-white/80 backdrop-blur-md"><span className="font-mono text-sm text-gold-soft">0{index + 1}</span>{step}</li>)}
      </ol>
      <p className="mt-5 text-white/75 [&_a]:font-semibold [&_a]:text-gold-soft [&_a]:underline [&_a]:underline-offset-4"><InlineLinks text={DIAGNOSTIC_INTRO.basicsLink} /></p>
    </PageHero>

    <section className="bg-[#f7f7f5] py-16 sm:py-20">
      <Container className="max-w-4xl"><div className="rounded-md border border-charcoal/10 bg-white p-5 shadow-[0_24px_70px_rgba(7,13,26,.08)] sm:p-9"><Quiz /></div></Container>
    </section>

    <section className="border-t border-charcoal/10 py-16 sm:py-20">
      <Container className="max-w-4xl"><Reveal>
        <h2 className="font-serif text-4xl">{SCORE_LIMITS.title}</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-charcoal/75">{SCORE_LIMITS.body}</p>
        <Link href="/brand-basics" className="mt-5 inline-block font-semibold text-blue underline underline-offset-4">Learn the terms in Brand Basics</Link>
      </Reveal></Container>
    </section>
    <BookCallCta />
  </>;
}
