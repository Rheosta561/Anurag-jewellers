"use client";

import { useLanguage, useT } from "./LanguageProvider";

export default function LanguageToggle() {
  const { lang, setLang, languages } = useLanguage();
  const t = useT();

  return (
    <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs text-[color:var(--muted)] backdrop-blur">
      <span className="uppercase tracking-[0.25em]">{t("langLabel")}</span>
      <select
        value={lang}
        onChange={(event) => setLang(event.target.value)}
        className="bg-transparent text-[color:var(--text)] focus:outline-none"
        aria-label="Select language"
      >
        {languages.map((language) => (
          <option key={language.code} value={language.code} className="text-black">
            {language.label}
          </option>
        ))}
      </select>
    </div>
  );
}
