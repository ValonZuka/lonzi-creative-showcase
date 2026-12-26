import { Container, Section } from "@/components/aq/layout";

import { HolidayBackdrop, HolidayBadge, HolidayFrameOverlay, HolidayScene } from "@/components/aq/holiday-scene"
import Link from "@/components/aq/link"
import { ArrowRight, MapPin } from "lucide-react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import { Button } from "@/components/aq/ui/button"
import { GithubIcon, LinkedinIcon } from "@/components/aq/icons"
import { Reveal, TextReveal } from "@/components/aq/reveal"
import { BrandWordmark } from "@/components/aq/brand-wordmark"
import { brand } from "@/lib/brand"
import { useLocale } from "@/lib/i18n"

const pillars = [
  { suffix: " Studio", desc: "Websites, POS & Full-Stack Systems" },
  { suffix: " Academy", desc: "Blockchain, FinTech & AWS Online Cohorts" },
  { suffix: " Labs", desc: "Cloud, Security & Web3 Products" },
]

export function Hero() {
  const { t } = useLocale()
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const heroParallax = useTransform(scrollY, [0, 500], [0, 80])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.6])

  return (
    <Section id="top" data-mood="cool" className="hero-section relative overflow-hidden border-b border-border">
      {/* Luxury winter aurora + multi-depth snowfall */}
      <HolidayBackdrop />

      {/* Ambient background glow */}
      <motion.div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{ y: heroParallax, opacity: heroOpacity }}
        aria-hidden="true"
      >
        <div className="absolute top-1/4 left-1/4 size-[600px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 size-[500px] rounded-full bg-primary/5 blur-3xl" />
      </motion.div>

      {/* Scrolling lynx motif - more prominent on hero, moved lower */}
      <motion.div
        className="absolute top-1/3 right-10 size-[min(30vw,280px)] opacity-5 pointer-events-none"
        style={{ y: heroParallax }}
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 0.05, scale: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        data-mascot="lynx"
      >
        <svg
          viewBox="0 0 400 260"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.1}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M96 58 L84 14 L118 44" />
          <path d="M232 44 L266 14 L254 58" />
          <path d="M84 58 C70 90 74 128 108 148 C118 154 132 158 150 159" />
          <path d="M254 58 C268 90 264 128 230 148 C220 154 206 158 188 159" />
          <path d="M108 148 C126 168 212 168 230 148" />
          <path d="M150 159 C156 170 182 170 188 159" />
          <path d="M112 150 C90 176 78 214 92 246" />
          <path d="M226 150 C260 168 300 172 330 158" />
          <path d="M330 158 C352 148 366 130 372 108" />
          <path d="M118 152 C110 180 104 210 98 244" />
          <path d="M330 158 C338 172 336 186 322 194" />
          <path d="M148 122 L128 118" />
          <path d="M148 130 L126 132" />
          <path d="M190 122 L210 118" />
          <path d="M190 130 L212 132" />
        </svg>
      </motion.div>

      {/* Eagle motif - lower left */}
      <motion.div
        className="absolute top-1/2 left-10 size-[min(25vw,220px)] opacity-5 pointer-events-none"
        style={{ y: heroParallax }}
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.8, y: -40 }}
        animate={{ opacity: 0.05, scale: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        data-mascot="eagle"
      >
        <svg
          viewBox="0 0 400 260"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.1}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Wings spread */}
          <path d="M50 130 C80 100 140 90 200 100 C220 95 240 95 260 110" />
          <path d="M350 130 C320 100 260 90 200 100 C180 95 160 95 140 110" />
          {/* Body */}
          <path d="M200 100 C205 115 205 150 195 180" />
          <path d="M195 180 C190 195 185 205 180 210" />
          {/* Head */}
          <path d="M195 105 C198 100 205 98 210 102 C215 105 212 112 205 115" />
          {/* Beak */}
          <path d="M210 102 L222 108 L210 112" />
          {/* Tail */}
          <path d="M190 180 C170 185 160 190 150 200" />
          <path d="M195 180 C215 185 225 190 235 200" />
          {/* Feet */}
          <path d="M195 180 L188 200" />
          <path d="M195 180 L202 200" />
        </svg>
      </motion.div>

      <Container>
        <Reveal variant="fade-up">
          <TextReveal
            split="words"
            stagger={0.05}
            duration={0.6}
            as="p"
            className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
          >
            {`${t("Prishtina, Kosovo")} · ${t(brand.tagline)}`}
          </TextReveal>
        </Reveal>

        <div className="hero-intro-grid">
        <div className="min-w-0">
        <Reveal delay={0.06} variant="slide-up" duration={0.9}>
          <h1 className="mt-6 text-balance text-[16vw] font-medium leading-[0.95] tracking-tight text-foreground sm:text-7xl md:text-8xl lg:text-[7.5rem]">
            <BrandWordmark />
          </h1>
        </Reveal>

        {/* Sub-heading: Studio / Academy / Labs - smaller */}
        <Reveal delay={0.1} variant="fade-up" duration={0.6}>
          <p className="mt-4 text-sm font-medium tracking-[0.12em] text-muted-foreground uppercase">
            {t("Studio · Academy · Labs")}
          </p>
        </Reveal>

        <div className="mt-8 max-w-3xl">
          <Reveal delay={0.12} variant="fade-up" className="hero-copy-reveal">
            <div className="hero-copy">
              <TextReveal
                split="words"
                stagger={0.03}
                duration={0.5}
                delay={0.1}
                as="p"
                className="hero-lead max-w-xl text-balance text-2xl font-medium leading-tight text-muted-foreground md:text-3xl"
              >
                {t("Software engineering, cloud & security systems — and practical tech education.")}
              </TextReveal>

              <Reveal delay={0.2} variant="fade-up" y={12} className="hero-description">
                <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                  {t("We build production web applications and business software for local and international teams, and train the next wave of engineers through hands-on online cohorts in Blockchain, FinTech, and AWS Cloud.")}
                </p>
              </Reveal>

              <Reveal delay={0.28} variant="slide-up" y={8} className="hero-cta">
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <MagneticButton>
                    <Button
                      size="lg"
                      render={<Link href="#academy" onClick={(event) => {
                        event.preventDefault()
                        const target = document.getElementById("academy")
                        if (!target) return
                        if (window.location.hash) {
                          window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`)
                        }
                        target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })
                      }} />}
                      nativeButton={false}
                    >
                      {t("Explore Academy")}
                      <ArrowRight className="size-4" data-icon="inline-end" />
                    </Button>
                  </MagneticButton>
                  <MagneticButton>
                    <Button
                      size="lg"
                      variant="outline"
                      render={<Link href="#work" />}
                      nativeButton={false}
                    >
                      {t("163+ Websites Made")}
                    </Button>
                  </MagneticButton>
                </div>
              </Reveal>

              <Reveal delay={0.36} variant="fade-up" y={6} className="hero-social">
                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-4" />
                    {t("Kosovo · Remote")}
                  </span>
                  <MagneticLink href={brand.github} target="_blank" rel="noopener noreferrer">
                    <GithubIcon className="size-4" />
                    GitHub
                  </MagneticLink>
                  <MagneticLink href={brand.linkedin} target="_blank" rel="noopener noreferrer">
                    <LinkedinIcon className="size-4" />
                    LinkedIn
                  </MagneticLink>
                </div>
              </Reveal>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="hero-pillars mt-10" variant="fade-up" duration={0.8}>
            <div className="flex flex-col gap-8">
              <ul className="divide-y divide-border border-y border-border">
                {pillars.map((pillar, i) => (
                  <RevealItem key={pillar.suffix} delay={i * 0.08} variant="fade-in">
                    <li className="group grid grid-cols-1 gap-1 py-4 transition-colors sm:grid-cols-[minmax(12rem,0.75fr)_1fr] sm:gap-8">
                      <p className="text-base font-medium leading-snug text-foreground transition-colors group-hover:text-brand md:text-lg">
                        <BrandWordmark suffix={pillar.suffix} />
                      </p>
                      <p className="text-sm text-muted-foreground">{pillar.desc}</p>
                    </li>
                  </RevealItem>
                ))}
              </ul>

              <RevealItem delay={0.24} variant="fade-in">
                <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <span className="relative flex size-2">
                    <motion.span
                      className="absolute inline-flex size-full rounded-full bg-brand/50"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <span className="relative inline-flex size-2 rounded-full bg-brand" />
                  </span>
                  {t("Blockchain Fundamentals · Applications open")}
                </div>
              </RevealItem>
            </div>
          </Reveal>
        </div>
        </div>
        <motion.figure
          className="hero-art"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-video-frame hero-video-winter">
            <HolidayFrameOverlay />
            <video
              className="hero-brand-video"
              aria-label={`${brand.name} logo animation`}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src="/images/VIDEO.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="hero-under-video">
            <div className="hero-under-copy">
              <HolidayBadge />
              <figcaption className="hero-slogan-shine">{t(brand.heroSlogan)}</figcaption>
            </div>
            <HolidayScene />
          </div>
        </motion.figure>
        </div>
      </Container>
    </Section>
  )
}

/* Magnetic hover effect for buttons and links */
function MagneticButton({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  )
}

function MagneticLink({
  children,
  ...props
}: {
  children: React.ReactNode
  href: string
  target?: string
  rel?: string
}) {
  return (
    <motion.a
      {...props}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
    >
      {children}
    </motion.a>
  )
}

function RevealItem({
  children,
  delay = 0,
  variant = "fade-up",
  y = 16,
}: {
  children: React.ReactNode
  delay?: number
  variant?: "fade-up" | "fade-in" | "slide-up" | "scale-up" | "slide-left" | "slide-right"
  y?: number
}) {
  const variants = {
    "fade-up": { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 } },
    "fade-in": { initial: { opacity: 0 }, animate: { opacity: 1 } },
    "slide-up": { initial: { opacity: 0, y: y + 10 }, animate: { opacity: 1, y: 0 } },
    "scale-up": { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 } },
    "slide-left": { initial: { opacity: 0, x: -y }, animate: { opacity: 1, x: 0 } },
    "slide-right": { initial: { opacity: 0, x: y }, animate: { opacity: 1, x: 0 } },
  }

  return (
    <motion.div
      variants={variants[variant]}
      initial="initial"
      animate="animate"
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
