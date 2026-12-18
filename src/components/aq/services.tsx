import { Container, Section } from "@/components/aq/layout";
import lynxArtwork from "@/assets/companion-lynx.webp.asset.json";
import eagleArtwork from "@/assets/companion-eagle.webp.asset.json";

import { Cloud, Code2, GraduationCap, Server, Shield, Zap } from "lucide-react"
import { motion } from "motion/react"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/aq/reveal"
import { brand } from "@/lib/brand"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Code2,
    iconBg: "bg-brand/10 text-brand",
    title: `${brand.subBrands.studio} — Web & Software`,
    description:
      "Business websites, booking & catalog platforms, POS/inventory systems, and custom full-stack applications (.NET, Vue.js, Next.js) built to ship fast and scale cleanly.",
    items: ["20+ Local business websites", "POS & restaurant systems", "Custom dashboards & APIs", "SEO & cloud hosting"],
    stats: ["99.9%", "uptime SLA", "<100ms", "avg response"],
  },
  {
    icon: GraduationCap,
    iconBg: "bg-primary/10 text-primary",
    title: `${brand.subBrands.academy} — Tech Training`,
    description:
      "Live online cohorts in Albanian with interactive browser labs, weekly quizzes, real deployments, and on-chain verified certification.",
    items: ["Blockchain Fundamentals (40h)", "FinTech & Blockchain (24h)", "AWS Cloud Engineering (40h)", "Corporate workshops"],
    stats: ["40+", "hours per course", "9", "live tools"],
  },
  {
    icon: Cloud,
    iconBg: "bg-warning/10 text-warning",
    title: `${brand.subBrands.labs} — Cloud, Security & Web3`,
    description:
      "AWS & Azure infrastructure setup, application hardening, smart contract security reviews, and applied AI/Web3 product R&D.",
    items: ["AWS & Azure deployment", "CI/CD with GitHub Actions", "Smart contract audits & PoCs", "AI/SOC & FinTech prototypes"],
    stats: ["2", "cloud providers", "29", "passing tests"],
  },
]

export function Services() {
  return (
    <Section id="services" data-mood="cloud" className="relative border-b border-border">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 right-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <Container>
        <Reveal variant="fade-up">
          <div className="max-w-xl">
            <TextReveal
              split="words"
              stagger={0.05}
              duration={0.5}
              as="p"
              className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
            >
              Services
            </TextReveal>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
              Three pillars under one roof
            </h2>
          </div>
        </Reveal>

        <div className="service-pillar-grid" data-testid="service-pillars">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <ServiceCard key={service.title} service={service} Icon={Icon} index={index} />
            )
          })}
        </div>

        {/* Cross-pillar highlight */}
        <Reveal className="mt-16" variant="fade-up" delay={0.3}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: Server, label: "Full-Stack Delivery", desc: "From database schema to deployed URL — we own the whole stack." },
              { icon: Shield, label: "Security-First", desc: "Threat modeling, secure defaults, and automated scanning in every project." },
              { icon: Zap, label: "Ship Fast, Iterate Faster", desc: "CI/CD, feature flags, and observability baked in from day one." },
            ].map((pillar, i) => (
              <RevealItem key={pillar.label} delay={i * 0.06} variant="slide-up">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="group p-6 border border-border bg-background/50 backdrop-blur-sm transition-colors hover:border-foreground/20 hover:bg-background"
                >
                  <div className="flex items-center gap-3">
                    <span className={cn("size-10 flex items-center justify-center rounded-xl", pillar.icon === Server && "bg-brand/10 text-brand", pillar.icon === Shield && "bg-primary/10 text-primary", pillar.icon === Zap && "bg-warning/10 text-warning")}>
                      <pillar.icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="font-medium text-foreground group-hover:text-brand transition-colors">{pillar.label}</p>
                      <p className="text-sm text-muted-foreground">{pillar.desc}</p>
                    </div>
                  </div>
                </motion.div>
              </RevealItem>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

function ServiceCard({
  service,
  Icon,
  index,
}: {
  service: (typeof services)[0]
  Icon: React.ElementType
  index: number
}) {
  return (
    <article className="service-pillar" aria-labelledby={`service-pillar-${index}`} data-pillar={index + 1}>
      <div className="pillar-capital" data-pillar-capital aria-hidden="true">
        {(index === 0 || index === 2) && (
          <div className="pillar-companion" data-pillar-companion={index === 0 ? "lynx" : "eagle"}>
            <img
              src={index === 0 ? lynxArtwork.url : eagleArtwork.url}
              alt=""
              width={160}
              height={160}
              loading="lazy"
            />
          </div>
        )}
        <div className="pillar-abacus" />
        <div className="pillar-volutes"><span /><span /></div>
        <div className="pillar-neck" />
      </div>

      <div className="pillar-shaft">
        <div className="pillar-content">
        <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div
          className={cn("size-12 flex items-center justify-center rounded-xl shrink-0", service.iconBg)}
        >
          <Icon className="size-6" strokeWidth={1.75} />
        </div>
        </div>
        <h3 id={`service-pillar-${index}`} className="mt-6 text-xl font-medium tracking-tight text-foreground md:text-2xl">
          {service.title}
        </h3>
        <p className="mt-5 text-pretty text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        <ul className="mt-6 space-y-3 text-xs leading-relaxed text-foreground/80">
          {service.items.map((item) => (
            <li key={item} className="pillar-service-item">{item}</li>
          ))}
        </ul>

        {/* Stats */}
        <div className="pillar-stats mt-8 grid grid-cols-2 gap-x-3 gap-y-1 border-t border-border pt-5 text-xs font-mono text-muted-foreground">
          {service.stats.map((stat, i) => (
            <span key={i} className={cn(i % 2 === 0 ? "text-lg font-medium text-foreground" : "", i < 2 ? "col-start-1" : "col-start-2", i % 2 === 0 ? "row-start-1" : "row-start-2")}>
              {stat}
            </span>
          ))}
        </div>
        </div>
      </div>
      <div className="pillar-base" data-pillar-base aria-hidden="true">
        <div className="pillar-base-ring" />
        <div className="pillar-base-step" />
        <div className="pillar-plinth" />
      </div>
    </article>
  )
}
