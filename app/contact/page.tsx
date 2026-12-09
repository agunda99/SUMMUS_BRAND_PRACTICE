import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { CONTACT_COPY, SITE } from "@/lib/content/site";
import { BookingEmbed } from "@/components/cta/BookingEmbed";
import { InlineLinks } from "@/components/ui/InlineLinks";
import { SectionHeading } from "@/components/ui/SectionHeading";
interface Props { searchParams: Promise<{ interest?: string; service?: string }> }
interface ContactFormWithInterestProps { searchParams: Props["searchParams"] }

export const metadata:Metadata={title:"Contact Summus",description:"Tell us what is changing in your business. A senior member of the practice reads every message.",alternates:{canonical:"/contact"}};

async function ContactFormWithInterest({ searchParams }: ContactFormWithInterestProps) {
  const { interest, service } = await searchParams;
  return <ContactForm initialInterest={interest} initialService={service} />;
}

export default function ContactPage({ searchParams }: Props) {
  return <>
    
    <PageHero crumbs={[{ label:"Contact" }]} eyebrow="Contact" title={CONTACT_COPY.title} intro={CONTACT_COPY.intro} />
    <BookingEmbed />
    <section className="py-20"><Container className="grid gap-12 lg:grid-cols-[1fr_360px]">
      <div>
        <SectionHeading title={CONTACT_COPY.helpfulTitle} />
        <ul className="mt-5 mb-5 grid gap-2 text-charcoal/75 sm:grid-cols-2">{CONTACT_COPY.helpful.map((item) => <li key={item} className="flex items-start gap-3"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />{item}</li>)}</ul>
        <p className="mb-8 text-sm text-charcoal/75"><InlineLinks text={CONTACT_COPY.notSure} /></p>
        <Suspense fallback={<ContactForm />}><ContactFormWithInterest searchParams={searchParams} /></Suspense>
      </div>
      <aside><h2 className="font-serif text-3xl">Prefer email?</h2><div className="mt-5 space-y-3 text-charcoal/70"><p>Tell us what you are working through.</p><p><a className="font-semibold text-blue" href={`mailto:${SITE.email}`}>{SITE.email}</a></p><p>Remote-first · Working globally</p></div><div className="mt-10 border-t border-charcoal/10 pt-8"><h3 className="font-serif text-2xl">No need to have a perfect brief.</h3><p className="mt-3 text-charcoal/75">A business change, a customer problem, or a hard decision is enough to start.</p></div><div className="mt-10 border-t border-charcoal/10 pt-8"><h3 className="font-serif text-2xl">What happens next</h3><ol className="mt-4 space-y-3 text-charcoal/75"><li><strong className="text-charcoal">1. You send the details.</strong> The form opens an email draft for you to send.</li><li><strong className="text-charcoal">2. We read it properly.</strong> A senior member of the practice reviews what you shared.</li><li><strong className="text-charcoal">3. We suggest a next step.</strong> That might be a call, the diagnostic, or an honest &ldquo;this isn&apos;t for us.&rdquo;</li></ol></div></aside>
    </Container></section>
  </>;
}
