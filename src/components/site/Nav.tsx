import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";
import { LynxMark } from "./Emblems";

export const NAV = [
  { href: "#studio", label: { sq: "Studio", en: "Studio" } },
  { href: "#academy", label: { sq: "Academy", en: "Academy" } },
  { href: "#labs", label: { sq: "Labs", en: "Labs" } },
  { href: "#experience", label: { sq: "Eksperienca", en: "Experience" } },
  { href: "#about", label: { sq: "Rreth nesh", en: "About" } },
  { href: "#contact", label: { sq: "Kontakt", en: "Contact" } },
];

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex rounded-full border border-border p-0.5 text-sm" role="group" aria-label="Gjuha / Language">
      {(["sq", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-3 py-1 font-semibold uppercase transition-colors ${
            lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function ThemeSwitch() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    const wash = document.createElement("div");
    wash.className = `theme-wash ${next ? "theme-wash-dark" : "theme-wash-light"}`;
    document.body.appendChild(wash);
    window.setTimeout(() => wash.remove(), 950);
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Aktivizo dritë" : "Aktivizo errësirë"}
      aria-pressed={dark}
      className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

export function Nav() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const cta = { sq: "Fillo një projekt", en: "Start a project" };
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight">
          <LynxMark className="size-8 text-primary" title={BRAND.name} />
          {BRAND.name}
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-muted-foreground hover:text-foreground">
              {t(n.label)}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LangSwitch />
          <ThemeSwitch />
          <a href="#contact" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            {t(cta)}
          </a>
        </div>
        <button
          className="rounded-md p-2 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Mbyll menunë" : "Hap menunë"}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-border py-3.5 text-lg font-medium">
              {t(n.label)}
            </a>
          ))}
          <div className="mt-5 flex items-center justify-between gap-3">
            <LangSwitch />
            <ThemeSwitch />
            <a href="#contact" onClick={() => setOpen(false)} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
              {t(cta)}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
