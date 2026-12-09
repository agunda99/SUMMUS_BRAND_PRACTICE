"use client";

import { m, useInView, useReducedMotion } from "framer-motion";
import { createContext, Children, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll-reveal that fails SAFE.
 * - Server HTML and the first paint are fully visible (no inline opacity:0), so a slow, blocked, or crashed
 *   script can never leave a section blank.
 * - After hydration, only elements that start BELOW the visible screen are hidden, then eased in as they arrive.
 * - People who prefer reduced motion never see any animation.
 */
function useReveal(y: number, delay: number) {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const [armed, setArmed] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (el.getBoundingClientRect().top > window.innerHeight) setArmed(true);
  }, [reduce]);
  const hidden = armed && !inView;
  return {
    ref,
    initial: false as const,
    animate: hidden ? { opacity: 0, y } : { opacity: 1, y: 0 },
    transition: { duration: hidden ? 0 : 0.5, delay: hidden ? 0 : delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  };
}

interface RevealProps { children: ReactNode; className?: string; delay?: number; y?: number; }

export function Reveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  const { ref, ...motionProps } = useReveal(y, delay);
  return <m.div ref={ref as React.RefObject<HTMLDivElement>} className={className} {...motionProps}>{children}</m.div>;
}

const IndexContext = createContext(0);

interface StaggerProps { children: ReactNode; className?: string; as?: "div" | "ul" | "ol"; }

/** Plain wrapper that numbers its children so each <StaggerItem> enters slightly after the previous one. */
export function Stagger({ children, className, as: Tag = "div" }: StaggerProps) {
  return <Tag className={className}>{Children.map(children, (child, index) => <IndexContext.Provider value={index}>{child}</IndexContext.Provider>)}</Tag>;
}

interface ItemProps { children: ReactNode; className?: string; as?: "div" | "li"; }

export function StaggerItem({ children, className, as = "div" }: ItemProps) {
  const index = useContext(IndexContext);
  const { ref, ...motionProps } = useReveal(16, Math.min(index, 5) * 0.07);
  if (as === "li") return <m.li ref={ref as React.RefObject<HTMLLIElement>} className={className} {...motionProps}>{children}</m.li>;
  return <m.div ref={ref as React.RefObject<HTMLDivElement>} className={className} {...motionProps}>{children}</m.div>;
}
