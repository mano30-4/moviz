import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--color-bg) / <alpha-value>)",
        surface: "hsl(var(--color-surface) / <alpha-value>)",
        border: "hsl(var(--color-border) / <alpha-value>)",
        primary: "hsl(var(--color-primary) / <alpha-value>)",
        accent: "hsl(var(--color-accent) / <alpha-value>)",
        foreground: "hsl(var(--color-text) / <alpha-value>)",
        muted: "hsl(var(--color-text-muted) / <alpha-value>)",
      },
      borderRadius: {
        lg: "8px",
        xl: "12px",
        "2xl": "20px",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 18px 60px rgba(0,0,0,0.35)",
        accent: "0 12px 40px rgba(255, 159, 28, 0.18)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(155,93,229,0.2), transparent 30%), radial-gradient(circle at top right, rgba(255,159,28,0.16), transparent 25%)",
      },
      animation: {
        "slow-pulse": "slowPulse 6s ease-in-out infinite",
      },
      keyframes: {
        slowPulse: {
          "0%, 100%": { opacity: "0.7", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
