import { Container, Section } from "@/components/aq/layout"
import { Cloud, Code2, GraduationCap, Server, Shield, Zap } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"
import { setImpactDomain, triggerImpact } from "@/lib/impact"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/aq/reveal"
import { brand } from "@/lib/brand"
import { cn } from "@/lib/utils"
import { BrandWordmark } from "@/components/aq/brand-wordmark"
import { useLocale } from "@/lib/i18n"

const services = [
  {
    icon: Code2,
    iconBg: "bg-brand/10 text-brand",
    title: `${brand.subBrands.studio} — Web & Software`,
    description:
      "Business websites, booking & catalog platforms, POS/inventory systems, and custom full-stack applications (.NET, Vue.js, Next.js) built to ship fast and scale cleanly.",
    items: [
      "163+ business websites made",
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
      "Blockchain Applications in FinTech (24h)",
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

// Pillar smash timing (seconds): pillars fall one after another, left to right.
const STAGGER = 0.65
const FALL = 0.95
const HIT = 0.58 // fraction of the fall at which the pillar touches the ground
const WALL_DEBRIS = [
  { stage: 1, x: "8.5%", rotation: "118deg", size: "24px", delay: "0s" },
  { stage: 2, x: "36.2%", rotation: "72deg", size: "22px", delay: "0.12s" },
  { stage: 2, x: "62.8%", rotation: "144deg", size: "28px", delay: "0.2s" },
  { stage: 3, x: "91%", rotation: "98deg", size: "20px", delay: "0.08s" },
]

export function Services() {
  const { t } = useLocale()
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLDivElement>(null)
  const pillarsRef = useRef<HTMLDivElement>(null)
  const inServiceDomain = useInView(sectionRef, { once: false, amount: 0.01 })
  const pillarsVisible = useInView(pillarsRef, { once: false, amount: 0.3 })
  const [drop, setDrop] = useState(false)
  const [landed, setLanded] = useState<boolean[]>(() => services.map(() => false))
  const [allLanded, setAllLanded] = useState(false)
  const [impactCount, setImpactCount] = useState(0)
  const [scrollPinned, setScrollPinned] = useState(false)
  const heading = t("Three pillars under one roof")

  useEffect(() => {
    setImpactDomain(inServiceDomain)
    if (!inServiceDomain) {
      setDrop(false)
      setLanded(services.map(() => false))
      setAllLanded(false)
      setImpactCount(0)
      setScrollPinned(false)
    }
  }, [inServiceDomain])

  useEffect(() => {
    if (!inServiceDomain || !pillarsVisible || drop) return

    const shouldPinScroll =
      !reduced && window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches
    const section = sectionRef.current?.closest<HTMLElement>("#services")

    if (!shouldPinScroll || !section) {
      setDrop(true)
      return
    }

    const navHeight = document.querySelector<HTMLElement>(".aq-nav")?.offsetHeight ?? 80
    const top = Math.max(0, window.scrollY + section.getBoundingClientRect().top - navHeight - 16)
    window.scrollTo({ top, behavior: "smooth" })

    const timerId = window.setTimeout(() => {
      setScrollPinned(true)
      setDrop(true)
    }, 650)

    return () => window.clearTimeout(timerId)
  }, [drop, inServiceDomain, pillarsVisible, reduced])

  useEffect(() => {
    if (!scrollPinned) return
    const root = document.documentElement
    const previousOverflowY = root.style.overflowY
    root.style.overflowY = "hidden"
    return () => {
      root.style.overflowY = previousOverflowY
    }
  }, [scrollPinned])

  useEffect(() => () => setImpactDomain(false), [])

  useEffect(() => {
    if (!drop) return
    if (reduced) {
      setLanded(services.map(() => true))
      setAllLanded(true)
      setScrollPinned(false)
      return
    }
    const timers = services.map((_, i) =>
      setTimeout(() => {
        triggerImpact((i + 1) as 1 | 2 | 3)
        setImpactCount((count) => Math.min(3, count + 1))
        setLanded((l) => l.map((v, j) => (j === i ? true : v)))
      }, (i * STAGGER + FALL * HIT) * 1000),
    )
    timers.push(
      setTimeout(() => {
        setAllLanded(true)
        setScrollPinned(false)
        window.dispatchEvent(new Event("aq:landed"))
      }, ((services.length - 1) * STAGGER + FALL + 0.45) * 1000),
    )
    return () => timers.forEach(clearTimeout)
  }, [drop, reduced])

  return (
    <Section id="services" data-mood="cloud" className="relative border-b border-border">
      <div
        ref={sectionRef}
        aria-hidden="true"
        className="service-wall-impact pointer-events-none absolute inset-0 z-0 overflow-hidden"
        data-impacts={impactCount}
      >
        <svg className="service-wall-cracks" viewBox="0 0 1440 1144" preserveAspectRatio="none">
          <path data-stage="1" d="M92 402 81 415 87 428 75 440 83 452 70 463 76 478 61 490 68 505 58 519" pathLength="1" />
          <path className="crack-branch" data-stage="1" d="M81 415 68 411 58 402" pathLength="1" />
          <path className="crack-branch" data-stage="1" d="M87 428 101 430 109 422" pathLength="1" />
          <path className="crack-branch" data-stage="1" d="M83 452 96 456 103 468" pathLength="1" />
          <path data-stage="2" d="M526 390 516 404 529 417 518 431 534 445 523 460 532 475 520 490" pathLength="1" />
          <path className="crack-branch" data-stage="2" d="M516 404 504 400 498 390" pathLength="1" />
          <path className="crack-branch" data-stage="2" d="M529 417 542 418 550 410" pathLength="1" />
          <path data-stage="2" d="M905 452 917 466 906 479 921 493 906 507 917 522 904 537" pathLength="1" />
          <path className="crack-branch" data-stage="2" d="M917 466 930 462 937 453" pathLength="1" />
          <path className="crack-branch" data-stage="2" d="M906 507 893 510 887 520" pathLength="1" />
          <path data-stage="3" d="M1350 380 1363 395 1352 409 1368 423 1355 438 1371 452 1359 468 1375 482 1362 500" pathLength="1" />
          <path className="crack-branch" data-stage="3" d="M1363 395 1377 392 1384 383" pathLength="1" />
          <path className="crack-branch" data-stage="3" d="M1355 438 1341 441 1334 451" pathLength="1" />
          <path data-stage="3" d="M64 700 78 712 69 725 84 738 73 752" pathLength="1" />
          <path className="crack-branch" data-stage="3" d="M78 712 91 708 97 699" pathLength="1" />
        </svg>
        {WALL_DEBRIS.map((piece, index) =>
          impactCount >= piece.stage ? (
            <span
              key={`${impactCount}-${index}`}
              className="service-wall-fragment"
              style={
                {
                  "--x": piece.x,
                  "--rotation": piece.rotation,
                  "--size": piece.size,
                  "--delay": piece.delay,
                } as React.CSSProperties
              }
            />
          ) : null,
        )}
      </div>

      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 right-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <Container className="relative z-10">
        <Reveal variant="fade-up">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <TextReveal
                split="words"
                stagger={0.05}
                duration={0.5}
                as="p"
                className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
              >
                Services
              </TextReveal>
            </div>
            <h2 aria-label={heading} className="service-crumble-heading mt-3 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
              {heading.split(" ").map((word, wordIndex) => (
                <span key={word} className="mr-[0.25em] inline-block whitespace-nowrap">
                  {Array.from(word).map((character, characterIndex) => {
                    const index = heading
                      .split(" ")
                      .slice(0, wordIndex)
                      .reduce((count, item) => count + item.length, 0) +
                      characterIndex +
                      wordIndex

                    return (
                      <motion.span
                        key={`${character}-${characterIndex}`}
                        aria-hidden="true"
                        className="inline-block"
                        initial={
                          reduced
                            ? false
                            : {
                                opacity: 0,
                                x: index % 2 === 0 ? -4 : 4,
                                y: index % 3 === 0 ? -14 : 12,
                                rotate: index % 2 === 0 ? -12 : 12,
                                filter: "blur(3px)",
                              }
                        }
                        whileInView={
                          reduced ? {} : { opacity: 1, x: 0, y: 0, rotate: 0, filter: "blur(0px)" }
                        }
                        viewport={{ once: true, amount: 0.7 }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.018,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {character}
                      </motion.span>
                    )
                  })}
                </span>
              ))}
            </h2>
          </div>
        </Reveal>

        <div ref={pillarsRef} data-pillars data-landed={allLanded ? "true" : "false"} className="relative mt-24 md:mt-28">
          <div className="grid grid-cols-1 items-stretch gap-14 md:grid-cols-3 md:gap-7 lg:gap-10">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div key={service.title} className="relative flex">
                  {/* Perch markers: the fixed lynx & eagle (companions.tsx) stand on the capital
                      and walk down to the base as the section scrolls past. */}
                  {index === 0 && (
                    <>
                      <span aria-hidden="true" data-perch="lynx" className="pointer-events-none absolute top-0 left-[30%] size-0 md:left-1/2" />
                      <span aria-hidden="true" data-perch-base="lynx" className="pointer-events-none absolute bottom-0 left-[30%] size-0 md:left-1/2" />
                      <span aria-hidden="true" data-perch="eagle-m" className="pointer-events-none absolute top-0 left-[72%] size-0" />
                      <span aria-hidden="true" data-perch-base="eagle-m" className="pointer-events-none absolute bottom-0 left-[72%] size-0" />
                    </>
                  )}
                  {index === 2 && (
                    <>
                      <span aria-hidden="true" data-perch="eagle" className="pointer-events-none absolute top-0 left-1/2 size-0" />
                      <span aria-hidden="true" data-perch-base="eagle" className="pointer-events-none absolute bottom-0 left-1/2 size-0" />
                    </>
                  )}

                  <div className="flex w-full">
                    <ServicePillar service={service} Icon={Icon} index={index} drop={drop} landed={landed[index] ?? false} />
                  </div>
                </div>
              )
            })}
          </div>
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
                    <span
                      className={cn(
                        "size-10 flex items-center justify-center rounded-xl",
                        pillar.icon === Server && "bg-brand/10 text-brand",
                        pillar.icon === Shield && "bg-primary/10 text-primary",
                        pillar.icon === Zap && "bg-amber-500/10 text-amber-500",
                      )}
                    >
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
  drop,
  landed,
}: {
  service: (typeof services)[0]
  Icon: React.ElementType
  index: number
  drop: boolean
  landed: boolean
}) {
  const { t } = useLocale()
  const reduced = useReducedMotion()
  const delay = index * STAGGER
  const lean = index % 2 === 0 ? -2.5 : 2.5

  return (
    <div className="relative flex w-full flex-col items-stretch">
      <motion.article
        initial={reduced ? false : { opacity: 0, y: "-125vh", rotate: lean }}
        animate={
          reduced
            ? { opacity: 1, y: 0 }
            : drop
              ? {
                  opacity: 1,
                  y: ["-125vh", "0vh", "-1.6vh", "0vh"],
                  rotate: [lean, 0, 0, 0],
                  scaleY: [1, 1, 0.97, 1],
                }
              : { opacity: 0, y: "-125vh" }
        }
        transition={{
          delay,
          opacity: { duration: 0.01, delay },
          y: { duration: FALL, delay, times: [0, HIT, 0.8, 1], ease: ["easeIn", "easeOut", "easeIn"] },
          rotate: { duration: FALL, delay, times: [0, HIT, 0.8, 1] },
          scaleY: { duration: FALL, delay, times: [0, HIT, 0.8, 1] },
        }}
        style={{ transformOrigin: "50% 100%" }}
        className="group relative z-20 flex w-full flex-1 flex-col items-stretch"
      >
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
        className="service-pillar-body relative mx-auto flex w-[86%] flex-1 flex-col justify-between border-x border-border bg-card/85 px-5 py-7 shadow-[inset_10px_0_18px_-14px_color-mix(in_oklab,var(--foreground)_18%,transparent),inset_-10px_0_18px_-14px_color-mix(in_oklab,var(--foreground)_18%,transparent)]"
        style={{ backgroundImage: FLUTE_BACKGROUND }}
      >
        {/* Subtle center readability veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 inset-y-2 rounded-sm bg-background/60 backdrop-blur-[1px]"
        />
        <svg
          aria-hidden="true"
          className="pillar-fractures pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 400"
          preserveAspectRatio="none"
          data-cracked={landed ? "true" : "false"}
        >
          <path d="M8 74 13 82 9 89 14 96 10 105" pathLength="1" />
          <path className="crack-branch" d="M13 82 19 80 23 74" pathLength="1" />
          <path d="M91 164 84 172 89 180 81 188 85 197" pathLength="1" />
          <path className="crack-branch" d="M84 172 77 170 73 164" pathLength="1" />
          <path d="M10 286 16 294 11 302 18 310" pathLength="1" />
          <path className="crack-branch" d="M16 294 22 292 25 287" pathLength="1" />
          <path d="M92 336 85 343 89 351" pathLength="1" />
        </svg>

        <div className="relative z-10">
          <h3 id={`service-pillar-${index}`} className="text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-brand md:text-xl">
            <BrandWordmark text={t(service.title)} />
          </h3>

          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
            {t(service.description)}
          </p>

          <ul className="mt-5 space-y-2 border-t border-border/70 pt-4 text-xs text-foreground/85">
            {service.items.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-brand" />
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pillar metrics */}
        <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/70 pt-4 font-mono text-xs text-muted-foreground">
          {service.stats.map((stat, i) => (
            <span key={i} className={cn(i % 2 === 0 ? "text-lg font-medium text-foreground" : "", i < 2 ? "col-start-1" : "col-start-2", i % 2 === 0 ? "row-start-1" : "row-start-2")}>
              {stat}
            </span>
          ))}
        </div>
      </div>

      {/* Classical Base (Torus + Stepped Plinth) */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="h-2 w-[92%] rounded-t-xs border-x border-t border-border bg-secondary/75" />
        <div className="h-3.5 w-full rounded-b-sm border border-border bg-card shadow-sm" />
      </div>
    </motion.article>

    {landed && !reduced && <ImpactFX index={index} />}
  </div>
  )
}

/** Dust cloud and shock ring at the foot of a pillar that just landed. */
function ImpactFX({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="impact-fx pointer-events-none absolute inset-x-[-12%] -bottom-5 z-30 h-28">
      <span className="impact-ring" />
      <span className="impact-haze" />
      {Array.from({ length: 12 }, (_, i) => (
        <span
          key={i}
          className="impact-dust"
          style={
            {
              "--x": `${-64 + i * 22 + (i % 3) * 7}px`,
              "--y": `${-(14 + (i % 5) * 10)}px`,
              "--s": `${8 + ((i * 7) % 5) * 4}px`,
              "--d": `${(i % 6) * 0.04}s`,
              "--w": `${60 + ((i + index) % 4) * 30}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
