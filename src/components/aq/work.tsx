import { useEffect, useRef, useState } from "react"
import { Container, Section } from "@/components/aq/layout";
import { StudioNetworkCanvas } from "@/components/aq/studio-canvas";

import Link from "@/components/aq/link"
import Image from "@/components/aq/image"
import { ArrowUpRight, Building2, CheckCircle2 } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Badge } from "@/components/aq/ui/badge"
import { GithubIcon } from "@/components/aq/icons"
import { featuredProjects, localBusinessSectors, otherProjects } from "@/lib/projects"
import type { Project } from "@/lib/projects"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/aq/reveal"
import { BrandWordmark } from "@/components/aq/brand-wordmark"
import { cn } from "@/lib/utils"
import { useLocale } from "@/lib/i18n"

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const { t } = useLocale()
  const reduced = useReducedMotion()

  return (
    <RevealItem className="h-full" variant="fade-in">
      <motion.article
        className="featured-project-card group relative z-0 flex h-full flex-col overflow-hidden border border-border transition-[border-color,box-shadow] duration-300 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10"
        whileHover={reduced ? {} : { y: -8, scale: 1.012, zIndex: 5 }}
        whileTap={reduced ? {} : { scale: 0.99 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
      >
        {project.image && (
          <div className="project-image relative aspect-[16/10] overflow-hidden border-b border-border">
            <Image
              src={project.image}
              alt={`Abstract visual representing ${t(project.name)}`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />
          </div>
        )}

        <div className="flex flex-1 flex-col p-6 md:p-7">
          <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="mt-3 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
            <BrandWordmark text={t(project.category)} />
          </p>
          <div className="mt-3 flex items-center gap-3">
            <h3 className="text-2xl font-medium tracking-tight text-foreground md:text-3xl">
              {t(project.name)}
            </h3>
            {project.status && (
              <Badge variant="secondary" className="font-mono text-[11px]">
                {t(project.status)}
              </Badge>
            )}
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {t("Problem")}
              </p>
              <p className="mt-1.5 text-pretty text-[15px] leading-relaxed text-foreground">
                {t(project.problem)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {t("What I built")}
              </p>
              <p className="mt-1.5 text-pretty text-[15px] leading-relaxed text-foreground">
                {t(project.built)}
              </p>
            </div>
            {project.note && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm italic leading-relaxed text-muted-foreground"
              >
                {t(project.note)}
              </motion.p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((tech, i) => (
              <RevealItem key={tech} delay={i * 0.03} variant="scale-up" duration={0.3}>
                <motion.span
                  whileHover={{ y: -2, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    {tech}
                  </Badge>
                </motion.span>
              </RevealItem>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-5 border-t border-border pt-6">
            <MagneticLink href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
                <GithubIcon className="size-4" />
                {t("View source")}
              </span>
            </MagneticLink>
            {project.liveUrl && (
              <MagneticLink href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
                  {t("Live demo")}
                  <ArrowUpRight className="size-3.5" />
                </span>
              </MagneticLink>
            )}
          </div>
        </div>
      </motion.article>
    </RevealItem>
  )
}

function CompactProject({ project, className }: { project: Project; className?: string | undefined }) {
  const { t } = useLocale()
  return (
    <RevealItem className={cn("h-full", className)} variant="fade-up" y={20}>
      <motion.article
        className="project-card group relative z-0 flex h-full flex-col border border-border p-7 transition-all duration-300 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10"
        whileHover={{ y: -8, scale: 1.015, zIndex: 5 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
      >
        {/* Subtle top accent bar */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-1 bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
        />

        <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
          <BrandWordmark text={t(project.category)} />
        </p>
        <div className="mt-3 flex items-center gap-3">
          <h3 className="text-xl font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
            {t(project.name)}
          </h3>
          {project.status && (
            <Badge variant="secondary" className="font-mono text-[11px]">
              {t(project.status)}
            </Badge>
          )}
        </div>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
          {t(project.problem)}
        </p>
        <p className="mt-3 text-pretty text-[15px] leading-relaxed text-foreground">
          {t(project.built)}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech, i) => (
            <RevealItem key={tech} delay={i * 0.03} variant="scale-up" duration={0.3}>
              <motion.span
                whileHover={{ y: -2, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Badge variant="secondary" className="font-mono text-[11px]">
                  {tech}
                </Badge>
              </motion.span>
            </RevealItem>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-5 pt-1 border-t border-border">
          <MagneticLink href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
              <GithubIcon className="size-4" />
              {t("View source")}
            </span>
          </MagneticLink>
          {project.liveUrl && (
            <MagneticLink href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
                {t("Live demo")}
                <ArrowUpRight className="size-3.5" />
              </span>
            </MagneticLink>
          )}
        </div>
      </motion.article>
    </RevealItem>
  )
}

// Each sector drifts inside its own grid cell. Amplitudes are smaller than half the
// grid gaps, so neighbours can never touch while everything keeps moving.
const SECTOR_MOTION = [
  { dx: 22, dy: -18, dur: 9, delay: -2, r: -1.4, lift: "lg:translate-y-0" },
  { dx: -20, dy: 22, dur: 11, delay: -6, r: 1.2, lift: "lg:-translate-y-6" },
  { dx: 24, dy: -20, dur: 10, delay: -4, r: -1, lift: "lg:-translate-y-3" },
  { dx: -22, dy: 18, dur: 12, delay: -9, r: 1.5, lift: "lg:translate-y-4" },
  { dx: 20, dy: -22, dur: 8.5, delay: -1, r: -1.3, lift: "lg:translate-y-6" },
  { dx: -24, dy: 20, dur: 13, delay: -7, r: 1, lift: "lg:translate-y-6" },
]

function SectorCard({ item, index }: { item: { sector: string; scope: string }; index: number }) {
  const { t } = useLocale()
  const m = SECTOR_MOTION[index % SECTOR_MOTION.length]!
  return (
    <RevealItem variant="fade-up" y={16} className={cn("transition-transform duration-700", m.lift)}>
      <div
        className="sector-float project-card group relative border border-border p-5 transition-colors hover:border-foreground/25 hover:bg-background/50 hover:shadow-md"
        style={
          {
            "--dx": `${m.dx}px`,
            "--dy": `${m.dy}px`,
            "--dur": `${m.dur}s`,
            "--delay": `${m.delay}s`,
            "--r0": `${m.r}deg`,
          } as React.CSSProperties
        }
      >
        <span aria-hidden="true" className="sector-node" data-tone={index % 2 === 0 ? "blue" : "red"} />
        <p className="text-sm font-medium text-foreground transition-colors group-hover:text-brand">{t(item.sector)}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t(item.scope)}</p>
      </div>
    </RevealItem>
  )
}

function ChainLinksOverlay({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const [geometry, setGeometry] = useState<{
    width: number
    height: number
    points: Array<{ x: number; y: number }>
  }>({ width: 0, height: 0, points: [] })

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const measure = () => {
      const containerRect = el.getBoundingClientRect()
      const cardEls = Array.from(el.querySelectorAll<HTMLElement>("[data-chain-node]"))
      const points = cardEls.map((card) => {
        const r = card.getBoundingClientRect()
        return {
          x: r.left - containerRect.left + r.width / 2,
          y: r.top - containerRect.top + r.height / 2,
        }
      })
      setGeometry({
        width: containerRect.width,
        height: containerRect.height,
        points,
      })
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener("resize", measure, { passive: true })

    return () => {
      ro.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [containerRef])

  if (geometry.points.length < 2 || geometry.width === 0) return null

  return (
    <svg
      aria-hidden="true"
      width={geometry.width}
      height={geometry.height}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible"
    >
      {geometry.points.slice(0, -1).map((from, i) => {
        const to = geometry.points[i + 1]
        if (!to) return null
        const midX = (from.x + to.x) / 2
        const d = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`
        return (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="var(--brand)"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
            className="chain-link-path"
          />
        )
      })}
      {geometry.points.map((pt, i) => (
        <circle
          key={i}
          cx={pt.x}
          cy={pt.y}
          r="5"
          fill="var(--background)"
          stroke="var(--brand)"
          strokeWidth="2"
        />
      ))}
    </svg>
  )
}

export function Work() {
  const { t } = useLocale()
  const chainContainerRef = useRef<HTMLDivElement>(null)

  return (
    <Section id="work" data-mood="blockchain" data-theme="tron" className="work-section relative border-b border-border overflow-hidden">
      <StudioNetworkCanvas />

      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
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
              {t("Studio & Labs")}
            </TextReveal>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
              {t("Products & client systems")}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {t("Full-stack business software, security & Web3 engineering, plus over 163 websites made for local businesses across Kosovo.")}
            </p>
          </div>
        </Reveal>

        <div className="featured-project-grid mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.slug} project={project} index={index} />
          ))}
        </div>

        <RevealGroup className="project-grid mt-24 grid grid-cols-1 items-stretch gap-5 md:mt-32 md:grid-cols-2" stagger={0.08}>
          {otherProjects.map((project, index) => (
            <CompactProject
              key={project.slug}
              project={project}
              className={index > 0 ? "hidden md:block" : undefined}
            />
          ))}
        </RevealGroup>

        <Reveal className="mt-20 hidden border-t border-border pt-14 md:block" variant="fade-up">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <TextReveal
                split="words"
                stagger={0.04}
                duration={0.4}
                as="p"
                className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
              >
                163+ Websites Made
              </TextReveal>
              <h3
                data-companion-cue="Have you ever watched TRON?"
                className="mt-2 text-xl font-medium tracking-tight text-foreground md:text-2xl"
              >
                {t("Local sectors where we built a digital presence")}
              </h3>
            </div>
            <MagneticLink href="#contact">
              <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
                {t("Request live examples / a quote")}
                <ArrowUpRight className="size-3.5" />
              </span>
            </MagneticLink>
          </div>

          <RevealGroup className="sector-field mt-12 grid grid-cols-1 gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12" stagger={0.1}>
            {localBusinessSectors.map((item, i) => (
              <SectorCard key={t(item.sector)} item={item} index={i} />
            ))}
          </RevealGroup>
        </Reveal>

        <Reveal className="mt-10 hidden md:block" variant="slide-up">
          <MagneticLink href="https://github.com/ValonZuka" target="_blank" rel="noopener noreferrer">
            <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
              {t("View all repositories on GitHub")}
              <ArrowUpRight className="size-3.5" />
            </span>
          </MagneticLink>
        </Reveal>

        {/* Software Business section */}
        <Reveal className="mt-20 hidden border-t border-border pt-14 md:block" variant="fade-up">
          <div>
            <TextReveal
              split="words"
              stagger={0.04}
              duration={0.4}
              as="p"
              className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
            >
              Software Business &amp; Client Work
            </TextReveal>
            <h3 className="mt-2 text-xl font-medium tracking-tight text-foreground md:text-2xl">
              Products built for clients &amp; internal ventures
            </h3>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Custom business software delivered with full ownership. Client projects shown with permission.
            </p>
          </div>

          <div ref={chainContainerRef} className="relative mt-10">
            <ChainLinksOverlay containerRef={chainContainerRef} />
            <RevealGroup className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {/* Client work cards */}
            {[
              {
                name: "Atlas Fizioterapi",
                desc: "Clinic management system — appointments, patient records, treatment plans, billing.",
                status: "Launched",
                statusColor: "bg-success/10 text-success",
                icon: Building2,
              },
              {
                name: "AS Sokoli GmbH",
                desc: "Construction portfolio & procurement platform — project tracking, tender management, document vault.",
                status: "Launched",
                statusColor: "bg-success/10 text-success",
                icon: Building2,
              },
              {
                name: "Restaurant Ordering",
                desc: "Whisk-Takers — role-based order, product, and staff workflows.",
                status: "Launched",
                statusColor: "bg-success/10 text-success",
                icon: Building2,
              },
            ].map((client, i) => (
              <RevealItem key={client.name} delay={i * 0.08} variant="fade-up" y={20}>
                <motion.article
                  data-chain-node
                  className="project-card group relative z-0 flex h-full flex-col border border-border bg-card/85 p-7 backdrop-blur-xs transition-all duration-300 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10"
                  whileHover={{ y: -8, scale: 1.015, zIndex: 5 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                >
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-1 bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <div className="flex items-center gap-3 mb-4">
                    <span className={cn("size-10 flex items-center justify-center rounded-xl bg-brand/10 text-brand", client.icon === Building2 && "text-brand")}>
                      <client.icon className="size-5" />
                    </span>
                    <Badge variant="secondary" className={cn("font-mono text-[11px]", client.statusColor)}>
                      {client.status}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
                    {client.name}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {client.desc}
                  </p>
                </motion.article>
              </RevealItem>
            ))}

            {/* Suggested products */}
            {[
              {
                name: "Rent-A-Car",
                desc: "Booking + fleet management system for vehicle rentals.",
                status: "In progress",
                statusColor: "bg-warning/10 text-warning",
              },
              {
                name: "Auto Import Listings",
                desc: "Korean vehicle listings & import management platform.",
                status: "Prototype",
                statusColor: "bg-info/10 text-info",
              },
              {
                name: "Pharmacy & Clinic Suite",
                desc: "Records, stock management, and appointment reminders.",
                status: "Coming soon",
                statusColor: "bg-planned/10 text-planned",
              },
              {
                name: "AND MANY MORE",
                desc: "163+ websites made across hospitality, healthcare, legal, retail, and more.",
                status: "Release",
                statusColor: "bg-success/10 text-success",
              },
            ].map((product, i) => (
              <RevealItem key={product.name} delay={(i + 3) * 0.08} variant="fade-up" y={20}>
                <motion.article
                  data-chain-node
                  className="project-card group relative z-0 flex h-full flex-col border border-border bg-card/85 p-7 backdrop-blur-xs transition-all duration-300 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10"
                  whileHover={{ y: -8, scale: 1.015, zIndex: 5 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                >
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-1 bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <div className="flex items-center gap-3 mb-4">
                    <span className="size-10 flex items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <CheckCircle2 className="size-5" />
                    </span>
                    <Badge variant="secondary" className={cn("font-mono text-[11px]", product.statusColor)}>
                      {product.status}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {product.desc}
                  </p>
                </motion.article>
              </RevealItem>
            ))}
            </RevealGroup>
          </div>
        </Reveal>

      </Container>
    </Section>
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
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-flex"
    >
      {children}
    </motion.a>
  )
}
