import type { ReactNode } from "react";
interface Props { children: ReactNode; className?: string; }
export function Container({ children, className="" }: Props) {
  return <div className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 ${className}`}>{children}</div>;
}
