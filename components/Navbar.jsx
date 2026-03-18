"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useT } from "./LanguageProvider";

export default function Navbar() {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/5 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-xl font-serif text-[color:var(--text)]">
            Anurag Jewellers
          </Link>
          <span className="h-px w-10 bg-gradient-to-r from-gold-500 to-transparent" />
        </div>
        <div className="hidden items-center gap-6 text-sm text-[color:var(--muted)] md:flex">
          <Link href="/#featured" className="transition hover:text-[color:var(--text)]">
            {t("navCollection")}
          </Link>
          <Link href="/#craft" className="transition hover:text-[color:var(--text)]">
            {t("navCraft")}
          </Link>
          <Link href="/#reviews" className="transition hover:text-[color:var(--text)]">
            {t("navReviews")}
          </Link>
          <Link href="/#gold" className="transition hover:text-[color:var(--text)]">
            {t("navGold")}
          </Link>
          <Link href="/#gallery" className="transition hover:text-[color:var(--text)]">
            {t("navGallery")}
          </Link>
          <Link href="/#order" className="transition hover:text-[color:var(--text)]">
            {t("navOrder")}
          </Link>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle />
          <ThemeToggle />
        </div>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-[color:var(--text)]"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          Menu
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-white/5 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-5 text-sm text-[color:var(--muted)]">
            <Link
              href="/#featured"
              className="transition hover:text-[color:var(--text)]"
              onClick={() => setOpen(false)}
            >
              {t("navCollection")}
            </Link>
            <Link
              href="/#craft"
              className="transition hover:text-[color:var(--text)]"
              onClick={() => setOpen(false)}
            >
              {t("navCraft")}
            </Link>
            <Link
              href="/#reviews"
              className="transition hover:text-[color:var(--text)]"
              onClick={() => setOpen(false)}
            >
              {t("navReviews")}
            </Link>
            <Link
              href="/#gold"
              className="transition hover:text-[color:var(--text)]"
              onClick={() => setOpen(false)}
            >
              {t("navGold")}
            </Link>
            <Link
              href="/#gallery"
              className="transition hover:text-[color:var(--text)]"
              onClick={() => setOpen(false)}
            >
              {t("navGallery")}
            </Link>
            <Link
              href="/#order"
              className="transition hover:text-[color:var(--text)]"
              onClick={() => setOpen(false)}
            >
              {t("navOrder")}
            </Link>
            <div className="mt-2 flex flex-col gap-3">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
