import { motion } from "framer-motion";
import { Moon, SunMedium } from "lucide-react";
import { useEffect, useState } from "react";

export function AnimatedThemeToggler() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextValue = !isDark;
    setIsDark(nextValue);
    document.documentElement.classList.toggle("dark", nextValue);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="relative flex h-11 w-20 items-center rounded-full border border-white/10 bg-white/5 px-1.5 transition hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="absolute left-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent to-primary text-white shadow-lg"
        animate={{ x: isDark ? 36 : 0, rotate: isDark ? 180 : 0 }}
      >
        {isDark ? <Moon className="h-4 w-4" /> : <SunMedium className="h-4 w-4" />}
      </motion.span>
      <span className="sr-only">{isDark ? "Switch to light theme" : "Switch to dark theme"}</span>
    </button>
  );
}
