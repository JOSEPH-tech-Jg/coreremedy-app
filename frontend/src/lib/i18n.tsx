"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

export const LANGS = {
  en: "English",
  sw: "Kiswahili",
} as const;

export type Lang = keyof typeof LANGS;

const LOCALE_KEY = "coreremedy_locale";

type Dict = {
  "nav.mission": string;
  "nav.roots": string;
  "nav.how": string;
  "nav.demo": string;
  "nav.evidence": string;
  "nav.premium": string;
  "auth.signin": string;
  "auth.signout": string;
  "auth.myhub": string;
};

const strings: Record<Lang, Dict> = {
  en: {
    "nav.mission": "Our Mission",
    "nav.roots": "What We Solve",
    "nav.how": "How It Works",
    "nav.demo": "Try the Demo",
    "nav.evidence": "Evidence & Impact",
    "nav.premium": "Premium",
    "auth.signin": "Member sign in",
    "auth.signout": "Sign out",
    "auth.myhub": "My Hub",
  },
  sw: {
    "nav.mission": "Dhamira Yetu",
    "nav.roots": "Tunatatua Nini",
    "nav.how": "Inavyofanya Kazi",
    "nav.demo": "Jaribu Demo",
    "nav.evidence": "Ushahidi & Athari",
    "nav.premium": "Premium",
    "auth.signin": "Ingia kama mwanachama",
    "auth.signout": "Toka",
    "auth.myhub": "Kituo Changu",
  },
};

type I18nContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof Dict) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "en";
    return (localStorage.getItem(LOCALE_KEY) as Lang) ?? "en";
  });

  const setLang = useCallback((l: Lang) => {
    localStorage.setItem(LOCALE_KEY, l);
    document.documentElement.lang = l;
    setLangState(l);
  }, []);

  const t = useCallback(
    (key: keyof Dict) => strings[lang][key] ?? strings.en[key],
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
