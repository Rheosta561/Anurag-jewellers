"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useT } from "./LanguageProvider";

export default function Reviews() {
  const t = useT();
  const [index, setIndex] = useState(0);
  const reviews = [
    {
      name: t("review1Name"),
      rating: 5,
      text: t("review1Text")
    },
    {
      name: t("review2Name"),
      rating: 5,
      text: t("review2Text")
    },
    {
      name: t("review3Name"),
      rating: 5,
      text: t("review3Text")
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="glass animated-border rounded-3xl p-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="flex flex-col gap-4"
        >
          <div className="flex items-center gap-2 text-gold-500">
            {Array.from({ length: reviews[index].rating }).map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>
          <p className="text-lg text-[color:var(--text)] opacity-80">“{reviews[index].text}”</p>
          <span className="text-sm uppercase tracking-[0.25em] text-[color:var(--muted)]">
            {reviews[index].name}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
