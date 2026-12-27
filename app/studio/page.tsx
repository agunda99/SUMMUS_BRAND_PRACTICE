import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SERVICES } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Studio",
  description: "Brand strategy, expression, structure, and encounter engagements.",
  alternates: { canonical: "/studio" },
};

export default function StudioPage() {
  const slugs = ["strategy-sprint", "expression-system", "structural-design", "encounter-design", "refresh-or-rebrand"];
  const services = slugs.map((slug) => SERVICES.find((service) => service.slug === slug)).filter((service) => service !== undefined);
  return <>
    <PageHero crumbs={[{ label: "Services", href: "/services" }, { label: "Studio" }]} eyebrow="Studio" title="Shape the system people see and use." intro="A focused collection of existing strategy and brand engagements. Detailed service pages remain the canonical source." />
    <section className="py-16 sm:py-20"><Container>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => <Card key={service.slug}><p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-ink">{service.duration}</p><h2 className="mt-4 font-serif text-2xl">{service.name}</h2><p className="mt-3 text-sm leading-6 text-charcoal/70">{service.summary}</p><Link href={`/services/${service.slug}`} className="mt-6 inline-block text-sm font-bold text-blue">View engagement →</Link></Card>)}
      </div>
    </Container></section>
  </>;
}
