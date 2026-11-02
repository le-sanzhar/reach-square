"use client";
import { createContext, useContext, useMemo } from "react";
import { makeT, DEFAULT_LANG } from "../lib/i18n";

const LangContext = createContext(DEFAULT_LANG);

export default function I18nProvider({ lang, children }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useT() {
  const lang = useContext(LangContext);
  return useMemo(() => makeT(lang), [lang]);
}
