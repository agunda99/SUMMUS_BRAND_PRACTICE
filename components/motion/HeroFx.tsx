"use client";

import { useEffect, useRef } from "react";

/** A soft light that follows the pointer across a hero. Mouse only, skipped for touch and reduced motion. */
export function HeroFx() {
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = glow.current;
    const host = el?.parentElement;
    if (!el || !host || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = host.getBoundingClientRect();
        el.style.setProperty("--gx", `${event.clientX - box.left}px`);
        el.style.setProperty("--gy", `${event.clientY - box.top}px`);
        el.style.opacity = "1";
      });
    };
    const leave = () => { el.style.opacity = "0"; };
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(frame); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, []);
  return <div ref={glow} aria-hidden="true" className="hero-glow" />;
}
