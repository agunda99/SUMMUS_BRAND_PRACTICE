import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "text" | "light" | "ghost";
interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> { href: string; children: ReactNode; variant?: Variant; }

const STYLES: Record<Variant, string> = {
  primary: "btn-sheen bg-blue text-white hover:bg-[#00487d] hover:shadow-[0_10px_30px_rgba(0,90,156,.35)]",
  secondary: "border border-blue text-blue hover:bg-blue hover:text-white",
  text: "text-blue hover:text-[#B88A44]",
  light: "btn-sheen bg-white text-ink hover:shadow-[0_10px_34px_rgba(255,255,255,.25)]",
  ghost: "border border-white/35 text-white backdrop-blur-sm hover:border-white/70 hover:bg-white/10",
};

export function Button({ href, children, variant = "primary", className = "", ...props }: Props) {
  return <Link href={href} className={`inline-flex min-h-11 items-center justify-center rounded-sm px-5 py-3 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue motion-reduce:transform-none ${STYLES[variant]} ${className}`} {...props}>{children}</Link>;
}
