import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FDF9F4",
        paper2: "#FAF7F2",
        ink: "#3A2B26",
        rose: "#9E5B68",
        blush: "#F2C6CE",
        sage: "#C9D9BE",
        butter: "#F7E3A8",
        peri: "#B8C5E2",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-instrument)", "ui-serif", "Georgia", "serif"],
        script: ["var(--font-pinyon)", "cursive"],
      },
      boxShadow: {
        card: "0 24px 60px rgba(59, 49, 46, 0.08)",
        soft: "0 10px 30px rgba(59, 49, 46, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
