"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useT } from "./LanguageProvider";

export default function OfferPopup() {
  const t = useT();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem("aj-offer-dismissed");
    if (dismissed) return;
    const timer = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    setOpen(false);
    localStorage.setItem("aj-offer-dismissed", "1");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center bg-black/60 px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="glass animated-border w-full max-w-lg rounded-3xl p-8 text-center"
            initial={{ y: 30, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
              {t("offerTag")}
            </span>
            <h3 className="mt-4 font-serif text-3xl text-[color:var(--text)]">
              {t("offerTitle")}
            </h3>
            <p className="mt-3 text-[color:var(--muted)]">{t("offerBody")}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={close}
                className="rounded-full bg-gold-gradient px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-dark shadow-glow"
              >
                {t("offerButton")}
              </button>
              <button
                onClick={close}
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs uppercase tracking-[0.3em] text-[color:var(--text)]"
              >
                {t("offerDismiss")}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
