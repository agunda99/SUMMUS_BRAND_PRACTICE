import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { RulesTable } from "@/components/tiebreak/RulesTable";
import { RulesDownloadButton } from "@/components/tiebreak/RulesDownloadButton";
import { TIE_BREAK_RULES, TIEBREAK_PAGE } from "@/lib/content/tiebreak";
import { BookCallCta } from "@/components/cta/BookCallCta";

export const metadata: Metadata = {
  title: "The Tie-Break Rules: Who Decides Brand Topics",
  description: "When a brand topic touches several layers, who decides? Our eight rules settle price, names, crisis response, and more.",
  alternates: { canonical: "/tie-break-rules" },
};

export default function TieBreakPage() {
  return <>
    
    <PageHero crumbs={[{ label: "Tie-Break Rules" }]} eyebrow="Practice IP" title="The Tie-Break Rules" intro={TIEBREAK_PAGE.intro} />
    <section className="border-t border-charcoal/10 py-16 sm:py-20">
      <Container>
        <p className="mb-8 max-w-3xl text-lg leading-8 text-charcoal/75">{TIEBREAK_PAGE.howToRead}</p>
        <RulesTable rules={TIE_BREAK_RULES} />
        <div className="mt-10 space-y-5">
          {TIE_BREAK_RULES.map((rule) => <article key={rule.topic} className="border-t border-charcoal/10 pt-5">
            <h2 className="font-serif text-2xl">{rule.topic}</h2>
            <p className="mt-2 leading-7 text-charcoal/75">{rule.detail}</p>
            <p className="mt-3 text-charcoal/75"><em>For example: {rule.example}</em></p>
          </article>)}
        </div>
        <p className="mt-12 border-l-4 border-gold pl-6 text-lg leading-8 text-charcoal/75">{TIEBREAK_PAGE.closing}</p>
        <div className="mt-4 flex flex-wrap gap-5">
          <Link href="/diagnostic" className="font-bold text-blue underline underline-offset-4">Take the free 2-minute check</Link>
          <Link href="/contact" className="font-bold text-blue underline underline-offset-4">Talk to Summus</Link>
          <a href="#download" className="font-bold text-blue underline underline-offset-4">Jump to the printable PDF</a>
        </div>
      </Container>
    </section>
    <section id="download" className="scroll-mt-24 border-t border-charcoal/10 bg-[#f7f7f5] py-16">
      <Container className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-4xl">Keep the rules handy.</h2>
          <p className="mt-4 text-charcoal/65">Download the rules as a printable PDF. No email gate.</p>
        </div>
        <RulesDownloadButton />
      </Container>
    </section>
    <BookCallCta title="Put the right decision in the right hands." body="We’ll help you see where ownership is unclear, and how to fix it." />
  </>;
}
