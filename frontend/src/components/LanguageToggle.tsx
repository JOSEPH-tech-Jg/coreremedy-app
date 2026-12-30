"use client";

import { useI18n } from "@/lib/i18n";

export default function LanguageToggle() {
  const { lang, setLang } = useI18n();

  return (
    <button
      onClick={() => setLang(lang === "en" ? "sw" : "en")}
      className="rounded-full border border-ink/20 px-3 py-1.5 text-xs font-bold text-ink/70 transition hover:border-primary hover:text-primary"
      aria-label="Toggle language / Badilisha lugha"
    >
      {lang === "en" ? "SW" : "EN"}
    </button>
  );
}
