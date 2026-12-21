"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function HashScroller() {
  const pathname = usePathname();
  const search = useSearchParams();

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [pathname, search]);

  return null;
}
