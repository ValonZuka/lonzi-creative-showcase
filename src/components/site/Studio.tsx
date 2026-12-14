import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";
import { STUDIO, STUDIO_KINDS, type StudioKind } from "@/lib/projects";
import { LynxMark } from "./Emblems";
import { Section, SectionHead, Tag } from "./ui";

export function Studio() {
  const { t } = useLang();
  const [kind, setKind] = useState<StudioKind | "all">("all");
  const list = STUDIO.filter((p) => kind === "all" || p.kind === kind);
  const services = [
    { sq: "Uebfaqe biznesi", en: "Business websites" },
    { sq: "Aplikacione web", en: "Web applications" },
    { sq: "Sisteme POS & inventari", en: "POS & inventory systems" },
    { sq: "API & integrime", en: "APIs & integrations" },
    { sq: "Vendosje në cloud", en: "Cloud deployment" },
  ];
  return (
    <Section id="studio" mood="tech">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHead
          eyebrow="Studio"
          title={t({ sq: "Uebfaqe dhe softuer që biznesi juaj e përdor çdo ditë", en: "Websites and software your business uses every day" })}
          sub={t({
            sq: `${BRAND.websitesDelivered} uebfaqe të dorëzuara për klientë në ndërtimtari, shëndetësi, shërbime ligjore, automjete, hoteleri dhe tregti. Më poshtë: një përzgjedhje e punëve që mund t'i shfaqim.`,
            en: `${BRAND.websitesDelivered} websites delivered for clients in construction, healthcare, legal, automotive, hospitality and retail. Below: a selection of work we can show.`,
          })}
        />
        <LynxMark className="hidden size-24 shrink-0 text-primary lg:block" />
      </div>
      <ul className="mt-8 flex flex-wrap gap-2">
        {services.map((s) => (
          <li key={s.en} className="rounded-full bg-secondary px-4 py-2 text-sm font-medium">
            {t(s)}
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label={t({ sq: "Filtro", en: "Filter" })}>
        {STUDIO_KINDS.map((k) => (
          <button
            key={k.id}
            onClick={() => setKind(k.id)}
            aria-pressed={kind === k.id}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              kind === k.id ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground"
            }`}
          >
            {t(k.label)}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {list.map((p) => {
          const inner = (
            <>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted">
                <img src={p.image} alt={`${p.title}`} loading="lazy" width={1200} height={750} className="studio-project-image size-full object-cover" />
                {p.note && (
                  <span className="absolute right-3 top-3 rounded-full bg-background px-3 py-1 text-xs font-semibold">{t(p.note)}</span>
                )}
              </div>
              <div className="pt-5">
                <p className="text-sm font-semibold text-accent-brand">{t(p.sector)}</p>
                <h3 className="mt-1 flex items-center gap-2 font-display text-xl font-bold">
                  {p.title}
                  {p.href && <ArrowUpRight className="size-5 text-muted-foreground" />}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{t(p.blurb)}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
              </div>
            </>
          );
          return p.href ? (
            <a key={p.title} href={p.href} target="_blank" rel="noreferrer" className="group block rounded-xl">
              {inner}
            </a>
          ) : (
            <div key={p.title}>{inner}</div>
          );
        })}
      </div>
      <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-dashed border-border bg-secondary/50 px-5 py-4">
        <div>
          <p className="font-display text-lg font-bold">{t({ sq: "Dhe shumë të tjera", en: "And many more" })}</p>
          <p className="text-sm text-muted-foreground">{t({ sq: "Zgjidhje të personalizuara sipas industrisë dhe mënyrës së punës.", en: "Custom solutions tailored to each industry and way of working." })}</p>
        </div>
        <a href="#contact" className="shrink-0 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          {t({ sq: "Diskutojmë", en: "Let's talk" })}
        </a>
      </div>
    </Section>
  );
}
