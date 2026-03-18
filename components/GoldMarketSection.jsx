"use client";

import { useEffect, useRef, useState } from "react";
import FadeIn from "./FadeIn";
import { useT } from "./LanguageProvider";

export default function GoldMarketSection() {
  const t = useT();
  const widgetRef = useRef(null);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const updateTheme = () => {
      const current = document.documentElement.dataset.theme || "light";
      setTheme(current);
    };
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!widgetRef.current) return;

    widgetRef.current.innerHTML = "";
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js";
    script.type = "text/javascript";
    script.async = true;
    const isDark = theme === "dark";
    script.innerHTML = JSON.stringify({
      symbols: [["Gold", "FX_IDC:XAUINR|1D"]],
      chartOnly: false,
      width: "100%",
      height: "100%",
      locale: "en",
      colorTheme: isDark ? "dark" : "light",
      autosize: true,
      showVolume: false,
      showMA: false,
      hideDateRanges: false,
      hideMarketStatus: false,
      hideSymbolLogo: false,
      scalePosition: "right",
      scaleMode: "Normal",
      fontFamily: "Inter, sans-serif",
      fontSize: "12",
      noTimeScale: false,
      valuesTracking: "1",
      changeMode: "price-and-percent",
      chartType: "area",
      lineWidth: 2,
      lineType: 0,
      topColor: "rgba(212, 175, 55, 0.3)",
      bottomColor: "rgba(212, 175, 55, 0.0)",
      lineColor: "rgba(212, 175, 55, 1)",
      backgroundColor: "rgba(0,0,0,0)",
      gridLineColor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)",
      textColor: isDark ? "rgba(255,255,255,0.75)" : "rgba(15,15,15,0.75)",
      widgetFontColor: isDark ? "rgba(255,255,255,0.75)" : "rgba(15,15,15,0.75)"
    });
    widgetRef.current.appendChild(script);
  }, [theme]);

  return (
    <section id="gold" className="px-6 py-20">
      <div className="mx-auto w-full max-w-6xl grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeIn>
          <div className="space-y-5">
            <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
              {t("goldTag")}
            </span>
            <h2 className="font-serif text-3xl text-[color:var(--text)] md:text-4xl">
              {t("goldTitle")}
            </h2>
            <p className="text-[color:var(--muted)]">{t("goldBody")}</p>

            <div className="glass animated-border rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                    {t("goldPriceLabel")}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-[color:var(--text)]">
                    {t("goldPriceValue")}
                  </p>
                  <p className="text-xs text-[color:var(--muted)]">{t("goldPriceNote")}</p>
                </div>
                <span className="rounded-full border border-gold-500/40 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-gold-500">
                  XAU/INR
                </span>
              </div>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-gold-500/60 to-transparent" />
              <div className="mt-4 space-y-2">
                <p className="text-sm uppercase tracking-[0.35em] text-[color:var(--muted)]">
                  {t("goldSignalTitle")}
                </p>
                <p className="text-lg text-[color:var(--text)]">{t("goldSignalHint")}</p>
                <p className="text-xs text-[color:var(--muted)]">{t("goldSignalNote")}</p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="glass animated-border rounded-3xl p-3 md:p-4">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <div
                ref={widgetRef}
                className="tradingview-widget-container h-full w-full"
                aria-label="Live gold price chart"
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
