import { useLang } from "@/lib/i18n";
import { Section, SectionHead } from "./ui";

export function Experience() {
  const { t } = useLang();
  const roles = [
    {
      org: "Ree Tech SHPK",
      role: { sq: "Inxhinier softueri", en: "Software Engineer" },
      period: { sq: "Aktualisht", en: "Current" },
      points: [
        { sq: "Zhvillim dhe mirëmbajtje e platformave web nga dizajnimi te prodhimi.", en: "Production web platform development and maintenance from implementation to deployment." },
        { sq: "Dorëzim i shpejtë me cloud, CI/CD dhe praktika të sigurta.", en: "Fast delivery with cloud infrastructure, CI/CD and secure engineering practice." },
      ],
    },
    {
      org: "Influex",
      role: { sq: "Inxhinier produkti dhe kontratash inteligjente", en: "Smart Contract & Product Engineer" },
      period: { sq: "E fundit", en: "Recent" },
      points: [
        { sq: "Logjikë kontratash për fushata, marrëveshje dhe pagesa në një platformë aktive.", en: "Contract-backed campaign, agreement and payout logic for a live creator platform." },
        { sq: "Frontend dhe API rreth shtresës on-chain.", en: "Frontend and API work around the on-chain layer." },
      ],
    },
    {
      org: "Independent",
      role: { sq: "Siguri dhe inxhinieri blockchain", en: "Security & Blockchain Engineering" },
      period: { sq: "Në vazhdim", en: "Ongoing" },
      points: [
        { sq: "Vlerësime kontratash inteligjente, gjetje dobësish dhe remedhime.", en: "Smart-contract assessments, vulnerability findings and remediation." },
        { sq: "SentinelAI: mjete AI për zbulimin dhe triazhimin e kërcënimeve.", en: "SentinelAI: AI-assisted threat detection and triage tooling." },
      ],
    },
  ];

  return (
    <Section id="experience" mood="tech" className="border-y border-border bg-secondary/35">
      <SectionHead
        eyebrow={t({ sq: "Eksperienca", en: "Experience" })}
        title={t({ sq: "Punë që mund të operohen, testohen dhe auditohen", en: "Work that can be operated, tested and audited" })}
        sub={t({
          sq: "Përvoja jonë lidhet me zhvillimin e produkteve reale dhe infrastrukturën që i mbështet.",
          en: "Our experience combines real product delivery with the infrastructure that supports it.",
        })}
      />
      <ol className="mt-12 grid gap-5 lg:grid-cols-3">
        {roles.map((role) => (
          <li key={role.org} className="relative rounded-2xl border border-border bg-card p-6 lg:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold">{role.org}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t(role.role)}</p>
              </div>
              <span className="shrink-0 rounded-full border border-border px-3 py-1 text-xs font-semibold text-accent-brand">
                {t(role.period)}
              </span>
            </div>
            <ul className="mt-5 space-y-3">
              {role.points.map((point) => (
                <li key={point.en} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-brand" />
                  <span>{t(point)}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
