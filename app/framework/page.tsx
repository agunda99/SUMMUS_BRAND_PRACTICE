import type { Metadata } from "next";
import { LayerStoryPanel } from "@/components/framework/LayerStoryPanel";
import { LayerArt } from "@/components/art/LayerArt";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookCallCta } from "@/components/cta/BookCallCta";
import { Card } from "@/components/ui/Card";
import { FRAMEWORK_LAYERS } from "@/lib/content/framework";
import { FRAMEWORK_INTRO } from "@/lib/content/site";

export const metadata:Metadata={title:"The Full-Spectrum Framework: Eight Connected Layers",description:"See the eight layers of a whole brand, from strategy to governance, in plain language. Find where yours is strong and where it pulls apart.",alternates:{canonical:"/framework"}};
export default function FrameworkPage(){
 return <><PageHero crumbs={[{label:"Framework"}]} eyebrow="The framework" title="The Full-Spectrum Framework™" intro="Eight layers. One system. A brand that is whole." />
 <section className="py-20"><Container><SectionHeading title="A map for every consequential brand decision" intro={FRAMEWORK_INTRO.intro}/><div className="mt-10 rounded-sm border-l-4 border-blue bg-[#edf4f8] p-6 sm:p-8"><h3 className="font-serif text-2xl">{FRAMEWORK_INTRO.newToBranding.title}</h3><p className="mt-3 max-w-3xl text-lg leading-8 text-charcoal/80">{FRAMEWORK_INTRO.newToBranding.body}</p><p className="mt-3 max-w-3xl text-charcoal/70">{FRAMEWORK_INTRO.howToRead}</p><Link href="/brand-basics" className="mt-4 inline-block font-bold text-blue underline underline-offset-4">Read Brand Basics</Link></div>
 <div className="mt-12"><SectionHeading title={FRAMEWORK_INTRO.howTheyConnect.title} intro={FRAMEWORK_INTRO.howTheyConnect.body}/><div className="mt-8 grid gap-5 md:grid-cols-3">{FRAMEWORK_INTRO.howTheyConnect.groups.map((group)=><Card key={group.title} className="h-full"><p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-ink">{group.layers}</p><h3 className="mt-3 font-serif text-2xl">{group.title}</h3><p className="mt-3 leading-7 text-charcoal/75">{group.body}</p></Card>)}</div></div>
 <div className="mt-14 grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-16">
    <aside className="hidden lg:block"><div className="sticky top-28"><LayerStoryPanel items={FRAMEWORK_LAYERS.map((layer) => ({ slug: layer.slug, id: layer.id, title: layer.title, subtitle: layer.subtitle }))} /></div></aside>
    <div>{FRAMEWORK_LAYERS.map((layer) => <article key={layer.slug} id={`layer-${layer.slug}`} className="scroll-mt-28 border-t border-charcoal/12 py-12 first:border-t-0 first:pt-0 lg:flex lg:min-h-[80vh] lg:flex-col lg:justify-center">
      <Reveal>
        <LayerArt slug={layer.slug} className="mb-6 w-full max-w-xs rounded-md lg:hidden" />
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-ink"><span aria-hidden="true" className="h-px w-8 bg-gold" />Layer {String(layer.id).padStart(2, "0")} · {layer.subtitle}</p>
        <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">{layer.title}</h2>
        <p className="mt-5 text-xl font-semibold leading-8 text-charcoal">{layer.plain}</p>
        <p className="mt-4 text-lg leading-8 text-charcoal/75">{layer.description}</p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-md p-5" style={{ background: `var(${layer.accentVar})` }}><h3 className="text-sm font-bold">What we do</h3><ul className="mt-3 space-y-2 text-sm leading-6 text-charcoal/75">{layer.whatWeDo.slice(0, 4).map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-gold-ink">—</span>{item}</li>)}</ul></div>
          <div className="rounded-md border border-charcoal/10 p-5"><h3 className="text-sm font-bold">Signals you need this</h3><ul className="mt-3 space-y-2 text-sm leading-6 text-charcoal/75">{layer.signals.slice(0, 3).map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-gold-ink">—</span>{item}</li>)}</ul></div>
        </div>
        <Button href={`/framework/${layer.slug}`} variant="secondary" className="mt-7">Explore {layer.title} →</Button>
      </Reveal>
    </article>)}</div>
  </div></Container></section>
 <section className="bg-[#f7f7f5] py-20"><Container><SectionHeading title="Why layered brands win"/><div className="mt-10 grid gap-5 md:grid-cols-3">{[["Clarity at scale","A shared frame prevents local decisions from pulling the system apart."],["Cheaper decisions","Teams spend less time debating the same foundational questions."],["Resilience through change","Strong layers make refreshes, rebrands, and growth easier to manage."]].map(([title,copy])=> <article key={title} className="rounded-sm border border-charcoal/10 bg-white p-7"><h3 className="font-serif text-2xl">{title}</h3><p className="mt-3 text-charcoal/65">{copy}</p></article>)}</div><div className="mt-14 rounded-sm border-l-4 border-gold bg-white p-8"><p className="font-serif text-3xl">A topic lives where the decision is made.</p><Link href="/tie-break-rules" className="mt-4 inline-block font-bold text-blue">Read the Tie-Break Rules →</Link></div></Container></section>
 <BookCallCta title="Ready to see all eight layers at work?" body="Explore engagement models built around the layer or layers that need to move." />
 </>;
}
