import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/content/site";

export const metadata: Metadata = { title: "Terms of Use", description: "Terms for using the Summus Brand Practice website and its free resources.", alternates: { canonical: "/legal/terms" } };

// Draft for a marketing website. Have a qualified lawyer review it for your jurisdiction before launch.
// Client engagements are governed by a separate written agreement, not by this page.
const sections = [
  { h: "About this website", p: ["This website gives general information about Summus Brand Practice and its services. It is not professional advice for your specific situation, and reading it does not create a client relationship."] },
  { h: "Engagements", p: ["Any paid work is governed by a separate written agreement that sets out scope, fees, and responsibilities. Descriptions of services, timelines, and examples on this site are indicative and may change."] },
  { h: "Examples and case studies", p: ["Some examples on this site use fictional organizations to illustrate how we work. They are labelled as illustrative and do not describe real clients or real results."] },
  { h: "Free resources and the diagnostic", p: ["Downloads and the diagnostic are provided for your own internal, non-commercial use. They are a starting point for discussion and not a substitute for a full brand audit. You may share them with colleagues, but please don't sell them or present them as your own."] },
  { h: "Intellectual property", p: ["The Full-Spectrum Framework, Tie-Break Rules, text, and graphics on this site belong to Summus Brand Practice unless stated otherwise. Please ask before reproducing them beyond personal or internal use."] },
  { h: "Acceptable use", p: ["Please use the site and its forms reasonably. Don't attempt to disrupt it, send automated or abusive submissions, or access it in ways it was not designed for."] },
  { h: "Liability", p: ["We take care to keep the site accurate and available, but it is provided as is. To the extent the law allows, we are not liable for losses arising from use of the website or reliance on its content."] },
];

export default function TermsPage() {
  return <><PageHero crumbs={[{ label: "Terms" }]} eyebrow="Legal" title="Terms of Use" intro="Last updated: December 2026" aside={null} /><section className="py-16 sm:py-20"><Container className="max-w-3xl"><div className="space-y-10">{sections.map((section) => <div key={section.h}><h2 className="font-serif text-3xl">{section.h}</h2><div className="mt-4 space-y-4 text-lg leading-8 text-charcoal/75">{section.p.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div>)}
      <div><h2 className="font-serif text-3xl">Contact</h2><p className="mt-4 text-lg leading-8 text-charcoal/75">Questions about these terms: <a className="font-semibold text-blue underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p></div>
    </div>
  </Container></section></>;
}
