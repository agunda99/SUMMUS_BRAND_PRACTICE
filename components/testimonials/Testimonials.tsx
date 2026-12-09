import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { TESTIMONIALS } from "@/lib/content/testimonials";

/** Renders nothing until real, approved testimonials are added to lib/content/testimonials.ts. */
export function Testimonials() {
  const approved = TESTIMONIALS.filter((item) => item.approved);
  if (approved.length === 0) return null;
  return <section className="bg-[#edf4f8] py-20 sm:py-28"><Container>
    <SectionHeading eyebrow="In their words" title="What clients say" />
    <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{approved.map((item) => <StaggerItem key={item.name + item.company}>
      <figure className="h-full rounded-sm border border-charcoal/10 bg-white p-8"><blockquote className="font-serif text-2xl leading-9">“{item.quote}”</blockquote><figcaption className="mt-6 text-sm"><strong className="block">{item.name}</strong><span className="text-charcoal/70">{item.role}, {item.company}</span></figcaption></figure>
    </StaggerItem>)}</Stagger>
  </Container></section>;
}
