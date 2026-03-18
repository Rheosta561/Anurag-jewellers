"use client";

import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const labels = {
  light: "Light Luxury",
  dark: "Dark Royal",
  rose: "Rose Gold"
};

export default function ThemeToggle() {
  const { theme, setTheme, themes } = useTheme();

  return (
    <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 p-1 text-xs backdrop-blur">
      {themes.map((item) => (
        <button
          key={item}
          onClick={() => setTheme(item)}
          className={`relative rounded-full px-3 py-1 font-medium transition ${
            theme === item ? "text-dark" : "text-[color:var(--muted)]"
          }`}
          aria-label={`Switch to ${labels[item]}`}
        >
          {theme === item && (
            <motion.span
              layoutId="theme-pill"
              className="absolute inset-0 rounded-full bg-white"
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
            />
          )}
          <span className="relative z-10">{labels[item]}</span>
        </button>
      ))}
    </div>
  );
}
