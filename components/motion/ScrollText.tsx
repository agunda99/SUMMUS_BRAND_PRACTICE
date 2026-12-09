interface Props { text: string; className?: string; }

/**
 * A statement whose words light up one after another as it scrolls through the screen.
 * Pure CSS scroll-driven animation: no JavaScript, and fully readable in browsers without support.
 */
export function ScrollText({ text, className = "" }: Props) {
  const words = text.split(" ");
  return <p className={`stext ${className}`}>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">{words.map((word, index) => <span key={`${word}-${index}`} className="sw" style={{ "--p": (index / Math.max(words.length - 1, 1)).toFixed(3) } as React.CSSProperties}>{word}{" "}</span>)}</span>
  </p>;
}
