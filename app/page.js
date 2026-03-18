"use client";

import Hero3D from "../components/Hero3D";
import JewelryCard from "../components/JewelryCard";
import Reviews from "../components/Reviews";
import OwnerMessage from "../components/OwnerMessage";
import OrderForm from "../components/OrderForm";
import MapSection from "../components/MapSection";
import FadeIn from "../components/FadeIn";
import ProductGallery from "../components/ProductGallery";
import { useT } from "../components/LanguageProvider";
import GoldMarketSection from "../components/GoldMarketSection";

export default function HomePage() {
  const t = useT();
  const featured = [
    {
      title: t("featured1Title"),
      description: t("featured1Desc"),
      tag: t("featured1Tag"),
      view3dType: "ring",
      productId: "featured-ring"
    },
    {
      title: t("featured2Title"),
      description: t("featured2Desc"),
      tag: t("featured2Tag"),
      view3dType: "necklace",
      productId: "featured-necklace"
    },
    {
      title: t("featured3Title"),
      description: t("featured3Desc"),
      tag: t("featured3Tag"),
      view3dType: "bracelet",
      productId: "featured-bracelet"
    }
  ];

  const reasons = [
    {
      title: t("reason1Title"),
      text: t("reason1Text")
    },
    {
      title: t("reason2Title"),
      text: t("reason2Text")
    },
    {
      title: t("reason3Title"),
      text: t("reason3Text")
    }
  ];

  return (
    <main className="relative overflow-hidden">
      <section className="relative min-h-[85vh] overflow-hidden px-6 pb-20 pt-20">
        <Hero3D />
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
          <FadeIn>
            <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
              {t("heroTag")}
            </span>
          </FadeIn>
          <FadeIn>
            <h1 className="max-w-3xl font-serif text-4xl leading-tight text-[color:var(--text)] md:text-6xl">
              {t("heroTitleLead")}
              <span className="gold-text">{t("heroTitleAccent")}</span>
              {t("heroTitleTail")}
            </h1>
          </FadeIn>
          <FadeIn>
            <p className="max-w-2xl text-lg text-[color:var(--muted)]">
              {t("heroBody")}
            </p>
          </FadeIn>
          <FadeIn>
            <a
              href="#featured"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-gold-gradient px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-dark shadow-glow transition hover:scale-[1.02]"
            >
              {t("heroCta")}
            </a>
          </FadeIn>
        </div>
      </section>

      <section id="featured" className="px-6 py-20">
        <div className="mx-auto w-full max-w-6xl space-y-12">
          <FadeIn>
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
                {t("featuredTag")}
              </span>
              <h2 className="font-serif text-3xl text-[color:var(--text)] md:text-4xl">
                {t("featuredTitle")}
              </h2>
            </div>
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((item) => (
              <FadeIn key={item.title}>
                <JewelryCard {...item} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <GoldMarketSection />

      <section id="gallery" className="px-6 pb-20">
        <div className="mx-auto w-full max-w-6xl space-y-8">
          <FadeIn>
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
                {t("galleryTag")}
              </span>
              <h2 className="font-serif text-3xl text-[color:var(--text)] md:text-4xl">
                {t("galleryTitle")}
              </h2>
            </div>
          </FadeIn>
          <ProductGallery />
        </div>
      </section>

      <section id="craft" className="px-6 py-20">
        <div className="mx-auto w-full max-w-6xl space-y-10">
          <FadeIn>
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
                {t("craftTag")}
              </span>
              <h2 className="font-serif text-3xl text-[color:var(--text)] md:text-4xl">
                {t("craftTitle")}
              </h2>
            </div>
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-3">
            {reasons.map((item) => (
              <FadeIn key={item.title}>
                <div className="glass animated-border rounded-3xl p-6">
                  <h3 className="font-serif text-2xl text-[color:var(--text)]">{item.title}</h3>
                  <p className="mt-3 text-sm text-[color:var(--muted)]">{item.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="px-6 py-20">
        <div className="mx-auto w-full max-w-6xl grid gap-10 lg:grid-cols-[1fr_1fr]">
          <FadeIn>
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
                {t("reviewTag")}
              </span>
              <h2 className="font-serif text-3xl text-[color:var(--text)] md:text-4xl">
                {t("reviewTitle")}
              </h2>
              <p className="text-[color:var(--muted)]">{t("reviewBody")}</p>
            </div>
          </FadeIn>
          <FadeIn>
            <Reviews />
          </FadeIn>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto w-full max-w-6xl">
          <FadeIn>
            <OwnerMessage />
          </FadeIn>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto w-full max-w-6xl space-y-8">
          <FadeIn>
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
                {t("findTag")}
              </span>
              <h2 className="font-serif text-3xl text-[color:var(--text)] md:text-4xl">
                {t("findTitle")}
              </h2>
            </div>
          </FadeIn>
          <FadeIn>
            <MapSection />
          </FadeIn>
        </div>
      </section>

      <section id="order" className="px-6 py-20">
        <div className="mx-auto w-full max-w-6xl grid gap-10 lg:grid-cols-[1fr_1fr]">
          <FadeIn>
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
                {t("orderTag")}
              </span>
              <h2 className="font-serif text-3xl text-[color:var(--text)] md:text-4xl">
                {t("orderTitle")}
              </h2>
              <p className="text-[color:var(--muted)]">{t("orderBody")}</p>
            </div>
          </FadeIn>
          <FadeIn>
            <OrderForm />
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
