import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { LAB_EXTRAS, LAB_STATUS, LABS } from "@/lib/projects";
import { Section, SectionHead, Tag } from "./ui";

export function Labs() {
  const { t } = useLang();
  return (
    <Section id="labs" mood="tech" className="bg-primary text-primary-foreground">
      <div className="[&_p.text-muted-foreground]:text-primary-foreground/75">
        <SectionHead
          eyebrow="Labs"
          title={t({ sq: "Produktet dhe prototipet tona", en: "Our products and prototypes" })}
          sub={t({
            sq: "Këtu provojmë ide në siguri, blockchain dhe cloud. Statusi i secilit projekt tregohet qartë — prototipet nuk janë shërbime në prodhim.",
            en: "Where we test ideas in security, blockchain and cloud. Each project's status is shown plainly — prototypes are not production services.",
          })}
        />
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {LABS.map((p) => (
          <a key={p.title} href={p.href} target="_blank" rel="noreferrer" className="group flex flex-col overflow-hidden rounded-2xl bg-card text-card-foreground">
            {p.image && <img src={p.image} alt={p.title} loading="lazy" width={1200} height={750} className="aspect-[16/10] w-full object-cover" />}
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-accent-brand">{t(p.domain)}</span>
                <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold">{t(LAB_STATUS[p.status])}</span>
              </div>
              <h3 className="mt-3 flex items-center gap-2 font-display text-2xl font-bold">
                {p.title} <ArrowUpRight className="size-5 text-muted-foreground" />
              </h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{t(p.blurb)}</p>
              <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
            </div>
          </a>
        ))}
      </div>
      <h3 className="mt-16 font-display text-xl font-bold">{t({ sq: "Punë të tjera në siguri, Web3 dhe cloud", en: "More security, Web3 and cloud work" })}</h3>
      <ul className="mt-6 divide-y divide-primary-foreground/15 border-y border-primary-foreground/15">
        {LAB_EXTRAS.map((p) => {
          const row = (
            <div className="grid gap-2 py-5 sm:grid-cols-[1fr_2fr_auto] sm:items-center sm:gap-6">
              <span className="font-semibold">{p.title}</span>
              <span className="text-primary-foreground/75">{t(p.blurb)}</span>
              <span className="text-sm font-semibold text-accent-brand-soft">{t(LAB_STATUS[p.status])}</span>
            </div>
          );
          return <li key={p.title}>{p.href ? <a href={p.href} target="_blank" rel="noreferrer" className="block hover:opacity-80">{row}</a> : row}</li>;
        })}
      </ul>
    </Section>
  );
}
