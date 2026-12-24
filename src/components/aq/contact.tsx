import { Container, Section } from "@/components/aq/layout";

import Link from "@/components/aq/link"
import { ArrowUpRight, Mail, MapPin, Clock, Phone } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/aq/icons"
import { EagleArtwork, LynxArtwork } from "@/components/aq/companions"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/aq/reveal"
import { brand } from "@/lib/brand"
import { cn } from "@/lib/utils"
import { motion, useReducedMotion } from "motion/react"
import { useLocale } from "@/lib/i18n"

const channels = [
  {
    label: brand.email,
    href: `mailto:${brand.email}`,
    icon: Mail,
    external: false,
    desc: "Fastest response — I read every message",
  },
  {
    label: brand.phone,
    href: brand.phoneHref,
    icon: Phone,
    external: false,
    desc: "Call directly",
  },
  {
    label: "linkedin.com/in/valonzuka",
    href: "https://www.linkedin.com/in/valonzuka",
    icon: LinkedinIcon,
    external: true,
    desc: "Professional network & updates",
  },
  {
    label: "github.com/ValonZuka",
    href: "https://github.com/ValonZuka",
    icon: GithubIcon,
    external: true,
    desc: "Open source & project repos",
  },
]

const infoCards = [
  { icon: MapPin, label: "Based in", value: "Prishtina, Kosovo", desc: "Remote-friendly worldwide" },
  { icon: Clock, label: "Availability", value: "UTC+1 / UTC+2", desc: "Flexible for global clients" },
  { icon: Mail, label: "Response time", value: "< 24 hours", desc: "Direct email, no bots" },
]

export function Contact() {
  const { t } = useLocale()
  const reduced = useReducedMotion()

  return (
    <Section id="contact" data-mood="cool" className="relative">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <Reveal variant="fade-up">
            <div>
              <TextReveal
                split="words"
                stagger={0.05}
                duration={0.5}
                as="p"
                className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
              >
                {t("Contact")}
              </TextReveal>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
                {t("Let's work together")}
              </h2>
              <p className="mt-4 max-w-sm text-pretty leading-relaxed text-muted-foreground">
                Have a project, an infrastructure question, or a security review in mind? The
                fastest way to reach me is a direct email — I read and respond to every message
                myself.
              </p>
              <ContactFusion reduced={reduced} />
            </div>
          </Reveal>

          <div className="flex flex-col gap-5 lg:col-start-2">
            <Reveal variant="fade-up">
              <motion.div
                whileHover={reduced ? {} : { y: -3 }}
                transition={{ type: "spring", stiffness: 360, damping: 20 }}
                className="flex items-center gap-4 rounded-xl border border-brand/30 bg-card/80 p-4 shadow-[0_0_30px_-18px_var(--brand)] backdrop-blur-xs"
              >
                <div className="contact-avatar-frame size-[76px] shrink-0 rounded-2xl border-2 border-brand/50 bg-secondary p-1 shadow-lg">
                  <img
                    src="/images/lonzi.webp"
                    alt={brand.founder.name}
                    width="96"
                    height="96"
                    loading="lazy"
                    decoding="async"
                    className="size-full rounded-[0.8rem] object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-foreground">{brand.founder.name}</p>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-500">
                      {t("Online")}
                    </span>
                  </div>
                  <p className="mt-1 truncate font-mono text-[11px] text-muted-foreground">
                    &gt; ready_to_build --stack=cloud,web3
                    <motion.span
                      animate={reduced ? { opacity: 1 } : { opacity: [1, 0, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="ml-0.5 inline-block text-brand"
                    >
                      _
                    </motion.span>
                  </p>
                </div>
              </motion.div>
            </Reveal>

            <RevealGroup className="flex flex-col gap-4" stagger={0.08}>
              {channels.map(({ label, href, icon: Icon, external, desc }) => (
                <RevealItem key={href} variant="fade-up" y={10}>
                  <motion.div
                    className="group"
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <Link
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group relative flex min-w-0 flex-wrap items-center justify-between gap-4 border border-border p-5 transition-colors hover:border-foreground/30 hover:bg-secondary/60"
                    >
                      <motion.div className="absolute left-0 top-0 bottom-0 w-1 origin-bottom scale-y-0 bg-brand transition-transform duration-500 group-hover:scale-y-100" />
                      <span className="relative inline-flex min-w-0 items-center gap-3 text-sm font-medium text-foreground">
                        <motion.span
                          className="flex size-10 items-center justify-center rounded-lg bg-secondary/50 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground"
                          whileHover={{ scale: 1.1, rotate: reduced ? 0 : 6 }}
                          transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        >
                          <Icon className="size-4 shrink-0" />
                        </motion.span>
                        <span className="min-w-0 [overflow-wrap:anywhere]">
                          {label}
                        </span>
                      </span>
                      <motion.div className="hidden items-center gap-2 text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 sm:flex">
                        <span>{t(desc)}</span>
                        {external && <ArrowUpRight className="size-3.5" />}
                      </motion.div>
                      <motion.span
                        className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary/50 text-muted-foreground transition-colors group-hover:bg-brand group-hover:text-brand-foreground"
                        whileHover={{ scale: 1.1, rotate: reduced ? 0 : 90 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      >
                        <ArrowUpRight className="size-4" />
                      </motion.span>
                    </Link>
                    {label === brand.email && (
                      <a
                        href="mailto:valonzuka1@gmail.com"
                        className="mt-1 hidden text-right text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline group-hover:block group-focus-within:block"
                      >
                        valonzuka1@gmail.com
                      </a>
                    )}
                  </motion.div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          {/* Info cards */}
          <RevealGroup className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-2" stagger={0.06}>
            {infoCards.map((card, i) => (
              <RevealItem key={card.label} delay={i * 0.06} variant="scale-up">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="group p-5 border border-border bg-background/50 backdrop-blur-sm transition-colors hover:border-foreground/20 hover:bg-background"
                >
                  <div className="flex items-center gap-3">
                    <span className={cn("size-10 flex items-center justify-center rounded-xl bg-brand/10 text-brand", card.icon === Clock && "bg-primary/10 text-primary")}>
                      <card.icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{t(card.label)}</p>
                      <p className="text-sm font-medium text-foreground">{card.value}</p>
                      <p className="text-xs text-muted-foreground">{t(card.desc)}</p>
                    </div>
                  </div>
                </motion.div>
              </RevealItem>
            ))}
          </RevealGroup>

        </div>

        {/* CTA */}
        <Reveal className="mt-20 text-center" variant="fade-up" delay={0.3}>
          <div className="max-w-xl mx-auto p-8 border border-border bg-background/50 backdrop-blur-sm">
            <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
              {t("Ready to start?")}
            </p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight text-foreground md:text-3xl">
              {t("Send a brief — I'll reply with a plan and timeline within 24 hours.")}
            </h3>
            <motion.div
              className="mt-6 inline-flex"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Link
                href={`mailto:${brand.email}?subject=Project%20Inquiry&body=Hi%20Valon%2C%0A%0AI%27d%20like%20to%20discuss%3A%0A%0A-%20Project%20type%3A%20%5Bwebsite%20%2F%20web%20app%20%2F%20POS%20%2F%20API%20%2F%20security%20review%20%2F%20other%5D%0A-%20Timeline%3A%20%5Basap%20%2F%201%20month%20%2F%20flexible%5D%0A-%20Budget%20range%3A%20%5Boptional%5D%0A%0AThanks!`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-brand-foreground rounded-lg font-medium hover:bg-brand/90 transition-colors"
              >
                {t("Start a conversation")}
                <ArrowUpRight className="size-4" />
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

const fusionSparks = [
  [-112, -58],
  [-78, 8],
  [-54, 72],
  [-16, -90],
  [24, 84],
  [58, -72],
  [82, 16],
  [116, 56],
] as const

function ContactFusion({ reduced }: { reduced: boolean | null }) {
  return (
    <figure
      aria-label="AQUILYNX logo fusion animation"
      className="relative mt-8 flex h-60 w-full max-w-sm items-center justify-center overflow-hidden"
    >
      <motion.span
        aria-hidden="true"
        initial={reduced ? false : { scale: 0.65, opacity: 0.2 }}
        whileInView={reduced ? {} : { scale: [0.7, 1.2, 0.85], opacity: [0.2, 0.65, 0.25] }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 2.4, repeat: reduced ? 0 : Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/10 blur-2xl"
      />

      {!reduced && (
        <>
          <motion.span
            aria-hidden="true"
            initial={{ x: -96, y: -40, rotate: -35, scale: 0.8, opacity: 0 }}
            whileInView={{
              x: [-96, -68, -30, 0],
              y: [-40, -76, 24, 0],
              rotate: [-35, 40, 180, 360],
              scale: [0.8, 1, 0.72, 0.18],
              opacity: [0, 1, 1, 0],
            }}
            viewport={{ once: false, amount: 0.6 }}
            transition={{ duration: 3.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          >
            <EagleArtwork className="w-32 text-amber-300 drop-shadow-lg" />
          </motion.span>
          <motion.span
            aria-hidden="true"
            initial={{ x: 96, y: 40, rotate: 35, scale: 0.8, opacity: 0 }}
            whileInView={{
              x: [96, 68, 30, 0],
              y: [40, 76, -24, 0],
              rotate: [35, -40, -180, -360],
              scale: [0.8, 1, 0.72, 0.18],
              opacity: [0, 1, 1, 0],
            }}
            viewport={{ once: false, amount: 0.6 }}
            transition={{ duration: 3.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          >
            <LynxArtwork className="w-28 text-amber-200 drop-shadow-lg" />
          </motion.span>
          {fusionSparks.map(([x, y], index) => (
            <motion.span
              key={`${x}-${y}`}
              aria-hidden="true"
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              whileInView={{ x, y, scale: [0, 1.4, 0], opacity: [0, 1, 0] }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.1, delay: 3.1 + index * 0.06, ease: "easeOut" }}
              className="absolute left-1/2 top-1/2 size-2 rounded-full bg-amber-300 shadow-lg shadow-amber-400/70"
            />
          ))}
        </>
      )}

      <motion.div
        initial={reduced ? false : { scale: 0.2, rotate: -120, opacity: 0 }}
        whileInView={
          reduced ? {} : { scale: [0.2, 1.12, 1], rotate: [-120, 10, 0], opacity: [0, 1, 1] }
        }
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.2, delay: 3.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-1/2 top-1/2 z-20 flex h-40 w-64 -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-lg border border-amber-300/40 bg-black shadow-[0_0_24px_rgba(245,190,70,0.2)]"
      >
        <motion.span
          aria-hidden="true"
          initial={reduced ? false : { scale: 0.7, rotate: 0, opacity: 0 }}
          whileInView={
            reduced
              ? {}
              : {
                  scale: [0.7, 1.35, 1],
                  rotate: [0, 180, 360],
                  opacity: [0, 0.8, 0.4],
                }
          }
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.5, delay: 3.7, ease: "easeOut" }}
          className="absolute size-36 rounded-full border border-amber-300/70 shadow-[0_0_30px_rgba(251,191,36,0.25)]"
        />
        <img
          src="/images/png-crops/aquilynx-full-logo.webp"
          alt="AQUILYNX logo"
          width="1344"
          height="756"
          loading="lazy"
          decoding="async"
          className="relative z-10 w-full object-contain drop-shadow-[0_0_18px_rgba(245,190,70,0.6)]"
        />
      </motion.div>
    </figure>
  )
}
