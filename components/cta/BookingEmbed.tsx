import { Container } from "@/components/ui/Container";

/** Renders the scheduling widget when NEXT_PUBLIC_BOOKING_URL is set; otherwise renders nothing. */
export function BookingEmbed() {
  const url = process.env.NEXT_PUBLIC_BOOKING_URL;
  if (!url) return null;
  return <section id="book" className="scroll-mt-24 border-b border-charcoal/10 bg-[#f7f7f5] py-16"><Container>
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-ink">Book a call</p>
    <h2 className="mt-3 font-serif text-4xl">Pick a time that suits you.</h2>
    <p className="mt-4 max-w-2xl text-lg leading-8 text-charcoal/75">An intro call is a no-pressure conversation about what is changing in your business. You don&apos;t need to prepare anything. If you&apos;d rather write first, use the form below.</p>
    <div className="mt-8 overflow-hidden rounded-sm border border-charcoal/10 bg-white">
      <iframe src={url} title="Book an intro call with Summus" loading="lazy" className="h-[720px] w-full border-0" />
    </div>
    <p className="mt-3 text-sm text-charcoal/65">Scheduling is handled by a third-party service. <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue underline underline-offset-4">Open the calendar in a new tab</a> if it doesn&apos;t load.</p>
  </Container></section>;
}
