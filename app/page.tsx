import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { InlineLinks } from "@/components/ui/InlineLinks";
import { FrameworkGrid } from "@/components/framework/FrameworkGrid";
import { HoloStack } from "@/components/home/HoloStack";
import { Marquee } from "@/components/home/Marquee";
import { BookCallCta } from "@/components/cta/BookCallCta";
import { ScrollText } from "@/components/motion/ScrollText";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionNav } from "@/components/motion/SectionNav";
import { Testimonials } from "@/components/testimonials/Testimonials";
import { FRAMEWORK_LAYERS, getLayer } from "@/lib/content/framework";
import { SERVICES } from "@/lib/content/services";
import { INSIGHTS } from "@/lib/content/insights";
import { HOME_CONTENT } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "A Brand That Works as One",
  description: "We connect strategy, identity, offers, and customer experience so every part of your brand pulls in the same direction.",
  alternates: { canonical: "/" },
};

const eyebrow = "flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-ink";
const rule = <span aria-hidden="true" className="h-px w-8 bg-gold" />;
// One rhythm for every section: same vertical padding, alternating backgrounds, a hairline between them.
const section = "border-t border-charcoal/10 py-16 sm:py-20";
const storySections = [
  { id: "belief", label: "The idea" },
  { id: "story", label: "Why brands drift" },
  { id: "signs", label: "Signs to look for" },
  { id: "framework", label: "The framework" },
  { id: "how", label: "How we work" },
  { id: "faq", label: "FAQs" },
];

export default function Home() {
  const { hero } = HOME_CONTENT;
  const heroWords = hero.title.split(" ");
  const diagnostic = SERVICES.find((service) => service.slug === "brand-diagnostic");
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: HOME_CONTENT.faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a.replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, "$1") } })) };
  return <>
    {/* 1. Hero: dark "ink" stage with kinetic headline and an interactive 3D layer stack */}
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="aurora" /><div aria-hidden="true" className="grid-lines" /><div aria-hidden="true" className="grain" />
      <Container className="relative grid items-center gap-12 pb-12 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:pb-16 lg:pt-24">
        <div>
          <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-soft"><span aria-hidden="true" className="pulse-dot size-2 rounded-full bg-gold-soft" />{hero.eyebrow}</p>
          <h1 className="font-serif text-[2.6rem] leading-[1.03] tracking-tight sm:text-6xl lg:text-[76px]">
            <span className="sr-only">{hero.title}</span>
            <span aria-hidden="true">{heroWords.map((word, index) => <span key={`${word}-${index}`}><span className={`word ${index >= heroWords.length - 2 ? "text-gradient" : ""}`} style={{ "--i": index } as React.CSSProperties}>{word}</span>{" "}</span>)}</span>
          </h1>
          <p className="rise mt-7 max-w-xl text-lg leading-8 text-white/75 sm:text-xl" style={{ animationDelay: "900ms" }}>{hero.body}</p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "1050ms" }}><Button href="#how" variant="light">{hero.primaryCta}</Button><Button href="/contact" variant="ghost">{hero.secondaryCta}</Button></div>
          <p className="rise mt-7 text-sm text-white/70" style={{ animationDelay: "1200ms" }}>{hero.diagnosticNudge} <Link href="/diagnostic" className="font-bold text-gold-soft underline underline-offset-4 hover:text-white">{hero.diagnosticLink} →</Link></p>
        </div>
        <HoloStack layers={FRAMEWORK_LAYERS.map(({ slug, id, title, subtitle, plain }) => ({ slug, id, title, subtitle, plain }))} label={hero.stackLabel} hint={hero.stackHint} />
      </Container>
      <div className="relative border-t border-white/10 py-5"><Marquee items={FRAMEWORK_LAYERS.map((layer) => layer.title)} /></div>
    </section>
    <SectionNav items={storySections} label="On this page" />
    {/* 1b. Manifesto: words light up as you scroll */}
    <section id="belief" className="relative isolate scroll-mt-36 overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div aria-hidden="true" className="grain" />
      <Container className="relative max-w-5xl">
        <p className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-soft"><span aria-hidden="true" className="h-px w-8 bg-gold-soft" />{HOME_CONTENT.manifesto.eyebrow}</p>
        <ScrollText className="font-serif text-3xl leading-[1.22] sm:text-5xl" text={HOME_CONTENT.manifesto.text} />
      </Container>
    </section>

    {/* 2. Plain-English summary */}
    <section className="bg-white py-12 sm:py-14"><Container>
      <Stagger className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-charcoal/10">
        {HOME_CONTENT.plainSummary.map((item) => <StaggerItem key={item.label} className="md:px-8 md:first:pl-0 md:last:pr-0"><p className={eyebrow}>{rule}{item.label}</p><p className="mt-3 text-lg leading-7 text-charcoal/80">{item.body}</p></StaggerItem>)}
      </Stagger>
    </Container></section>

    {/* 3. Proof bar: a gradient band with grid texture */}
    <section aria-label="At a glance" className="relative isolate overflow-hidden bg-gradient-to-r from-[#00457a] via-blue to-[#0a6bb8] text-white"><div aria-hidden="true" className="grid-lines opacity-70" /><Container className="relative">
      <Stagger className="grid grid-cols-2 divide-white/20 lg:grid-cols-4 lg:divide-x">
        {HOME_CONTENT.proofPoints.map((point, index) => <StaggerItem key={point.label} className={`px-4 py-9 sm:px-8 lg:first:pl-0 ${index % 2 === 1 ? "border-l border-white/20 lg:border-l-0" : ""} ${index > 1 ? "border-t border-white/20 lg:border-t-0" : ""}`}><p className="font-serif text-4xl sm:text-5xl">{point.value}</p><p className="mt-3 text-sm leading-5 text-white/85">{point.label}</p></StaggerItem>)}
      </Stagger>
    </Container></section>
    {/* 4. The challenge and our approach, side by side as cards */}
    <section id="story" className="scroll-mt-36 bg-white py-16 sm:py-20"><Container>
      <Stagger className="grid gap-6 lg:grid-cols-2">
        <StaggerItem className="h-full"><div className="h-full rounded-sm border border-charcoal/10 bg-[#f7f7f5] p-8 sm:p-10"><p className={eyebrow}>{rule}{HOME_CONTENT.problem.eyebrow}</p><h2 className="mt-4 font-serif text-3xl sm:text-4xl">{HOME_CONTENT.problem.title}</h2><p className="mt-5 text-lg leading-8 text-charcoal/75">{HOME_CONTENT.problem.body}</p></div></StaggerItem>
        <StaggerItem className="h-full"><div className="h-full rounded-sm border border-blue/25 bg-[#edf4f8] p-8 sm:p-10"><p className={eyebrow}>{rule}{HOME_CONTENT.solution.eyebrow}</p><h2 className="mt-4 font-serif text-3xl sm:text-4xl">{HOME_CONTENT.solution.title}</h2><p className="mt-5 text-lg leading-8 text-charcoal/75">{HOME_CONTENT.solution.body}</p></div></StaggerItem>
      </Stagger>
    </Container></section>

    {/* 5. Is this for you? Each sign points to the layer behind it */}
    <section id="signs" className={`${section} scroll-mt-36 bg-[#f7f7f5]`}><Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
      <div className="lg:sticky lg:top-28">
        <SectionHeading eyebrow="Is this for you?" title={HOME_CONTENT.signsTitle} intro={HOME_CONTENT.signsIntro} />
        <p className="mt-6 max-w-md rounded-sm border-l-4 border-gold bg-white p-5 text-charcoal/80">{HOME_CONTENT.signsNote}</p>
        <Button href="/diagnostic" className="mt-6">{HOME_CONTENT.signsCta}</Button>
      </div>
      <Stagger as="ul" className="space-y-4">{HOME_CONTENT.signs.map((sign) => {
        const layer = getLayer(sign.layer);
        return <StaggerItem as="li" key={sign.text} className="rounded-sm border border-charcoal/10 bg-white p-5 sm:p-6">
          <p className="text-lg leading-7">{sign.text}</p>
          {layer && <p className="mt-3 text-sm text-charcoal/65">{HOME_CONTENT.signsLayerLabel}: <Link href={`/framework/${layer.slug}`} className="font-bold text-blue underline underline-offset-4">{String(layer.id).padStart(2, "0")} {layer.title}</Link></p>}
        </StaggerItem>;
      })}</Stagger>
    </Container></section>

    {/* 6. The framework */}
    <section id="framework" className={`${section} scroll-mt-36 bg-white`}><Container>
      <SectionHeading eyebrow="The framework" title={HOME_CONTENT.framework.title} intro={HOME_CONTENT.framework.intro} />
      <div className="mt-10"><FrameworkGrid layers={FRAMEWORK_LAYERS} /></div>
      <div className="mt-10 flex flex-col items-start gap-4 border-t border-charcoal/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-charcoal/75">You rarely need to work on all eight layers at once. The framework helps you see which ones matter most right now.</p>
        <Button href="/framework" variant="secondary">Explore the full framework →</Button>
      </div>
    </Container></section>

    <section className={`${section} bg-white`}><Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <SectionHeading eyebrow={HOME_CONTENT.basicsTeaser.eyebrow} title={HOME_CONTENT.basicsTeaser.title} intro={HOME_CONTENT.basicsTeaser.body} />
        <ul className="mt-6 grid gap-3 text-charcoal/75 sm:grid-cols-2">
          {HOME_CONTENT.basicsTeaser.bullets.map((bullet) => <li key={bullet} className="flex items-start gap-3"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />{bullet}</li>)}
        </ul>
      </div>
      <Button href="/brand-basics">{HOME_CONTENT.basicsTeaser.cta}</Button>
    </Container></section>

    {/* 7. How it works: dark stage, outlined numerals, scroll-drawn connector line */}
    <section id="how" className="relative isolate scroll-mt-36 overflow-hidden bg-ink py-16 text-white sm:py-24">
      <div aria-hidden="true" className="aurora" /><div aria-hidden="true" className="grid-lines" /><div aria-hidden="true" className="grain" />
      <Container className="relative">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-soft"><span aria-hidden="true" className="h-px w-8 bg-gold-soft" />How it works</p>
        <h2 className="mt-4 max-w-3xl font-serif text-4xl sm:text-5xl">{HOME_CONTENT.howTitle}</h2>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">{HOME_CONTENT.howIntro}</p>
        <div aria-hidden="true" className="scroll-line mt-12 hidden h-px bg-gradient-to-r from-gold-soft via-glow to-transparent md:block" />
        <Stagger as="ol" className="grid gap-5 md:mt-8 md:grid-cols-3">
          {HOME_CONTENT.how.map((step, index) => <StaggerItem as="li" key={step.title} className="h-full rounded-md border border-white/12 bg-white/[.05] p-8 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-gold-soft/50 hover:bg-white/[.08] motion-reduce:transform-none"><p className="outline-text font-serif text-6xl leading-none">0{index + 1}</p><h3 className="mt-6 font-serif text-2xl">{step.title}</h3><p className="mt-3 leading-7 text-white/80">{step.body}</p></StaggerItem>)}
        </Stagger>
        {diagnostic && <Reveal className="mt-10 rounded-md border border-white/12 bg-white/[.04] p-8 backdrop-blur-md">
          <h3 className="font-serif text-2xl">{HOME_CONTENT.howOutcomeTitle}</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">{diagnostic.deliverables.map((item) => <li key={item} className="flex items-center gap-3 text-lg"><span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gold-soft text-sm font-bold text-ink">✓</span>{item}</li>)}</ul>
        </Reveal>}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/services" variant="light">{HOME_CONTENT.howCta}</Button>
          <Button href="/diagnostic" variant="ghost">{HOME_CONTENT.howSecondaryCta}</Button>
        </div>
      </Container>
    </section>
    {/* 8. The difference: three benefits, then a before/after comparison */}
    <section className="bg-white py-16 sm:py-20"><Container>
      <SectionHeading eyebrow="The difference" title={HOME_CONTENT.valueTitle} />
      <Stagger className="mt-10 grid gap-5 md:grid-cols-3">{HOME_CONTENT.values.map((value, index) => <StaggerItem key={value.title} className="h-full"><article className="h-full border-t-2 border-gold pt-6"><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue">0{index + 1}</p><h3 className="mt-4 font-serif text-2xl">{value.title}</h3><p className="mt-3 leading-7 text-charcoal/75">{value.body}</p></article></StaggerItem>)}</Stagger>
      <Reveal className="mt-14 overflow-hidden rounded-sm border border-charcoal/10">
        <div className="hidden bg-[#f7f7f5] text-xs font-bold uppercase tracking-[0.14em] md:grid md:grid-cols-[180px_1fr_1fr]"><span className="p-4" /><span className="border-l border-charcoal/10 p-4 text-charcoal/70">{HOME_CONTENT.differenceBeforeLabel}</span><span className="border-l border-blue/20 bg-[#edf4f8] p-4 text-blue">{HOME_CONTENT.differenceAfterLabel}</span></div>
        {HOME_CONTENT.differenceRows.map((row) => <div key={row.topic} className="grid border-t border-charcoal/10 first:border-t-0 md:grid-cols-[180px_1fr_1fr]">
          <p className="bg-[#f7f7f5] p-4 font-serif text-xl md:flex md:items-center">{row.topic}</p>
          <p className="p-4 text-charcoal/75 md:border-l md:border-charcoal/10"><span className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-charcoal/65 md:hidden">{HOME_CONTENT.differenceBeforeLabel}</span>{row.before}</p>
          <p className="bg-[#f4f9fc] p-4 font-medium md:border-l md:border-blue/20"><span className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-blue md:hidden">{HOME_CONTENT.differenceAfterLabel}</span>{row.after}</p>
        </div>)}
      </Reveal>
    </Container></section>

    <Testimonials />

    {/* 9. FAQ */}
    <section id="faq" className={`${section} scroll-mt-36 bg-[#f7f7f5]`}><Container className="max-w-4xl">
      <SectionHeading eyebrow="FAQ" title={HOME_CONTENT.faqTitle} />
      <div className="mt-10 divide-y divide-charcoal/10 border-y border-charcoal/10">{HOME_CONTENT.faq.map((item) => <details key={item.q} className="group py-5"><summary className="cursor-pointer list-none text-lg font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue">{item.q}<span aria-hidden="true" className="float-right text-gold-ink group-open:hidden">+</span><span aria-hidden="true" className="float-right hidden text-gold-ink group-open:inline">−</span></summary><p className="mt-4 max-w-3xl leading-7 text-charcoal/75"><InlineLinks text={item.a} /></p></details>)}</div>
      <p className="mt-6 text-charcoal/75">New to branding? <Link href="/brand-basics" className="font-semibold text-blue underline underline-offset-4">Start with Brand Basics</Link>.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </Container></section>

    {/* 10. Insights */}
    <section className={`${section} bg-white`}><Container>
      <SectionHeading eyebrow="Latest thinking" title="Notes from a full-spectrum practice" />
      <Stagger className="mt-10 grid gap-5 md:grid-cols-3">{INSIGHTS.map((article) => <StaggerItem key={article.slug} className="h-full"><Card className="h-full"><p className={eyebrow}>{rule}{article.category}</p><h3 className="mt-4 font-serif text-2xl">{article.title}</h3><p className="mt-3 text-sm leading-6 text-charcoal/75">{article.excerpt}</p><Link href={`/insights/${article.slug}`} className="mt-6 inline-block text-sm font-bold text-blue">Read →</Link></Card></StaggerItem>)}</Stagger>
    </Container></section>

    <BookCallCta title={HOME_CONTENT.closing.title} body={HOME_CONTENT.closing.body} />
  </>;
}
