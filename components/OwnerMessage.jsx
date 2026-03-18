"use client";

import Image from "next/image";
import { useT } from "./LanguageProvider";

export default function OwnerMessage() {
  const t = useT();
  return (
    <div className="glass animated-border rounded-3xl p-8 md:p-12">
      <div className="grid gap-8 md:grid-cols-[200px_1fr] md:items-center">
        <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-full border border-white/40 shadow-soft md:mx-0 md:h-52 md:w-52">
          <Image src="/owner.svg" alt="Founder" fill className="object-cover" />
        </div>
        <div className="space-y-5">
          <p className="font-serif text-2xl leading-relaxed text-[color:var(--text)]">
            “{t("ownerQuote")}”
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl text-[color:var(--text)]">{t("ownerName")}</span>
              <span className="h-px w-10 bg-gradient-to-r from-gold-500 to-transparent" />
              <span className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">
                {t("ownerRole")}
              </span>
            </div>
            <span className="rounded-full border border-gold-500/30 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-gold-500">
              Anurag Jewellers
            </span>
          </div>
          <p className="text-sm text-[color:var(--muted)]">
            {t("ownerLegacy")}
          </p>
        </div>
      </div>
    </div>
  );
}
