import prishtina from "@/assets/portrait-frame.jpg";
import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";
import { EagleMark, LabsMark, LynxMark } from "./Emblems";

export function Hero() {
  const { t } = useLang();
  return (
    <section id="top" data-site-mood="cool" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pb-28 lg:pt-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-brand">
            {t({ sq: "Kompani teknologjie · ", en: "Technology company · " })}
            {t(BRAND.location)}
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
            {t({
              sq: "Ndërtojmë softuer, mësojmë teknologji, krijojmë produkte.",
              en: "We build software, teach technology and create products.",
            })}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {t({
              sq: `${BRAND.name} është një kompani me tri divizione: Studio ndërton uebfaqe dhe softuer për biznese, Academy ofron kurse praktike online, dhe Labs zhvillon produktet tona.`,
              en: `${BRAND.name} is one company with three divisions: Studio builds websites and software for businesses, Academy runs practical online courses, and Labs develops our own products.`,
            })}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground hover:bg-primary/90">
              {t({ sq: "Më duhet një uebfaqe ose softuer", en: "I need a website or software" })}
            </a>
            <a href="#academy" className="rounded-full border border-foreground/25 px-6 py-3.5 font-semibold hover:border-foreground">
              {t({ sq: "Shiko kurset", en: "See the courses" })}
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            src={prishtina}
            alt={t({ sq: "Pamje ajrore e Prishtinës", en: "Aerial view of Prishtina" })}
            width={1200}
            height={900}
            className="hero-photo aspect-[4/3] w-full rounded-2xl object-cover shadow-[var(--shadow-soft)]"
          />
          <p className="absolute right-4 top-4 rounded-full border border-white/30 bg-primary/80 px-3 py-1.5 text-xs font-semibold text-primary-foreground backdrop-blur">
            Prishtina, Kosovo
          </p>
          <div className="absolute -bottom-6 left-4 right-4 grid grid-cols-3 divide-x divide-border rounded-xl border border-border bg-card p-1 shadow-[var(--shadow-soft)] sm:left-8 sm:right-8">
            {[
              { Icon: LynxMark, l: "Studio" },
              { Icon: EagleMark, l: "Academy" },
              { Icon: LabsMark, l: "Labs" },
            ].map(({ Icon, l }) => (
              <div key={l} className="flex flex-col items-center gap-1 py-3">
                <Icon className="size-6 text-primary" />
                <span className="text-xs font-semibold sm:text-sm">{l}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="tech-ticker border-y border-border bg-card/80" aria-label="Technologies">
          <div className="tech-ticker-track">
            {[ "Bun", "Solidity", "Foundry", "Hardhat", "React", "TypeScript", "Node.js", "Python", "Threat Modeling", "CI/CD", "AWS", "Terraform", "Docker", "PostgreSQL", "Kubernetes", "Git", "Web3", "FinTech", "EVM", "Linux",
               "Bun", "Solidity", "Foundry", "Hardhat", "React", "TypeScript", "Node.js", "Python", "Threat Modeling", "CI/CD", "AWS", "Terraform", "Docker", "PostgreSQL", "Kubernetes", "Git", "Web3", "FinTech", "EVM", "Linux"
            ].map((item, i) => (
              <span key={`${item}-${i}`}>
                {item}<b aria-hidden>+</b>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
