import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";
import { EagleMark, LynxMark } from "./Emblems";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display text-xl font-bold">
            <LynxMark className="size-7 text-primary" /> <EagleMark className="size-7 text-primary" /> {BRAND.name}
          </div>
          <p className="mt-3 text-muted-foreground">{t(BRAND.location)}</p>
        </div>
        <FooterCol title={t({ sq: "Divizionet", en: "Divisions" })} links={[["Studio", "#studio"], ["Academy", "#academy"], ["Labs", "#labs"]]} />
        <FooterCol title={t({ sq: "Kompania", en: "Company" })} links={[[t({ sq: "Rreth nesh", en: "About" }), "#about"], [t({ sq: "Kontakt", en: "Contact" }), "#contact"]]} />
        <FooterCol title={t({ sq: "Na gjeni", en: "Find us" })} links={[["Email", `mailto:${BRAND.email}`], ["LinkedIn", BRAND.linkedin], ["GitHub", BRAND.github]]} />
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-10 text-sm text-muted-foreground sm:px-8">
        © {new Date().getFullYear()} {BRAND.name}
      </p>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">{title}</p>
      <ul className="mt-4 space-y-2">
        {links.map(([l, h]) => (
          <li key={l}>
            <a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="hover:underline">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
