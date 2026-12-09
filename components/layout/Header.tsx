"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion, useScroll } from "framer-motion";
import { SITE } from "@/lib/content/site";
import { Container } from "@/components/ui/Container";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    const focusableItems = () =>
      menuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
    const items = focusableItems();
    items?.[0]?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const currentItems = focusableItems();
      const firstItem = currentItems?.[0];
      const lastItem = currentItems?.[currentItems.length - 1];
      if (!firstItem || !lastItem) return;

      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    const desktopBreakpoint = window.matchMedia("(min-width: 1024px)");

    document.addEventListener("keydown", handleKeyDown);
    desktopBreakpoint.addEventListener("change", handleBreakpoint);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktopBreakpoint.removeEventListener("change", handleBreakpoint);
      if (trigger && trigger.offsetParent !== null) trigger.focus();
    };
  }, [open]);

  return <header className="sticky top-0 z-50 border-b border-charcoal/8 bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70">
    <m.div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left bg-gradient-to-r from-blue via-glow to-gold" style={{ scaleX: scrollYProgress }} />
    <Container className="flex h-20 items-center justify-between">
      <Link href="/" aria-label="Summus Brand Practice home" className="flex flex-col leading-none">
        <span className="font-serif text-3xl font-semibold text-charcoal">Summus</span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.28em] text-blue">Brand Practice</span>
      </Link>
      <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
        {SITE.nav.map((item) => {
          const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined} className={`nav-link text-sm font-medium hover:text-blue ${current ? "text-blue" : "text-charcoal/75"}`}>{item.label}</Link>;
        })}
      </nav>
      <Link href="/contact" className="header-cta hidden min-h-11 items-center rounded-sm bg-blue px-5 text-sm font-semibold text-white hover:bg-[#00487d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue lg:flex">Talk to Summus</Link>
      <button ref={triggerRef} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label="Open menu" className={`${open ? "hidden" : "flex"} size-11 items-center justify-center rounded-sm text-charcoal hover:bg-charcoal/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue lg:hidden`} onClick={() => setOpen(true)}>
        <Menu />
      </button>
    </Container>
    <AnimatePresence initial={false}>
    {open && <m.div ref={menuRef} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Site navigation" className="fixed inset-x-0 top-20 bottom-0 z-50 overflow-y-auto bg-white p-6 lg:hidden"
      initial={reduceMotion ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}>
      <div className="mx-auto flex max-w-xl items-center justify-between border-b border-charcoal/10 pb-3">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-charcoal/65">Menu</span>
        <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="flex size-11 items-center justify-center rounded-sm text-charcoal hover:bg-charcoal/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue">
          <X aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Mobile" className="mx-auto flex max-w-xl flex-col">
        {SITE.nav.map((item) => {
          const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined} onClick={() => setOpen(false)} className={`border-b border-charcoal/10 py-4 text-xl font-semibold ${current ? "border-l-2 border-l-blue bg-blue/[.04] pl-3 text-blue" : ""}`}>{item.label}</Link>;
        })}
        <Link href="/contact" onClick={() => setOpen(false)} className="mt-6 flex min-h-12 items-center justify-center rounded-sm bg-blue px-5 font-semibold text-white">Talk to Summus</Link>
      </nav>
    </m.div>}
    </AnimatePresence>
  </header>;
}
