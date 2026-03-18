"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useT } from "./LanguageProvider";

const initialState = {
  name: "",
  phone: "",
  jewelryType: "Gold Ring",
  message: ""
};

export default function OrderForm() {
  const t = useT();
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState("idle");
  const [toast, setToast] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name || !form.phone) {
      setStatus("error");
      return;
    }
    setStatus("loading");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error("Failed");

      setForm(initialState);
      setStatus("success");
      setToast(true);
      setTimeout(() => setToast(false), 3000);
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="glass animated-border rounded-3xl p-8">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid gap-2">
          <label className="text-sm text-[color:var(--muted)]">{t("formName")}</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-[color:var(--text)] placeholder:text-[color:var(--muted)] focus:outline-none focus:ring-2 focus:ring-gold-500"
            placeholder={t("formNamePlaceholder")}
            required
          />
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-[color:var(--muted)]">{t("formPhone")}</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-[color:var(--text)] placeholder:text-[color:var(--muted)] focus:outline-none focus:ring-2 focus:ring-gold-500"
            placeholder={t("formPhonePlaceholder")}
            required
          />
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-[color:var(--muted)]">{t("formType")}</label>
          <select
            name="jewelryType"
            value={form.jewelryType}
            onChange={handleChange}
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-[color:var(--text)] focus:outline-none focus:ring-2 focus:ring-gold-500"
          >
            <option className="text-black">Gold Ring</option>
            <option className="text-black">Diamond Necklace</option>
            <option className="text-black">Bridal Set</option>
            <option className="text-black">Custom Design</option>
          </select>
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-[color:var(--muted)]">{t("formMessage")}</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            className="min-h-[120px] rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-[color:var(--text)] placeholder:text-[color:var(--muted)] focus:outline-none focus:ring-2 focus:ring-gold-500"
            placeholder={t("formMessagePlaceholder")}
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="mt-2 rounded-full bg-gold-gradient px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-dark shadow-glow"
          type="submit"
          disabled={status === "loading"}
        >
          {status === "loading" ? t("formSending") : t("formSubmit")}
        </motion.button>
        {status === "error" && (
          <p className="text-sm text-red-300">
            {t("formError")}
          </p>
        )}
      </form>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="mt-6 rounded-2xl border border-gold-500/40 bg-white/10 px-4 py-3 text-sm text-[color:var(--text)]"
          >
            {t("formSuccess")}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
