"use client";

import { useRouter } from "next/navigation";
import { useT } from "./LanguageProvider";

export default function View3DButton({ type, productId }) {
  const router = useRouter();
  const t = useT();

  return (
    <button
      onClick={() => router.push(`/view-3d?type=${type}&product=${productId || type}`)}
      className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-gold-500 transition hover:scale-[1.02]"
    >
      {t("view3dButton")}
    </button>
  );
}
