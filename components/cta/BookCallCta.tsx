import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

interface Props { title?: string; body?: string; href?: string; label?: string; }

export function BookCallCta({
  title = "Find the decision holding your brand back.",
  body = "Tell us what is changing. We’ll help you see where the brand is getting in its own way, and what to do next.",
  href = "/contact",
  label = "Talk to Summus",
}: Props) {
  return <section className="relative isolate overflow-hidden bg-ink py-20 text-white sm:py-24">
    <div aria-hidden="true" className="aurora" /><div aria-hidden="true" className="grid-lines" /><div aria-hidden="true" className="grain" />
    <Container className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
      <div className="max-w-2xl"><h2 className="font-serif text-4xl leading-tight sm:text-5xl">{title}</h2><p className="mt-5 text-lg leading-8 text-white/75">{body}</p></div>
      <Button href={href} variant="light" className="shrink-0">{label}</Button>
    </Container>
  </section>;
}
