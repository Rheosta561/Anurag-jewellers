"use client";

import { motion } from "framer-motion";
import View3DButton from "./View3DButton";

export default function JewelryCard({ title, description, tag, view3dType, productId }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="glass animated-border sparkle relative flex h-full flex-col gap-4 rounded-3xl p-6"
    >
      <span className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">{tag}</span>
      <h3 className="font-serif text-2xl text-[color:var(--text)]">{title}</h3>
      <p className="text-sm text-[color:var(--muted)]">{description}</p>
      <div className="mt-auto h-px w-full bg-gradient-to-r from-gold-500/70 to-transparent" />
      {view3dType && <View3DButton type={view3dType} productId={productId} />}
    </motion.div>
  );
}
