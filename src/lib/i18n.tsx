import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "sq" | "en";
export type L = Record<Lang, string>;

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "sq",
  setLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("sq");
  useEffect(() => {
    const saved = window.localStorage.getItem("lang");
    if (saved === "en" || saved === "sq") setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("lang", l);
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  return { ...ctx, t: (v: L) => v[ctx.lang] };
}
