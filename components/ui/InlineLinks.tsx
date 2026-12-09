import Link from "next/link";
import type { ReactNode } from "react";

interface Props {
  text: string;
  className?: string;
}

export function InlineLinks({ text, className = "font-semibold text-blue underline underline-offset-4" }: Props) {
  const pattern = /\[([^\]]+)\]\((\/[^)]+)\)/g;
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(pattern)) {
    const [markdown, label, href] = match;
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(text.slice(cursor, index));
    nodes.push(<Link key={`${href}-${index}`} href={href} className={className}>{label}</Link>);
    cursor = index + markdown.length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}
