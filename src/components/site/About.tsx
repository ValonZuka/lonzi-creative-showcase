import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";
import { Section, SectionHead } from "./ui";

export function About() {
  const { t } = useLang();
  const principles = [
    {
      title: { sq: "Zbuloje gabimin para përdoruesit", en: "Break it before someone else does" },
      body: { sq: "Lexojmë kufijtë e besimit dhe skenarët e dështimit para se të dërgojmë një zgjidhje.", en: "We examine trust boundaries and failure paths before we ship a solution." },
    },
    {
      title: { sq: "Infrastruktura si produkt", en: "Infrastructure as a product" },
      body: { sq: "Mjedise të riprodhueshme, privilegje minimale dhe monitoring që jep përgjigje.", en: "Reproducible environments, least-privilege access and observability that answers questions." },
    },
    {
      title: { sq: "Dorëzo, pastaj përmirëso", en: "Ship, then harden" },
      body: { sq: "Prodhojmë diçka reale, pastaj e forcojmë me testim, feedback dhe operacion.", en: "We put real work in front of people, then strengthen it through testing and operation." },
    },
  ];
  return (
    <Section id="about" mood="cool">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHead
            eyebrow={t({ sq: "Rreth nesh", en: "About" })}
            title={t({ sq: "E themeluar në Kosovë, nga një inxhinier që ndërton dhe mëson", en: "Founded in Kosovo by an engineer who builds and teaches" })}
          />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              {t({
                sq: `${BRAND.name} u themelua nga ${BRAND.founder}, inxhinier softueri me fokus në arkitekturë cloud, siguri dhe kontrata inteligjente. Pas më shumë se ${BRAND.websitesDelivered} uebfaqeve për biznese, puna u rrit në një kompani me tri divizione.`,
                en: `${BRAND.name} was founded by ${BRAND.founder}, a software engineer focused on cloud architecture, security and smart contracts. After ${BRAND.websitesDelivered} websites for businesses, the work grew into a company with three divisions.`,
              })}
            </p>
            <p>
              {t({
                sq: "Studio paguan punën e përditshme, Labs na mban të mprehtë teknikisht, dhe Academy ndan atë që mësojmë.",
                en: "Studio carries the day-to-day work, Labs keeps us technically sharp, and Academy shares what we learn.",
              })}
            </p>
          </div>
        </div>
        <div className="space-y-4 lg:self-end">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-brand">
            {t({ sq: "Si punojmë", en: "How we work" })}
          </p>
          <ul className="space-y-4">
            {principles.map((principle, i) => (
              <li key={principle.title.en} className="rounded-2xl border border-border bg-card p-6">
                <span className="font-mono text-xs text-accent-brand">0{i + 1}</span>
                <h3 className="mt-2 font-display text-lg font-bold">{t(principle.title)}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{t(principle.body)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
