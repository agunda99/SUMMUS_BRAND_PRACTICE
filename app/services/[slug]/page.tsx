import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { notFound } from "next/navigation";
import { BookCallCta } from "@/components/cta/BookCallCta";
import { LayerArt } from "@/components/art/LayerArt";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES, TIER_LABEL } from "@/lib/content/services";

interface Props { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  return service ? { title: service.name, description: service.summary, alternates: { canonical: `/services/${slug}` } } : { title: "Engagement not found" };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) notFound();

  return <>
    <PageHero
      crumbs={[{ label: "Services", href: "/services" }, { label: service.name }]}
      eyebrow={<>{TIER_LABEL[service.priceTier]} · {service.duration}</>}
      title={service.name}
      intro={service.summary}
      aside={<div className="hidden rounded-md border border-white/15 bg-white/90 p-3 shadow-[0_0_80px_rgba(77,168,255,.25)] lg:block"><LayerArt slug={service.layersCovered[0]} className="w-full" label={`Illustration for ${service.name}`} /></div>}
    />

    <section className="border-t border-charcoal/10 py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div><SectionHeading title="What this engagement delivers" /><p className="mt-5 text-lg leading-8 text-charcoal/75">Every phase is bounded, led by a senior practitioner, and tied to a decision or deliverable you can use. Here is what you can expect from {service.name}.</p></div>
        <div><p className="text-sm font-bold uppercase tracking-[0.16em] text-gold-ink">Who it&apos;s for</p><p className="mt-4 font-serif text-2xl">{service.idealFor}</p></div>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 bg-[#f7f7f5] py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-sm border border-charcoal/10 bg-white p-7 sm:p-9">
            <SectionHeading title="Right for you if" />
            <ul className="mt-6 space-y-4">{service.rightFor.map((item) => <li key={item} className="flex gap-3 leading-7 text-charcoal/75"><span aria-hidden="true" className="font-bold text-blue">✓</span>{item}</li>)}</ul>
          </div>
          <div className="rounded-sm border border-charcoal/10 bg-white p-7 sm:p-9">
            <SectionHeading title="Probably not right if" />
            <ul className="mt-6 space-y-4">{service.notRightFor.map((item) => <li key={item} className="flex gap-3 leading-7 text-charcoal/75"><span aria-hidden="true" className="font-bold text-gold-ink">×</span>{item}</li>)}</ul>
          </div>
        </div>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 py-16">
      <Container>
        <SectionHeading title="What's included" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">{service.includes.map((item) => <li key={item} className="border-l-2 border-gold pl-4 text-lg">{item}</li>)}</ul>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 bg-[#f7f7f5] py-16">
      <Container>
        <SectionHeading title="What you get" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{service.deliverables.map((item) => <Card key={item}>{item}</Card>)}</div>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 py-16">
      <Container>
        <SectionHeading title="The process" />
        <div aria-hidden="true" className="scroll-line mt-8 hidden h-px bg-gradient-to-r from-gold via-blue to-transparent md:block" /><div className="mt-6 grid gap-4 md:grid-cols-4">{service.process.map((step, index) => <Card key={step.phase}><p className="text-gold-ink">0{index + 1}</p><h3 className="mt-3 font-serif text-2xl">{step.phase}</h3><p className="mt-3 text-sm leading-6 text-charcoal/75">{step.description}</p></Card>)}</div>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 bg-[#f7f7f5] py-16">
      <Container>
        <SectionHeading title="Questions" />
        <div className="mt-8 divide-y divide-charcoal/10 border-y border-charcoal/10">{service.faq.map((item) => <details key={item.q} className="group py-5"><summary className="cursor-pointer list-none font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue">{item.q}<span aria-hidden="true" className="float-right text-gold-ink group-open:hidden">+</span><span aria-hidden="true" className="float-right hidden text-gold-ink group-open:inline">−</span></summary><p className="mt-3 max-w-3xl text-charcoal/75">{item.a}</p></details>)}</div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: service.faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) }) }} />
      </Container>
    </section>
    <BookCallCta title={`Interested in ${service.name}?`} body="Tell us what is changing and where the friction is. We’ll tell you honestly whether this is the right place to start." href={`/contact?service=${service.slug}`} label="Book a call" />
  </>;
}
