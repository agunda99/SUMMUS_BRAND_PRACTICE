"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <section className="bg-ink py-24 text-white sm:py-32">
    <Container>
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-soft">Something went wrong</p>
      <h1 className="mt-5 max-w-2xl font-serif text-5xl leading-[1.05] sm:text-6xl">We hit an unexpected problem.</h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">Please try again. If it keeps happening, email us and we&apos;ll sort it out.</p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={reset} className="inline-flex min-h-11 items-center justify-center rounded-sm bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5">Try again</button>
        <Button href="/" variant="ghost">Back to home</Button>
      </div>
    </Container>
  </section>;
}
