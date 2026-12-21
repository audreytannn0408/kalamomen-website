"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type ThemeContextValue = {
  themeId: string;
  setThemeId: (id: string) => void;
  chooseTheme: (id: string) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [themeId, setThemeId] = useState("");

  const chooseTheme = useCallback(
    (id: string) => {
      setThemeId(id);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const onHome = window.location.pathname === "/";
      router.push(`/?tema=${id}#format-order`, { scroll: false });
      if (onHome) {
        window.requestAnimationFrame(() => {
          document.getElementById("format-order")?.scrollIntoView({
            behavior: reduce ? "auto" : "smooth",
            block: "start",
          });
        });
      }
    },
    [router],
  );

  const value = useMemo(() => ({ themeId, setThemeId, chooseTheme }), [themeId, chooseTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used within ThemeProvider");
  return value;
}
