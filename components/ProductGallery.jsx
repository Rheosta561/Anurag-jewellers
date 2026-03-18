"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";
import { useT } from "./LanguageProvider";
import View3DButton from "./View3DButton";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

export default function ProductGallery() {
  const t = useT();
  const categories = [
    {
      title: t("categoryRings"),
      description: t("categoryRingsDesc"),
      products: [
        {
          id: "aurora-gold-ring",
          name: t("productRing1Name"),
          price: 48000,
          discount: 12,
          image: "/images/ring.png",
          description: t("productRing1Desc"),
          type: "ring"
        },
        {
          id: "celestial-halo",
          name: t("productRing2Name"),
          price: 62000,
          discount: 8,
          image: "/images/ring.png",
          description: t("productRing2Desc"),
          type: "ring"
        },
        {
          id: "regal-heritage-band",
          name: t("productRing3Name"),
          price: 54000,
          discount: 10,
          image: "/images/ring.png",
          description: t("productRing3Desc"),
          type: "ring"
        }
      ]
    },
    {
      title: t("categoryNecklaces"),
      description: t("categoryNecklacesDesc"),
      products: [
        {
          id: "luminance-necklace",
          name: t("productNeck1Name"),
          price: 98000,
          discount: 15,
          image: "/images/necklace.png",
          description: t("productNeck1Desc"),
          type: "necklace"
        },
        {
          id: "rose-cascade",
          name: t("productNeck2Name"),
          price: 86000,
          discount: 10,
          image: "/images/necklace.png",
          description: t("productNeck2Desc"),
          type: "necklace"
        },
        {
          id: "royal-crest",
          name: t("productNeck3Name"),
          price: 112000,
          discount: 18,
          image: "/images/necklace.png",
          description: t("productNeck3Desc"),
          type: "necklace"
        }
      ]
    },
    {
      title: t("categoryBridal"),
      description: t("categoryBridalDesc"),
      products: [
        {
          id: "heirloom-bridal-set",
          name: t("productBridal1Name"),
          price: 168000,
          discount: 14,
          image: "/images/bracelet.png",
          description: t("productBridal1Desc"),
          type: "bracelet"
        },
        {
          id: "eternal-radiance",
          name: t("productBridal2Name"),
          price: 152000,
          discount: 12,
          image: "/images/bracelet.png",
          description: t("productBridal2Desc"),
          type: "bracelet"
        },
        {
          id: "vows-of-gold",
          name: t("productBridal3Name"),
          price: 140000,
          discount: 10,
          image: "/images/bracelet.png",
          description: t("productBridal3Desc"),
          type: "bracelet"
        }
      ]
    }
  ];

  return (
    <div className="space-y-12">
      {categories.map((category) => (
        <FadeIn key={category.title}>
          <div className="space-y-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
                {category.title}
              </span>
              <h3 className="font-serif text-2xl text-[color:var(--text)] md:text-3xl">
                {category.description}
              </h3>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {category.products.map((product) => {
                const discountedPrice = Math.round(
                  product.price - (product.price * product.discount) / 100
                );

                return (
                  <div
                    key={product.name}
                    className="glass animated-border sparkle rounded-3xl p-4"
                  >
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={520}
                        height={520}
                        className="h-48 w-full object-cover"
                      />
                      <span className="absolute right-3 top-3 rounded-full bg-gold-gradient px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-dark shadow-glow">
                        {product.discount}
                        {t("discountLabel")}
                      </span>
                    </div>
                    <div className="mt-4 space-y-2">
                      <h4 className="font-serif text-xl text-[color:var(--text)]">
                        {product.name}
                      </h4>
                      <p className="text-sm text-[color:var(--muted)]">
                        {product.description}
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-semibold text-[color:var(--text)]">
                          {formatPrice(discountedPrice)}
                        </span>
                        <span className="text-sm text-[color:var(--muted)] line-through">
                          {formatPrice(product.price)}
                        </span>
                      </div>
                      <View3DButton type={product.type} productId={product.id} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
