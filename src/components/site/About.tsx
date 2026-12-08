import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";
import { Section, SectionHead } from "./ui";

export function About() {
  const { t } = useLang();
  const roles = [
    { org: "Ree Tech SHPK", role: { sq: "Inxhinier softueri — aktualisht", en: "Software Engineer — current" } },
    { org: "Influex", role: { sq: "Inxhinier kontratash inteligjente dhe produkti", en: "Smart contract & product engineer" } },
    { org: { sq: "I pavarur", en: "Independent" }, role: { sq: "Siguri dhe inxhinieri blockchain", en: "Security & blockchain engineering" } },
  ];
  return (
    <Section id="about">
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
        <div className="rounded-2xl border border-border p-7 lg:self-end">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-brand">
            {t({ sq: "Përvoja e themeluesit", en: "Founder experience" })}
          </p>
          <ul className="mt-4 divide-y divide-border">
            {roles.map((r) => {
              const org = typeof r.org === "string" ? r.org : t(r.org);
              return (
                <li key={org} className="py-4">
                  <p className="font-display text-lg font-bold">{org}</p>
                  <p className="text-muted-foreground">{t(r.role)}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
