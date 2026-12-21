"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { HashScroller } from "@/components/hash-scroller";
import { Navbar } from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-context";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isStandalone = pathname.startsWith("/u/") || pathname.startsWith("/studio");

  if (isStandalone) {
    return <>{children}</>;
  }

  return (
    <>
      <div className="garden-canvas pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="wash wash-blush" />
        <div className="wash wash-sage" />
        <div className="wash wash-sun" />
        <div className="wash wash-mist" />
        <div className="wash wash-rose" />
        <div className="paper-tooth" />
      </div>
      <ThemeProvider>
        <Suspense fallback={null}>
          <HashScroller />
        </Suspense>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </ThemeProvider>
    </>
  );
}
