<<<<<<< HEAD
import { useEffect, useRef } from "react"
import { Container, Section } from "@/components/aq/layout"
import { EagleArtwork, LynxArtwork } from "@/components/aq/companions"
=======
import { Container, Section } from "@/components/aq/layout";
import lynxArtwork from "@/assets/companion-lynx.webp.asset.json";
import eagleArtwork from "@/assets/companion-eagle.webp.asset.json";

>>>>>>> 80d266225619d6879831c53c17da2100e21a8774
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
    items: [
      "20+ Local business websites",
      "POS & restaurant systems",
      "Custom dashboards & APIs",
      "SEO & cloud hosting",
    ],
    stats: ["99.9%", "uptime SLA", "<100ms", "avg response"],
  },
  {
    icon: GraduationCap,
    iconBg: "bg-primary/10 text-primary",
    title: `${brand.subBrands.academy} — Tech Training`,
    description:
      "Live online cohorts in Albanian with interactive browser labs, weekly quizzes, real deployments, and on-chain verified certification.",
    items: [
      "Blockchain Fundamentals (40h)",
      "FinTech & Blockchain (24h)",
      "AWS Cloud Engineering (40h)",
      "Corporate workshops",
    ],
    stats: ["40+", "hours per course", "9", "live tools"],
  },
  {
    icon: Cloud,
    iconBg: "bg-warning/10 text-warning",
    title: `${brand.subBrands.labs} — Cloud, Security & Web3`,
    description:
      "AWS & Azure infrastructure setup, application hardening, smart contract security reviews, and applied AI/Web3 product R&D.",
    items: [
      "AWS & Azure deployment",
      "CI/CD with GitHub Actions",
      "Smart contract audits & PoCs",
      "AI/SOC & FinTech prototypes",
    ],
    stats: ["2", "cloud providers", "29", "passing tests"],
  },
]

const FLUTE_BACKGROUND =
  "repeating-linear-gradient(90deg, color-mix(in oklab, var(--foreground) 4.5%, transparent) 0px, color-mix(in oklab, var(--foreground) 4.5%, transparent) 6px, transparent 6px, transparent 18px)"

export function Services() {
<<<<<<< HEAD
  const reduced = useReducedMotion()
  const pillarsRef = useRef<HTMLDivElement>(null)
  const firstPillarRef = useRef<HTMLDivElement>(null)
  const lynxRef = useRef<HTMLDivElement>(null)
  const eagleRef = useRef<HTMLDivElement>(null)
  const travelDistanceRef = useRef(0)
  const inViewRef = useRef(false)
  const rafRef = useRef(0)

  useEffect(() => {
    const pillarsEl = pillarsRef.current
    const firstPillarEl = firstPillarRef.current
    if (!pillarsEl || !firstPillarEl) return

    const measureTravel = () => {
      // Measure pillar height on resize only so scroll updates animate transform with zero layout reflow.
      const pillarHeight = firstPillarEl.offsetHeight
      travelDistanceRef.current = Math.max(0, pillarHeight - 120)
    }

    const updateTransforms = () => {
      rafRef.current = 0
      const lynxEl = lynxRef.current
      const eagleEl = eagleRef.current
      if (!lynxEl || !eagleEl) return

      if (reduced) {
        lynxEl.style.transform = "translate3d(0, 0, 0)"
        eagleEl.style.transform = "translate3d(0, 0, 0)"
        return
      }

      const rect = pillarsEl.getBoundingClientRect()
      const vh = window.innerHeight || 1
      // Stand on the capitals while the section is entering/centered in view;
      // descend to the bases as the user scrolls past the section.
      const startY = vh * 0.22
      const endY = -Math.max(rect.height * 0.48, 220)
      const raw = (startY - rect.top) / (startY - endY)
      const progress = Math.min(1, Math.max(0, raw))
      const y = progress * travelDistanceRef.current

      const transform = `translate3d(0, ${y.toFixed(2)}px, 0)`
      lynxEl.style.transform = transform
      eagleEl.style.transform = transform
    }

    const scheduleUpdate = () => {
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(updateTransforms)
    }

    measureTravel()
    updateTransforms()

    const ro = new ResizeObserver(() => {
      measureTravel()
      scheduleUpdate()
    })
    ro.observe(firstPillarEl)

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        inViewRef.current = entry.isIntersecting
        if (entry.isIntersecting) {
          scheduleUpdate()
        }
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    )
    io.observe(pillarsEl)

    const onScroll = () => {
      if (inViewRef.current) {
        scheduleUpdate()
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", onScroll)
      io.disconnect()
      ro.disconnect()
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [reduced])

=======
>>>>>>> 80d266225619d6879831c53c17da2100e21a8774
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

<<<<<<< HEAD
        <div ref={pillarsRef} className="relative mt-24 md:mt-28">
          <RevealGroup className="grid grid-cols-1 items-stretch gap-14 md:grid-cols-3 md:gap-7 lg:gap-10" stagger={0.1}>
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <RevealItem
                  key={service.title}
                  delay={index * 0.1}
                  variant="fade-up"
                  y={20}
                  className="relative flex"
                >
                  {index === 0 && (
                    <div
                      ref={lynxRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 left-1/2 z-20 -translate-x-1/2 will-change-transform"
                    >
                      <LynxArtwork className="companion-art w-20 text-foreground drop-shadow-[0_10px_18px_color-mix(in_oklab,var(--foreground)_22%,transparent)]" />
                    </div>
                  )}

                  {index === 2 && (
                    <div
                      ref={eagleRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 left-1/2 z-20 hidden -translate-x-1/2 will-change-transform md:block"
                    >
                      <EagleArtwork className="companion-art w-24 text-foreground drop-shadow-[0_10px_18px_color-mix(in_oklab,var(--foreground)_22%,transparent)]" />
                    </div>
                  )}

                  <div ref={index === 0 ? firstPillarRef : undefined} className="flex w-full">
                    <ServicePillar service={service} Icon={Icon} index={index} />
                  </div>
                </RevealItem>
              )
            })}
          </RevealGroup>
=======
        <div className="service-pillar-grid" data-testid="service-pillars">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <ServiceCard key={service.title} service={service} Icon={Icon} index={index} />
            )
          })}
>>>>>>> 80d266225619d6879831c53c17da2100e21a8774
        </div>

        {/* Cross-pillar highlight */}
        <Reveal className="mt-16" variant="fade-up" delay={0.3}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Server,
                label: "Full-Stack Delivery",
                desc: "From database schema to deployed URL — we own the whole stack.",
              },
              {
                icon: Shield,
                label: "Security-First",
                desc: "Threat modeling, secure defaults, and automated scanning in every project.",
              },
              {
                icon: Zap,
                label: "Ship Fast, Iterate Faster",
                desc: "CI/CD, feature flags, and observability baked in from day one.",
              },
            ].map((pillar, i) => (
              <RevealItem key={pillar.label} delay={i * 0.06} variant="slide-up">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="group p-6 border border-border bg-background/50 backdrop-blur-sm transition-colors hover:border-foreground/20 hover:bg-background"
                >
                  <div className="flex items-center gap-3">
<<<<<<< HEAD
                    <span
                      className={cn(
                        "size-10 flex items-center justify-center rounded-xl",
                        pillar.icon === Server && "bg-brand/10 text-brand",
                        pillar.icon === Shield && "bg-primary/10 text-primary",
                        pillar.icon === Zap && "bg-amber-500/10 text-amber-500",
                      )}
                    >
=======
                    <span className={cn("size-10 flex items-center justify-center rounded-xl", pillar.icon === Server && "bg-brand/10 text-brand", pillar.icon === Shield && "bg-primary/10 text-primary", pillar.icon === Zap && "bg-warning/10 text-warning")}>
>>>>>>> 80d266225619d6879831c53c17da2100e21a8774
                      <pillar.icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="font-medium text-foreground group-hover:text-brand transition-colors">
                        {pillar.label}
                      </p>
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

function ServicePillar({
  service,
  Icon,
  index,
}: {
  service: (typeof services)[0]
  Icon: React.ElementType
  index: number
}) {
  return (
<<<<<<< HEAD
    <article className="group relative flex w-full flex-col items-stretch">
      {/* Classical Capital (Abacus + Echinus + Volute Scrolls) */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Abacus slab */}
        <div className="h-3 w-full rounded-t-sm border border-border bg-card shadow-xs" />
        {/* Echinus & Volute molding */}
        <div className="relative flex w-[94%] items-center justify-between border-x border-b border-border bg-secondary/70 px-4 py-3 backdrop-blur-sm">
          {/* Left volute spiral */}
          <span
            aria-hidden="true"
            className="flex size-5 items-center justify-center rounded-full border border-border bg-background/80"
          >
            <span className="size-2 rounded-full border border-muted-foreground/50" />
          </span>

          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <motion.div
              className={cn("flex size-9 items-center justify-center rounded-lg", service.iconBg)}
              whileHover={{ rotate: reduced ? 0 : 6, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Icon className="size-4.5" strokeWidth={1.75} />
            </motion.div>
          </div>

          {/* Right volute spiral */}
          <span
            aria-hidden="true"
            className="flex size-5 items-center justify-center rounded-full border border-border bg-background/80"
          >
            <span className="size-2 rounded-full border border-muted-foreground/50" />
          </span>
        </div>
        {/* Astragal necking collar */}
        <div className="h-1.5 w-[88%] border-x border-b border-border bg-muted/80" />
      </div>

      {/* Fluted Shaft (text inside) */}
      <div
        className="relative mx-auto flex w-[86%] flex-1 flex-col justify-between border-x border-border bg-card/85 px-5 py-7 shadow-[inset_10px_0_18px_-14px_color-mix(in_oklab,var(--foreground)_18%,transparent),inset_-10px_0_18px_-14px_color-mix(in_oklab,var(--foreground)_18%,transparent)]"
        style={{ backgroundImage: FLUTE_BACKGROUND }}
      >
        {/* Subtle center readability veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 inset-y-2 rounded-sm bg-background/60 backdrop-blur-[1px]"
        />

        <div className="relative z-10">
          <h3 className="text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-brand md:text-xl">
            {service.title}
          </h3>

          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
            {service.description}
          </p>

          <ul className="mt-5 space-y-2 border-t border-border/70 pt-4 text-xs text-foreground/85">
            {service.items.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-brand" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
=======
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
>>>>>>> 80d266225619d6879831c53c17da2100e21a8774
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

<<<<<<< HEAD
        {/* Pillar metrics */}
        <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/70 pt-4 font-mono text-xs text-muted-foreground">
=======
        {/* Stats */}
        <div className="pillar-stats mt-8 grid grid-cols-2 gap-x-3 gap-y-1 border-t border-border pt-5 text-xs font-mono text-muted-foreground">
>>>>>>> 80d266225619d6879831c53c17da2100e21a8774
          {service.stats.map((stat, i) => (
            <span key={i} className={cn(i % 2 === 0 ? "text-lg font-medium text-foreground" : "", i < 2 ? "col-start-1" : "col-start-2", i % 2 === 0 ? "row-start-1" : "row-start-2")}>
              {stat}
            </span>
          ))}
        </div>
<<<<<<< HEAD
      </div>

      {/* Classical Base (Torus + Stepped Plinth) */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="h-2 w-[92%] rounded-t-xs border-x border-t border-border bg-secondary/75" />
        <div className="h-3.5 w-full rounded-b-sm border border-border bg-card shadow-sm" />
=======
        </div>
      </div>
      <div className="pillar-base" data-pillar-base aria-hidden="true">
        <div className="pillar-base-ring" />
        <div className="pillar-base-step" />
        <div className="pillar-plinth" />
>>>>>>> 80d266225619d6879831c53c17da2100e21a8774
      </div>
    </article>
  )
}
