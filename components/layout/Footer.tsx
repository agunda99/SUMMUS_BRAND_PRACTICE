import Link from "next/link";
import { SITE } from "@/lib/content/site";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-soft/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[22vw] leading-none outline-text opacity-[.07]"
      >
        Summus
      </div>
      <Container className="relative grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link
            href="/"
            aria-label="Summus Brand Practice home"
            className="inline-block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
          >
            <Logo variant="dark" className="h-12 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/65">
            {SITE.tagline}. We connect brand decisions your customers can feel
            and your team can use.
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold-soft">
            Practice
          </p>
          <div className="flex flex-col gap-3 text-sm">
            <Link href="/framework">Framework</Link>
            <Link href="/brand-basics">Brand basics</Link>
            <Link href="/services">Services</Link>
            <Link href="/approach">Approach</Link>
            <Link href="/work">Work</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold-soft">
            Resources
          </p>
          <div className="flex flex-col gap-3 text-sm">
            <Link href="/insights">Insights</Link>
            <Link href="/diagnostic">Diagnostic</Link>
            <Link href="/tie-break-rules">Tie-Break Rules</Link>
            <Link href="/resources">Downloads</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold-soft">
            Connect
          </p>
          <div className="flex flex-col gap-3 text-sm">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <Link href="/contact">Start a conversation</Link>
            <Link href="/legal/privacy">Privacy</Link>
            <Link href="/legal/terms">Terms</Link>
          </div>
        </div>
      </Container>
      <Container className="relative flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/65 sm:flex-row sm:justify-between">
        <p>
          © <CopyrightYear fallback={SITE.copyrightYear} /> Summus Brand
          Practice
        </p>
        <p>Crafted with the Full-Spectrum Framework™</p>
      </Container>
    </footer>
  );
}
