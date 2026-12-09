import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/content/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Summus Brand Practice collects, uses, and protects personal information.", alternates: { canonical: "/legal/privacy" } };

// Draft written to match what this site actually does. Have a qualified lawyer review it for your jurisdiction before launch.
const sections = [
  { h: "What we collect", p: ["When you use the contact form, we collect your name, email address, company (optional), the engagement and layer you are interested in, and the message you write.", "If you book a call, the scheduling service you use collects the details you enter there, under its own privacy policy.", "The diagnostic quiz runs in your browser. Your answers are not sent to us or stored on our servers."] },
  { h: "How we use it", p: ["We use your details only to read and reply to your enquiry and to arrange a conversation you asked for. We do not sell personal information and we do not use it for advertising."] },
  { h: "Who handles it for us", p: ["Enquiries sent through the form are delivered to our inbox by an email delivery provider acting on our behalf. If you book a call, a third-party scheduling provider hosts the calendar. These providers may process data outside your country."] },
  { h: "Cookies and tracking", p: ["This site does not use advertising or analytics trackers. If we add analytics in future, we will update this page first."] },
  { h: "How long we keep it", p: ["We keep enquiry emails for as long as needed to respond and to keep a reasonable record of the conversation, then delete them on a regular schedule."] },
  { h: "Your rights", p: ["You can ask us to show you the personal information we hold about you, correct it, or delete it. Depending on where you live, you may have further rights under local law, including the right to complain to a data protection authority."] },
];

export default function PrivacyPage() {
  return <><PageHero crumbs={[{ label: "Privacy" }]} eyebrow="Legal" title="Privacy Policy" intro="Last updated: December 2026" aside={null} /><section className="py-16 sm:py-20"><Container className="max-w-3xl"><div className="space-y-10">{sections.map((section) => <div key={section.h}><h2 className="font-serif text-3xl">{section.h}</h2><div className="mt-4 space-y-4 text-lg leading-8 text-charcoal/75">{section.p.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div>)}
      <div><h2 className="font-serif text-3xl">Contact</h2><p className="mt-4 text-lg leading-8 text-charcoal/75">For questions or requests about your information, email <a className="font-semibold text-blue underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p></div>
    </div>
  </Container></section></>;
}
