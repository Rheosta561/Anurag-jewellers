"use client";

import { useT } from "./LanguageProvider";

export default function MapSection() {
  const t = useT();
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="glass animated-border overflow-hidden rounded-3xl">
        <iframe
          title="Anurag Jewellers Location"
          src="https://www.google.com/maps?q=130/31%2C%201st%20Floor%2C%20Katra%20Mashroo%2C%20Dariba%20Kalann%2C%20Chandni%20Chowk%2C%20Delhi%20110006&output=embed"
          className="h-[320px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="glass animated-border rounded-3xl p-6 text-sm text-[color:var(--muted)]">
        <h3 className="font-serif text-2xl text-[color:var(--text)]">{t("mapVisit")}</h3>
        <p className="mt-3">{t("mapAddress")}</p>
        <p className="mt-2">{t("mapPhone")}</p>
        <p className="mt-2">{t("mapHours")}</p>
        <div className="mt-6 h-px w-full bg-gradient-to-r from-gold-500/60 to-transparent" />
        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
          {t("mapAppointments")}
        </p>
      </div>
    </div>
  );
}
