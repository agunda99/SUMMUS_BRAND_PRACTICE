import Link from "next/link";

export interface Crumb { label: string; href?: string; }

/** Breadcrumb trail, styled for the dark page hero. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return <nav aria-label="Breadcrumb" className="pt-6 text-sm text-white/65">
    <ol className="flex flex-wrap items-center gap-2">
      <li><Link href="/" className="hover:text-white">Summus</Link></li>
      {items.map((item) => <li key={item.label} className="flex items-center gap-2"><span aria-hidden="true">/</span>{item.href ? <Link href={item.href} className="hover:text-white">{item.label}</Link> : <span aria-current="page" className="text-white/90">{item.label}</span>}</li>)}
    </ol>
  </nav>;
}
