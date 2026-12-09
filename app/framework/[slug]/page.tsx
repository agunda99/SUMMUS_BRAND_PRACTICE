import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SectionNav } from "@/components/motion/SectionNav";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LayerArt } from "@/components/art/LayerArt";
import { BookCallCta } from "@/components/cta/BookCallCta";
import { FrameworkGrid } from "@/components/framework/FrameworkGrid";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GLOSSARY } from "@/lib/content/glossary";
import { FRAMEWORK_LAYERS, getLayer } from "@/lib/content/framework";

interface Props { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return FRAMEWORK_LAYERS.map((layer) => ({ slug: layer.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const layer = getLayer(slug);
  if (!layer) return { title: "Layer not found" };
  const title = `${layer.title} Layer: ${layer.subtitle}`;
  const description = `${layer.title}: ${layer.plain}`.slice(0, 160);
  return { title, description, alternates: { canonical: `/framework/${slug}` }, openGraph: { title, description } };
}

export default async function LayerPage({ params }: Props) {
  const { slug } = await params;
  const layer = getLayer(slug);
  if (!layer) notFound();

  const index = FRAMEWORK_LAYERS.findIndex((item) => item.slug === slug);
  const related = [1, 2, 3].map((offset) => FRAMEWORK_LAYERS[(index + offset) % FRAMEWORK_LAYERS.length]);
  const glossaryTerms = GLOSSARY.filter((term) => layer.glossaryTerms.includes(term.slug));
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: layer.faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) };

  return <>
    <PageHero
      crumbs={[{ label: "Framework", href: "/framework" }, { label: layer.title }]}
      eyebrow={<>Layer {String(layer.id).padStart(2, "0")} · {layer.subtitle}</>}
      title={layer.title}
      intro={<><span className="block font-serif text-2xl text-white">{layer.tagline}</span><span className="mt-4 block text-white/80"><strong className="font-semibold text-gold-soft">In plain English:</strong> {layer.plain}</span></>}
      aside={<div className="hidden rounded-md border border-white/15 bg-white/90 p-3 shadow-[0_0_80px_rgba(77,168,255,.25)] lg:block"><LayerArt slug={layer.slug} className="w-full" label={`Illustration for the ${layer.title} layer`} /></div>}
    />
    <SectionNav label="On this page" items={[{ id: "what-it-is", label: "Overview" }, { id: "why-it-matters", label: "Why it matters" }, { id: "when-weak", label: "Warning signs" }, { id: "what-we-do", label: "What we do" }, { id: "mistakes", label: "Mistakes" }, { id: "self-check", label: "Self-check" }, { id: "process", label: "Process" }, { id: "connections", label: "Connections" }, { id: "terms", label: "Key terms" }, { id: "outcomes", label: "Outcomes" }]} />

    <section id="what-it-is" className="scroll-mt-32 border-t border-charcoal/10 py-16 sm:py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <SectionHeading title="What this layer is" />
          <div className="mt-6 space-y-5 text-lg leading-8 text-charcoal/75">{layer.inDepth.whatItIs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
        <LayerArt slug={layer.slug} className="mx-auto w-full max-w-sm" label={`Illustration for the ${layer.title} layer`} />
      </Container>
    </section>

    <section id="why-it-matters" className="scroll-mt-32 border-t border-charcoal/10 bg-[#f7f7f5] py-16 sm:py-20">
      <Container>
        <SectionHeading title="Why it matters" />
        <div className="mt-6 max-w-3xl space-y-5 text-lg leading-8 text-charcoal/75">{layer.inDepth.whyItMatters.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </Container>
    </section>

    <section id="when-weak" className="scroll-mt-32 border-t border-charcoal/10 py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading title="When this layer is weak" />
          <div className="mt-6 space-y-4 text-lg leading-8 text-charcoal/75">{layer.problem.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
        <div>
          <h3 className="font-serif text-2xl">Signals to look for</h3>
          <ul className="mt-5 space-y-4">{layer.signals.map((signal) => <li key={signal} className="flex gap-3 leading-7 text-charcoal/75"><span aria-hidden="true" className="font-bold text-blue">✓</span>{signal}</li>)}</ul>
        </div>
      </Container>
    </section>

    <section id="what-we-do" className="scroll-mt-32 border-y border-charcoal/10 bg-[#f7f7f5] py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading title="What we do" />
          <ul className="mt-6 space-y-3">{layer.whatWeDo.map((item) => <li key={item} className="rounded-sm border border-charcoal/10 bg-white p-4 leading-7 text-charcoal/75">{item}</li>)}</ul>
        </div>
        <div>
          <SectionHeading title="What you receive" />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">{layer.deliverables.map((item) => <li key={item} className="flex items-center rounded-sm border border-charcoal/10 bg-white p-4 font-semibold">{item}</li>)}</ul>
        </div>
      </Container>
    </section>

    <section id="mistakes" className="scroll-mt-32 border-t border-charcoal/10 py-16 sm:py-20">
      <Container>
        <SectionHeading title="Common mistakes" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">{layer.commonMistakes.map((mistake, mistakeIndex) => <Card key={mistake} className="h-full">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-ink">0{mistakeIndex + 1}</p>
          <p className="mt-4 leading-7 text-charcoal/75">{mistake}</p>
        </Card>)}</div>
      </Container>
    </section>

    <section id="self-check" className="scroll-mt-32 border-t border-charcoal/10 bg-[#f7f7f5] py-16 sm:py-20">
      <Container>
        <SectionHeading title="Questions to ask yourself" />
        <div className="mt-8 rounded-sm border-l-4 border-blue bg-[#edf4f8] p-6 sm:p-8">
          <ul className="space-y-4">{layer.questionsToAsk.map((question) => <li key={question} className="leading-7 text-charcoal/75">{question}</li>)}</ul>
          <p className="mt-6 font-semibold">If you can&apos;t answer these quickly, this layer needs attention.</p>
          <Button href="/diagnostic" className="mt-6">Take the free 2-minute check</Button>
        </div>
      </Container>
    </section>

    <section id="process" className="relative isolate scroll-mt-32 overflow-hidden bg-ink py-16 text-white sm:py-24">
      <div aria-hidden="true" className="aurora" /><div aria-hidden="true" className="grid-lines" /><div aria-hidden="true" className="grain" />
      <Container className="relative">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-soft"><span aria-hidden="true" className="h-px w-8 bg-gold-soft" />Process</p>
        <h2 className="mt-4 font-serif text-4xl text-white sm:text-5xl">How we work on it</h2>
        <ol className="relative mt-12 max-w-3xl space-y-12 pl-14">
          <div aria-hidden="true" className="vline vline--dark" style={{ left: 15 }}><div className="vline__fill" /></div>
          {layer.process.map((phase, phaseIndex) => <li key={phase.phase} className="relative">
            <span aria-hidden="true" className="step-dot absolute -left-14 top-0 flex size-8 items-center justify-center rounded-full border border-gold-soft font-mono text-xs text-ink">0{phaseIndex + 1}</span>
            <h3 className="font-serif text-3xl">{phase.phase}</h3>
            <p className="mt-3 text-lg leading-8 text-white/80">{phase.description}</p>
          </li>)}
        </ol>
      </Container>
    </section>

    <section id="connections" className="scroll-mt-32 border-t border-charcoal/10 py-16 sm:py-20">
      <Container>
        <SectionHeading title="How it connects to the other layers" />
        <p className="mt-6 max-w-3xl text-lg leading-8 text-charcoal/75">{layer.inDepth.howItConnects}</p>
        <h3 className="mt-10 font-serif text-2xl">Related layers</h3>
        <div className="mt-5"><FrameworkGrid layers={related} /></div>
      </Container>
    </section>

    <section id="terms" className="scroll-mt-32 border-t border-charcoal/10 bg-[#f7f7f5] py-16 sm:py-20">
      <Container>
        <SectionHeading title="Key terms" />
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {glossaryTerms.map((term) => <div key={term.slug} className="rounded-sm border border-charcoal/10 bg-white p-5">
            <dt className="font-serif text-xl font-semibold">{term.term}</dt>
            <dd className="mt-2 leading-7 text-charcoal/75">{term.definition}</dd>
          </div>)}
        </dl>
        <Link href="/brand-basics#glossary" className="mt-6 inline-block font-bold text-blue underline underline-offset-4">See all terms</Link>
      </Container>
    </section>

    <section id="outcomes" className="scroll-mt-32 border-t border-charcoal/10 py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div><SectionHeading title="Outcomes to expect" /><ul className="mt-6 space-y-4">{layer.outcomes.map((item) => <li key={item} className="border-l-2 border-blue pl-4 leading-7 text-charcoal/75">{item}</li>)}</ul></div>
        <div><SectionHeading title="Questions" /><div className="mt-6 divide-y divide-charcoal/10 border-y border-charcoal/10">{layer.faq.map((item) => <details key={item.q} className="group py-5"><summary className="cursor-pointer list-none font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue">{item.q}<span aria-hidden="true" className="float-right text-gold-ink group-open:hidden">+</span><span aria-hidden="true" className="float-right hidden text-gold-ink group-open:inline">−</span></summary><p className="mt-4 leading-7 text-charcoal/65">{item.a}</p></details>)}</div></div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </Container>
    </section>
    <BookCallCta title={`Is ${layer.title.toLowerCase()} holding your brand back?`} body={`Tell us what you are seeing. We’ll help you judge whether ${layer.title.toLowerCase()} is the layer to work on first.`} href={`/contact?interest=${layer.slug}`} label={`Talk about ${layer.title}`} />
  </>;
}
