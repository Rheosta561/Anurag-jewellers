"use client";

import { useT } from "./LanguageProvider";

export default function Footer() {
  const t = useT();

  return (
    <footer className="border-t border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <h3 className="font-serif text-2xl text-[color:var(--text)]">Anurag Jewellers</h3>
            <p className="text-sm text-[color:var(--muted)]">{t("footerTagline")}</p>
          </div>
          <div className="space-y-2 text-sm text-[color:var(--muted)]">
            <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
              {t("footerVisit")}
            </p>
            <p>{t("mapAddress")}</p>
            <p>{t("mapPhone")}</p>
            <p>{t("mapHours")}</p>
          </div>
          <div className="space-y-2 text-sm text-[color:var(--muted)]">
            <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
              {t("footerConnect")}
            </p>
            <p>{t("footerAppointments")}</p>
            <p>{t("footerEmail")}</p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 text-xs text-[color:var(--muted)]">
          <span>{t("footerRights")}</span>
          <span>{t("footerCrafted")}</span>
        </div>
      </div>
    </footer>
  );
}
