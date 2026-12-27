import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Engage",
  description: "A concise view of customer encounter and coordinated full-spectrum engagements.",
  alternates: { canonical: "/engage" },
};

export default function EngagePage() {
  return <>
    <PageHero crumbs={[{ label: "Services", href: "/services" }, { label: "Engage" }]} eyebrow="Engage" title="Make the brand consistent where people encounter it." intro="Engage is an organizing view of existing encounter and integrated engagements, not a separate service catalog." />
    <section className="py-16 sm:py-20"><Container>
      <div className="max-w-3xl border-l-2 border-gold pl-6">
        <p className="text-lg leading-8 text-charcoal/75">Explore the <Link href="/services/encounter-design" className="font-bold text-blue underline underline-offset-4">Encounter Design</Link> engagement for journeys, channels, sales, and retention, or <Link href="/services/full-spectrum-engagement" className="font-bold text-blue underline underline-offset-4">Full-Spectrum Engagement</Link> when work needs to be sequenced across the whole brand.</p>
      </div>
    </Container></section>
  </>;
}
