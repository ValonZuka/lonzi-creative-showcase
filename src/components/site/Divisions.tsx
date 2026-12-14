import { ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";
import { EagleMark, LabsMark, LynxMark } from "./Emblems";
import { Section, SectionHead } from "./ui";

export function Divisions() {
  const { t } = useLang();
  const items = [
    {
      Icon: LynxMark,
      name: "Studio",
      href: "#studio",
      who: { sq: "Për biznese", en: "For businesses" },
      body: {
        sq: `Uebfaqe, aplikacione, sisteme POS dhe inventari, API dhe vendosje në cloud. ${BRAND.websitesDelivered} uebfaqe të dorëzuara.`,
        en: `Websites, web apps, POS and inventory systems, APIs and cloud deployment. ${BRAND.websitesDelivered} websites delivered.`,
      },
    },
    {
      Icon: EagleMark,
      name: "Academy",
      href: "#academy",
      who: { sq: "Për ata që duan të mësojnë", en: "For learners" },
      body: {
        sq: "Kurse praktike online në Blockchain, FinTech dhe AWS Cloud, me laboratorë dhe projekte.",
        en: "Practical online courses in Blockchain, FinTech and AWS Cloud, with labs and projects.",
      },
    },
    {
      Icon: LabsMark,
      name: "Labs",
      href: "#labs",
      who: { sq: "Për partnerë", en: "For partners" },
      body: {
        sq: "Produktet dhe prototipet tona: SentinelAI, HealthProjectChain, Whisk-Takers dhe punë në siguri e Web3.",
        en: "Our own products and prototypes: SentinelAI, HealthProjectChain, Whisk-Takers, plus security and Web3 work.",
      },
    },
  ];
  return (
    <Section id="divisions" mood="cool" className="bg-secondary/60">
      <SectionHead
        eyebrow={t({ sq: "Një kompani, tri divizione", en: "One company, three divisions" })}
        title={t({ sq: "Zgjidh ku të çojmë", en: "Choose where to start" })}
      />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map(({ Icon, name, href, who, body }) => (
          <a
            key={name}
            href={href}
            className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-shadow hover:shadow-[var(--shadow-soft)]"
          >
            <Icon className="size-12 text-primary" />
            <p className="mt-6 text-sm font-semibold text-accent-brand">{t(who)}</p>
            <h3 className="mt-1 font-display text-2xl font-bold">{name}</h3>
            <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{t(body)}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold">
              {t({ sq: "Shiko më shumë", en: "Learn more" })}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}
