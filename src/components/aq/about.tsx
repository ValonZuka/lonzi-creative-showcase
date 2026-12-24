import { Container, Section } from "@/components/aq/layout";

import { useEffect, useRef, useState } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/aq/reveal"
import { brand } from "@/lib/brand"
import { BrandWordmark } from "@/components/aq/brand-wordmark"
import { cn } from "@/lib/utils"
import { useLocale } from "@/lib/i18n"

const stackItems = [
  { text: ".NET 8, Vue.js, Next.js & TypeScript", icon: "code" },
  { text: "AWS & Azure cloud deployment, Docker, CI/CD", icon: "cloud" },
  { text: "Solidity, Polygon, Web3 & Smart Contract Security", icon: "shield" },
  { text: "Applied Python, ML & SOC Threat Detection", icon: "cpu" },
]

const values = [
  { title: "Engineering First", desc: "We write code we're proud to maintain. Clean architecture, tests, and documentation aren't optional — they're the baseline." },
  { title: "Learn by Building", desc: "Every course we teach is built on production patterns we use daily. No academic theory without real-world application." },
  { title: "Security by Default", desc: "Threat modeling, secure defaults, and automated scanning in every project. We don't ship vulnerabilities." },
  { title: "Local Roots, Global Reach", desc: "Built in Prishtina, serving clients worldwide. Kosovo talent delivering world-class software." },
]

export function About() {
  const { t } = useLocale()
  const reduced = useReducedMotion()
  const aboutHeaderRef = useRef<HTMLDivElement>(null)
  const aboutHeaderInView = useInView(aboutHeaderRef, { amount: 0.1 })

  useEffect(() => {
    const root = document.documentElement
    if (aboutHeaderInView) root.setAttribute("data-about-brand-active", "true")
    else root.removeAttribute("data-about-brand-active")
    return () => root.removeAttribute("data-about-brand-active")
  }, [aboutHeaderInView])

  return (
    <Section id="about" data-mood="edu" className="relative border-b border-border">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-1/3 left-10 size-24 rounded-2xl border border-brand/20"
          animate={{ rotate: reduced ? 0 : 360, x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ opacity: 0.3 }}
        />
        <motion.div
          className="absolute bottom-1/3 right-10 size-16 rounded-full border border-primary/20"
          animate={{ scale: [1, 1.2, 1], rotate: reduced ? 0 : -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          style={{ opacity: 0.3 }}
        />
      </div>

      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div ref={aboutHeaderRef}>
            <Reveal variant="fade-up">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                <TextReveal split="words" stagger={0.05} duration={0.5} as="p">
                  {t("About")}
                </TextReveal>
                <BrandWordmark className="about-brand-scan" />
              </div>
            </Reveal>

            <Reveal delay={0.06} variant="slide-up" duration={0.8}>
              <p className="mt-6 max-w-3xl text-balance text-3xl font-medium leading-[1.15] tracking-tight text-foreground md:text-5xl">
                {t("Engineering-first software studio and tech academy built in Prishtina.")}
              </p>
            </Reveal>

            <Reveal delay={0.1} variant="fade-up">
              <div className="mt-8 max-w-2xl space-y-5 text-pretty text-[15px] leading-relaxed text-muted-foreground md:text-base">
                <p>
                  {t("Led by")} <span className="text-foreground">{brand.founder.name}</span> (
                  {brand.founder.currentRole} &amp; Master&apos;s student in Software and Computer
                  Engineering at UBT), <BrandWordmark /> brings practical production engineering
                  to local businesses and aspiring developers alike.
                </p>
                <p>
                  On the studio side, we have shipped over 163 websites and custom software systems for
                  local companies — from construction and clinics to barbershops, restaurants, and
                  legal consultancies.
                </p>
                <p>
                  On the academy side, we teach only what we build in production: practical
                  Blockchain, FinTech, and AWS Cloud cohorts with live browser labs, real testnet
                  and mainnet deployments, and verifiable on-chain credentials.
                </p>
              </div>
            </Reveal>
          </div>

          <PrishtinaPhoto />
        </div>

        <Reveal delay={0.1} variant="fade-up" className="mt-16">
          <div className="border-t border-border pt-8">
            <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
              {t("Core stack & focus")}
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-4 text-sm leading-relaxed text-foreground md:grid-cols-2">
              {stackItems.map((item) => (
                <motion.li
                  key={item.text}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group flex items-center gap-3"
                >
                  <span className="flex size-8 items-center justify-center rounded-lg bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                    {item.icon === "code" && <CodeIcon className="size-4" />}
                    {item.icon === "cloud" && <CloudIcon className="size-4" />}
                    {item.icon === "shield" && <ShieldIcon className="size-4" />}
                    {item.icon === "cpu" && <CpuIcon className="size-4" />}
                  </span>
                  <span>{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Values section */}
        <RevealGroup className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {values.map((value, i) => (
            <RevealItem key={t(value.title)} delay={i * 0.08} variant="scale-up">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="group p-6 border border-border bg-background/50 backdrop-blur-sm transition-all hover:border-foreground/20 hover:bg-background hover:shadow-xl hover:shadow-brand/5"
              >
                <motion.div
                  className="absolute top-0 left-0 right-0 h-1 bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500"
                />
                <h4 className="mt-2 text-lg font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
                  {value.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(value.desc)}</p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Return to cool mood trigger */}
        <Reveal className="mt-16 text-center" variant="fade-up" delay={0.3}>
          <div
            id="mood-return-cool"
            data-companion-cue="Enjoying the web? C'mon, let's connect!"
            className="mx-auto max-w-2xl"
          >
            <p className="text-lg font-medium text-foreground">
              Enjoying the web? C&apos;mon,{" "}
              <a
                href="#contact"
                className="text-brand underline decoration-brand/40 underline-offset-4 transition-colors hover:decoration-brand"
              >
                let&apos;s connect!
              </a>
            </p>
            <p className="mt-2 text-sm italic text-muted-foreground">
              {t("Founded in Kosovo by an engineer who builds and teaches.")}
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

/**
 * Prishtina photo: revealed top-to-bottom (clip-path wipe + slow settle zoom) with a
 * scanning accent line. Drop the file at public/images/prishtina.webp; if it is missing
 * the block falls back to a drawn skyline so the layout never breaks.
 */
function PrishtinaPhoto() {
  const reduced = useReducedMotion()
  const [failed, setFailed] = useState(false)
  const wipe = reduced
    ? {}
    : {
        initial: { clipPath: "inset(0 0 100% 0)" },
        whileInView: { clipPath: "inset(0 0 0% 0)" },
        viewport: { once: true, margin: "0px 0px -15% 0px" },
        transition: { duration: 2.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay: 0.2 },
      }
  const settle = reduced
    ? {}
    : {
        initial: { scale: 1.18 },
        whileInView: { scale: 1 },
        viewport: { once: true },
        transition: { duration: 3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay: 0.2 },
      }
  return (
    <figure className="portrait-glow mx-auto">
      <motion.div {...wipe} className="portrait-frame">
        <motion.div
          className="absolute inset-0"
          {...settle}
        >
          {failed ? (
            <SkylineFallback />
          ) : (
            <img
              src="/images/prishtina.webp"
              alt="Aerial view of Prishtina, Kosovo"
              width={1200}
              height={1500}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="size-full object-cover"
            />
          )}
        </motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
      </motion.div>
      <figcaption className="mt-3 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
        Prishtina, Kosovo — where we build
      </figcaption>
    </figure>
  )
}

function SkylineFallback() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="aq-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--brand)" stopOpacity=".25" />
          <stop offset="1" stopColor="var(--background)" stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#aq-sky)" />
      <g fill="currentColor" className="text-foreground/25">
        <rect x="20" y="330" width="46" height="170" />
        <rect x="74" y="290" width="38" height="210" />
        <rect x="120" y="350" width="60" height="150" />
        <rect x="188" y="250" width="34" height="250" />
        <rect x="230" y="320" width="52" height="180" />
        <rect x="292" y="280" width="40" height="220" />
        <rect x="340" y="340" width="50" height="160" />
      </g>
    </svg>
  )
}

// Inline icons to avoid extra imports
function CodeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
}

function CloudIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  )
}

function ShieldIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function CpuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 1h6v6H9z" />
      <path d="M15 17v6h-6v-6" />
    </svg>
  )
}
