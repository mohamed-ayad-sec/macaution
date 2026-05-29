import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sauge: {
          bg: "#F1ECDF",
          surface: "#FAF7F0",
          card: "#FFFFFF",
          ink: "#1F3D2E",
          "ink-soft": "#52614F",
          "ink-faint": "rgba(31,61,46,0.55)",
          sage: "#8FA68E",
          "sage-deep": "#5A7256",
          "sage-soft": "#D9DFD2",
          accent: "#C87A4A",
          "accent-soft": "#F2D9C8",
          line: "rgba(31,61,46,0.10)",
          "line-soft": "rgba(31,61,46,0.06)",
        },
      },
      fontFamily: {
        display: ["var(--font-newsreader)", "Georgia", "serif"],
        body: ["var(--font-geist)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
