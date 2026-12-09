import type { Metadata } from "next";
import Link from "next/link";
import { ScrollText } from "@/components/motion/ScrollText";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { BookCallCta } from "@/components/cta/BookCallCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM, PRACTICE_ROLES } from "@/lib/content/team";
import { ABOUT } from "@/lib/content/about";

export const metadata: Metadata = {
  title: "About Summus: A Full-Spectrum Brand Practice",
  description: "Why we built Summus, what we believe, and who we work with. Senior-led brand work across strategy, identity, offers, and experience.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <>
    
    <PageHero crumbs={[{ label: "About" }]} eyebrow="The practice" title="A Full-Spectrum Brand Practice" intro="We built Summus because brands don&apos;t fail one layer at a time. They fail when the layers stop talking to each other." />

    <section className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div aria-hidden="true" className="aurora" /><div aria-hidden="true" className="grid-lines" /><div aria-hidden="true" className="grain" />
      <Container className="relative max-w-5xl">
        <p className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-soft"><span aria-hidden="true" className="h-px w-8 bg-gold-soft" />Why Summus exists</p>
        <ScrollText className="font-serif text-3xl leading-[1.25] sm:text-5xl" text="Brands rarely fail from one poor decision. They weaken through small contradictions: strategy that is not usable, expression that is not distinctive, structure that customers cannot navigate, or experience that does not match the promise." />
      </Container>
    </section>
    <section className="py-16 sm:py-20">
      <Container className="max-w-4xl"><Reveal className="space-y-5 text-lg leading-8 text-charcoal/75">
        <p>Summus connects those moments. We built a practice where senior strategists, designers, architects, and stewardship leads work under one framework.</p>
        <p>The work is structured enough to create confidence and flexible enough to meet the real scale of the problem.</p>
      </Reveal></Container>
    </section>

    <section className="border-t border-charcoal/10 bg-[#f7f7f5] py-16 sm:py-20">
      <Container>
        <SectionHeading title="What we believe" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {ABOUT.beliefs.map((belief) => <Card key={belief.title}>
            <h3 className="font-serif text-2xl">{belief.title}</h3>
            <p className="mt-3 leading-7 text-charcoal/75">{belief.body}</p>
          </Card>)}
        </div>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 py-16 sm:py-20">
      <Container className="max-w-4xl">
        <SectionHeading title="Who we work with" />
        <p className="mt-6 text-lg leading-8 text-charcoal/75">{ABOUT.whoWeWorkWith}</p>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 bg-[#f7f7f5] py-16 sm:py-20">
      <Container>
        <SectionHeading title="How we are different" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ABOUT.different.map((statement) => <Card key={statement.title}>
            <h3 className="font-serif text-2xl">{statement.title}</h3>
            <p className="mt-3 leading-7 text-charcoal/75">{statement.body}</p>
          </Card>)}
        </div>
        <Link href="/approach" className="mt-8 inline-block font-bold text-blue underline underline-offset-4">Read how we work</Link>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 py-16 sm:py-20">
      <Container>
        <SectionHeading title={TEAM.length ? "The team" : "Who you'll work with"} />
        <p className="mt-4 max-w-3xl text-lg leading-8 text-charcoal/75">Every engagement is led by a senior practitioner. There are no junior handoffs between the person who diagnoses the problem and the person who solves it.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{TEAM.length ? TEAM.map((person) => <Card key={person.name}><h3 className="font-serif text-2xl">{person.name}</h3><p className="mt-1 text-sm font-bold text-blue">{person.role}</p><p className="mt-3 text-sm leading-6 text-charcoal/75">{person.bio}</p></Card>) : PRACTICE_ROLES.map((item) => <Card key={item.role}><p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-ink">{item.layers}</p><h3 className="mt-4 font-serif text-2xl">{item.role}</h3><p className="mt-3 text-sm leading-6 text-charcoal/75">{item.body}</p></Card>)}</div>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 py-16">
      <Container>
        <SectionHeading title="The practice" />
        <p className="mt-5 max-w-3xl text-lg leading-8 text-charcoal/70">Summus takes on consequential brand problems: unclear strategy, fragmented portfolios, inconsistent experience, growth friction, or a needed change of direction. We decline logo-only projects, work without authority, and engagements that are disconnected from real decisions.</p>
      </Container>
    </section>
    <BookCallCta />
  </>;
}
