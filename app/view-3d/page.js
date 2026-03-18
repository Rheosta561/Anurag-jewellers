"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import FadeIn from "../../components/FadeIn";
import Product3DViewer from "../../components/Product3DViewer";
import { useT } from "../../components/LanguageProvider";

export default function View3DPage() {
  const params = useSearchParams();
  const t = useT();
  const initialType = params.get("type") || "necklace";
  const initialProduct = params.get("product") || initialType;
  const [type, setType] = useState(initialType);
  const [productId, setProductId] = useState(initialProduct);

  const catalog = useMemo(
    () => ({
      "featured-ring": {
        id: "featured-ring",
        type: "ring",
        label: t("featured1Title"),
        color: "#d4af37",
        accent: "#f4e7c0",
        description: t("product3dRingDescription")
      },
      "featured-necklace": {
        id: "featured-necklace",
        type: "necklace",
        label: t("featured2Title"),
        color: "#d7b14f",
        accent: "#b76e79",
        description: t("product3dNecklaceDescription")
      },
      "featured-bracelet": {
        id: "featured-bracelet",
        type: "bracelet",
        label: t("featured3Title"),
        color: "#b76e79",
        accent: "#f2d8dd",
        description: t("product3dBraceletDescription")
      },
      "aurora-gold-ring": {
        id: "aurora-gold-ring",
        type: "ring",
        label: t("productRing1Name"),
        color: "#d4af37",
        accent: "#fff0cf",
        description: t("productRing1Desc")
      },
      "celestial-halo": {
        id: "celestial-halo",
        type: "ring",
        label: t("productRing2Name"),
        color: "#e3c77d",
        accent: "#ffffff",
        description: t("productRing2Desc")
      },
      "regal-heritage-band": {
        id: "regal-heritage-band",
        type: "ring",
        label: t("productRing3Name"),
        color: "#c5a227",
        accent: "#f6e8bc",
        description: t("productRing3Desc")
      },
      "luminance-necklace": {
        id: "luminance-necklace",
        type: "necklace",
        label: t("productNeck1Name"),
        color: "#d4af37",
        accent: "#fff5db",
        description: t("productNeck1Desc")
      },
      "rose-cascade": {
        id: "rose-cascade",
        type: "necklace",
        label: t("productNeck2Name"),
        color: "#b76e79",
        accent: "#f5d5da",
        description: t("productNeck2Desc")
      },
      "royal-crest": {
        id: "royal-crest",
        type: "necklace",
        label: t("productNeck3Name"),
        color: "#c9a64b",
        accent: "#fff0cc",
        description: t("productNeck3Desc")
      },
      "heirloom-bridal-set": {
        id: "heirloom-bridal-set",
        type: "bracelet",
        label: t("productBridal1Name"),
        color: "#d4af37",
        accent: "#f8e6c7",
        description: t("productBridal1Desc")
      },
      "eternal-radiance": {
        id: "eternal-radiance",
        type: "bracelet",
        label: t("productBridal2Name"),
        color: "#ecd5ba",
        accent: "#fff4e2",
        description: t("productBridal2Desc")
      },
      "vows-of-gold": {
        id: "vows-of-gold",
        type: "bracelet",
        label: t("productBridal3Name"),
        color: "#c5a227",
        accent: "#f0de9d",
        description: t("productBridal3Desc")
      }
    }),
    [t]
  );

  const groups = useMemo(
    () => [
      {
        key: "ring",
        label: t("view3dRing"),
        fallbackProduct: "featured-ring",
        items: ["featured-ring", "aurora-gold-ring", "celestial-halo", "regal-heritage-band"]
      },
      {
        key: "necklace",
        label: t("view3dNecklace"),
        fallbackProduct: "featured-necklace",
        items: ["featured-necklace", "luminance-necklace", "rose-cascade", "royal-crest"]
      },
      {
        key: "bracelet",
        label: t("view3dBracelet"),
        fallbackProduct: "featured-bracelet",
        items: ["featured-bracelet", "heirloom-bridal-set", "eternal-radiance", "vows-of-gold"]
      }
    ],
    [t]
  );

  const currentGroup = groups.find((group) => group.key === type) || groups[0];
  const currentProduct = catalog[productId] || catalog[currentGroup.fallbackProduct];

  return (
    <main className="px-6 py-20">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        <FadeIn>
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
              {t("view3dTag")}
            </span>
            <h1 className="font-serif text-4xl text-[color:var(--text)] md:text-5xl">
              {t("view3dTitle")}
            </h1>
            <p className="max-w-3xl text-[color:var(--muted)]">{t("view3dBody")}</p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="flex flex-wrap items-center gap-3">
            {groups.map((group) => (
              <button
                key={group.key}
                onClick={() => {
                  setType(group.key);
                  setProductId(group.fallbackProduct);
                }}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
                  type === group.key
                    ? "border-gold-500/60 bg-white/10 text-[color:var(--text)]"
                    : "border-white/10 bg-white/5 text-[color:var(--muted)]"
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <FadeIn>
            <Product3DViewer product={currentProduct} />
          </FadeIn>

          <FadeIn>
            <div className="glass animated-border flex h-full flex-col justify-between rounded-3xl p-8">
              <div className="space-y-5">
                <div>
                  <span className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">
                    {t("view3dSelectedLabel")}
                  </span>
                  <h2 className="mt-2 font-serif text-3xl text-[color:var(--text)]">
                    {currentProduct.label}
                  </h2>
                </div>
                <p className="text-[color:var(--muted)]">{currentProduct.description}</p>
                <div className="grid gap-3">
                  <span className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">
                    {t("view3dVariantsLabel")}
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {currentGroup.items.map((id) => (
                      <button
                        key={id}
                        onClick={() => setProductId(id)}
                        className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.25em] transition ${
                          currentProduct.id === id
                            ? "border-gold-500/60 bg-white/10 text-[color:var(--text)]"
                            : "border-white/10 bg-white/5 text-[color:var(--muted)]"
                        }`}
                      >
                        {catalog[id].label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-[color:var(--muted)]">
                <h3 className="font-serif text-xl text-[color:var(--text)]">
                  {t("view3dHelpTitle")}
                </h3>
                <ul className="mt-4 list-disc space-y-2 pl-5">
                  <li>{t("view3dHelp1")}</li>
                  <li>{t("view3dHelp2")}</li>
                  <li>{t("view3dHelp3")}</li>
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </main>
  );
}
