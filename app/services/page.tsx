import type { Metadata } from "next";
import Link from "next/link";
import { BookCallCta } from "@/components/cta/BookCallCta";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FRAMEWORK_LAYERS } from "@/lib/content/framework";
import { SERVICES, SERVICE_PICKER, TIER_LABEL } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Brand Engagements: From Diagnostic to Full Spectrum",
  description: "Eight senior-led engagements, from a two-week Brand Diagnostic to a full-spectrum program. Find the one that fits your situation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <>
    
    <PageHero crumbs={[{ label: "Services" }]} eyebrow="Engagement models" title="Start with the problem. Not a package." intro="Choose a focused sprint or bring us the whole challenge. We scope each engagement around the decisions that need to change, and the outcomes they should unlock." />

    <section className="border-b border-charcoal/10 py-8"><Container>
      <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
        <span className="font-bold text-charcoal/55">Browse by practice:</span>
        <Link href="/studio" className="font-bold text-blue underline underline-offset-4">Studio</Link>
        <Link href="/engage" className="font-bold text-blue underline underline-offset-4">Engage</Link>
        <Link href="/sustain" className="font-bold text-blue underline underline-offset-4">Sustain</Link>
      </div>
    </Container></section>

    <section className="border-t border-charcoal/10 py-16 sm:py-20">
      <Container>
        <SectionHeading title="Which one fits?" intro={SERVICE_PICKER.intro} />
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {SERVICE_PICKER.rows.map((row) => {
            const service = SERVICES.find((item) => item.slug === row.slug);
            return service ? <li key={row.slug} className="flex flex-col justify-between gap-4 rounded-sm border border-charcoal/10 bg-[#f7f7f5] p-5 sm:flex-row sm:items-center">
              <p className="font-medium leading-7 text-charcoal">{row.situation}</p>
              <Link href={`/services/${service.slug}`} className="shrink-0 text-sm font-bold text-blue underline underline-offset-4">Explore {service.name}</Link>
            </li> : null;
          })}
        </ul>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 bg-white py-16 sm:py-20">
      <Container>
        <p className="mb-8 max-w-3xl text-lg leading-8 text-charcoal/75">Not sure which one fits? Start with the Brand Diagnostic. It shows which layers need work, so you only invest where it changes the result.</p>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => <Card key={service.slug} className="flex h-full flex-col">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-ink">{TIER_LABEL[service.priceTier]} · {service.duration}</p>
            <h2 className="mt-4 font-serif text-2xl">{service.name}</h2>
            <p className="mt-3 text-sm leading-6 text-charcoal/65">{service.summary}</p>
            <p className="mt-5 text-sm"><strong>Good fit if:</strong> {service.idealFor}</p>
            <Link href={`/services/${service.slug}`} className="mt-auto pt-6 text-sm font-bold text-blue underline underline-offset-4">Explore engagement</Link>
          </Card>)}
        </div>
      </Container>
    </section>

    <section className="border-t border-charcoal/10 bg-[#f7f7f5] py-16 sm:py-20">
      <Container>
        <SectionHeading title="Engagement comparison" />
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[780px] text-left">
            <thead className="bg-blue text-white"><tr><th className="p-4">Engagement</th><th className="p-4">Layers covered</th><th className="p-4">Duration</th><th className="p-4">Good fit if</th></tr></thead>
            <tbody>{SERVICES.map((service, index) => <tr key={service.slug} className={index % 2 ? "bg-[#f7f7f5]" : "bg-white"}>
              <td className="p-4 font-semibold">{service.name}</td>
              <td className="p-4 text-sm">{service.layersCovered.length === FRAMEWORK_LAYERS.length ? "All eight layers" : service.layersCovered.map((slug) => FRAMEWORK_LAYERS.find((layer) => layer.slug === slug)?.title).join(", ")}</td>
              <td className="p-4">{service.duration}</td>
              <td className="p-4 text-sm">{service.idealFor}</td>
            </tr>)}</tbody>
          </table>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">{[["Founder-led scaleups", "Clarify the core before complexity compounds."], ["Mid-market rebrands", "Create a coherent next chapter with retained equity."], ["Enterprise portfolio realignment", "Connect brands, offers, channels, and governance."]].map(([title, copy]) => <Card key={title}><h3 className="font-serif text-2xl">{title}</h3><p className="mt-3 text-sm text-charcoal/65">{copy}</p></Card>)}</div>
        <Button href="/diagnostic" className="mt-10">Not sure which fits? Take the 2-minute check</Button>
      </Container>
    </section>
    <BookCallCta />
  </>;
}
