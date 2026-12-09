import type { Metadata } from "next";
import { SectionNav } from "@/components/motion/SectionNav";
import Link from "next/link";
import { BookCallCta } from "@/components/cta/BookCallCta";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_BASICS } from "@/lib/content/brand-basics";
import { GLOSSARY } from "@/lib/content/glossary";

export const metadata: Metadata = {
  title: BRAND_BASICS.metaTitle,
  description: BRAND_BASICS.metaDescription,
  alternates: { canonical: "/brand-basics" },
};

const contents = [...BRAND_BASICS.sections, { id: "glossary", eyebrow: "Reference", title: "Glossary", paragraphs: [] }];
const glossary = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));

export default function BrandBasicsPage() {
  return <>
    
    <PageHero crumbs={[{ label: "Brand Basics" }]} eyebrow={BRAND_BASICS.heroEyebrow} title={BRAND_BASICS.heroTitle} intro={BRAND_BASICS.heroIntro} />

    <section className="border-t border-charcoal/10 bg-white py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-[240px_1fr]">
        <div className="h-fit lg:sticky lg:top-28">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold-ink">On this page</p>
          <SectionNav orientation="list" label="On this page" items={contents.map((item) => ({ id: item.id, label: item.title }))} />
        </div>

        <div>
          {BRAND_BASICS.sections.map((section, index) => <section id={section.id} key={section.id} className={`scroll-mt-28 border-t border-charcoal/10 py-10 first:border-t-0 first:pt-0 ${index % 2 === 1 ? "bg-[#f7f7f5] px-5 sm:px-7" : ""}`}>
            <SectionHeading eyebrow={section.eyebrow} title={section.title} />
            {section.id === "eight-layers" ? <Reveal className="mt-6">
              <p className="max-w-3xl text-lg leading-8 text-charcoal/75">{section.paragraphs[0]}</p>
              <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                {BRAND_BASICS.layers.map((layer, layerIndex) => <li key={layer.slug} className="rounded-sm border border-charcoal/10 bg-white p-5">
                  <Link href={`/framework/${layer.slug}`} className="font-serif text-xl font-semibold text-blue underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue">
                    <span className="mr-3 text-sm text-gold-ink">{String(layerIndex + 1).padStart(2, "0")}</span>{layer.title}
                  </Link>
                  <p className="mt-3 leading-7 text-charcoal/75">{layer.question}</p>
                </li>)}
              </ol>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-charcoal/75">{section.paragraphs[1]}</p>
            </Reveal> : section.id === "myths" ? <Reveal className="mt-6">
              <div className="grid gap-4 md:grid-cols-2">
                {BRAND_BASICS.myths.map((item, mythIndex) => <Card key={item.myth} className={mythIndex === 4 ? "md:col-span-2" : ""}>
                  <p className="font-semibold"><span className="text-gold-ink">Myth:</span> “{item.myth}”</p>
                  <p className="mt-4 leading-7 text-charcoal/75"><strong className="text-charcoal">What is actually true:</strong> {item.truth}</p>
                </Card>)}
              </div>
            </Reveal> : <Reveal className="mt-6">
              <div className="max-w-3xl space-y-5 text-lg leading-8 text-charcoal/75">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {section.id === "where-to-start" && <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="/diagnostic">{BRAND_BASICS.cta.diagnostic}</Button>
                <Button href="/framework" variant="secondary">{BRAND_BASICS.cta.framework}</Button>
              </div>}
            </Reveal>}
          </section>)}
        </div>
      </Container>
    </section>

    <section id="glossary" className="scroll-mt-28 border-t border-charcoal/10 bg-[#f7f7f5] py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Reference" title="Glossary" intro="Plain-language definitions for the terms used across the framework." />
        <dl className="mt-10 grid gap-4 md:grid-cols-2">
          {glossary.map((item) => <div key={item.slug} id={item.slug} className="scroll-mt-28 rounded-sm border border-charcoal/10 bg-white p-6">
            <dt className="font-serif text-xl font-semibold">{item.term}</dt>
            <dd className="mt-2 leading-7 text-charcoal/75">{item.definition}</dd>
            {item.layer && <dd className="mt-3 text-sm"><Link href={`/framework/${item.layer}`} className="font-semibold text-blue underline underline-offset-4">See the {item.layer} layer</Link></dd>}
          </div>)}
        </dl>
      </Container>
    </section>
    <BookCallCta href="/diagnostic" label="Take the free 2-minute check" />
  </>;
}
