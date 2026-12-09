import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OrbitArt } from "@/components/art/OrbitArt";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return <section className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32">
    <div aria-hidden="true" className="aurora" /><div aria-hidden="true" className="grid-lines" /><div aria-hidden="true" className="grain" />
    <Container className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-soft"><span aria-hidden="true" className="pulse-dot size-2 rounded-full bg-gold-soft" />Error 404</p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] sm:text-7xl">This layer <span className="text-gradient">doesn&apos;t exist.</span></h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">The page you were looking for has moved or never existed. The framework below has eight layers that do.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button href="/" variant="light">Back to home</Button><Button href="/framework" variant="ghost">Explore the framework</Button></div>
      </div>
      <OrbitArt className="mx-auto hidden w-full max-w-sm lg:block" />
    </Container>
  </section>;
}
