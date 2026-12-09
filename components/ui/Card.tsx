"use client";

import type { PointerEvent, ReactNode } from "react";

interface Props { children: ReactNode; className?: string; }

export function Card({ children, className = "" }: Props) {
  function track(event: PointerEvent<HTMLElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  }
  return <article onPointerMove={track} className={`spotlight rounded-sm border border-charcoal/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_50px_rgba(26,26,26,.08)] focus-within:-translate-y-1 focus-within:border-gold/50 focus-within:shadow-[0_18px_50px_rgba(26,26,26,.08)] motion-reduce:transform-none ${className}`}>{children}</article>;
}
