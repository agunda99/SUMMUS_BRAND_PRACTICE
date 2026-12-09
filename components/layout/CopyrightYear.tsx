"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Shows the current year without breaking static builds: the server uses `fallback`, the browser uses today's date. */
export function CopyrightYear({ fallback }: { fallback: number }) {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => fallback);
  return <>{year}</>;
}
