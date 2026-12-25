import { useEffect, useState } from "react"
import { Container, Section } from "@/components/aq/layout";

import Link from "@/components/aq/link"
import { ArrowUpRight, CheckCircle2, ShieldCheck, Users, Award, BookOpen, Cloud, Globe, BadgeCheck } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Badge } from "@/components/aq/ui/badge"
import { Button } from "@/components/aq/ui/button"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/aq/reveal"
import { bundles, courses } from "@/lib/courses"
import { brand } from "@/lib/brand"
import { BrandWordmark } from "@/components/aq/brand-wordmark"
import { cn } from "@/lib/utils"
import { AnimatedCounter } from "@/components/aq/animated-counter"
import { useLocale } from "@/lib/i18n"
import { offerStage } from "@/lib/offer"
import { ApplyChooser } from "@/components/aq/apply-chooser"

const courseIcons = [
  { icon: BookOpen, color: "text-brand", note: "Get certified." },
  { icon: Users, color: "text-primary", note: "Build the future of finance." },
  { icon: Award, color: "text-foreground", note: "Come build infrastructure. Become a blue team." },
]

export function Academy() {
  const { t } = useLocale()
  const reducedMotion = useReducedMotion()

  return (
    <Section id="academy" data-mood="edu" data-theme="notebook" className="academy-section relative border-b border-border">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 right-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <Container>
        <Reveal variant="fade-up">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                <BrandWordmark text={brand.subBrands.academy} />
              </p>

              <Reveal delay={0.06} variant="slide-up" duration={0.7}>
                <h2
                  data-companion-cue="Take the deal — build your next skill!"
                  className="mt-3 text-3xl font-medium tracking-tight text-foreground md:text-4xl"
                >
                  {t("Practical online courses with live labs & Polygon certification")}
                </h2>
              </Reveal>

              <Reveal delay={0.12} variant="fade-up">
                <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                  {t("Learn by building: weekly hands-on labs in our interactive platform, with nine live tools, weekly assignments, and a final project presentation.")}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.18} variant="slide-up" className="shrink-0 md:mt-0">
              <MagneticButton>
<<<<<<< HEAD
                <ApplyButton />
=======
                <Button variant="outline" render={<Link href="mailto:contact@aquilynx.tech?subject=Academy%20application" />} nativeButton={false} ripple>
                  {t("Apply to Academy")}
                  <ArrowUpRight className="size-4" data-icon="inline-end" />
                </Button>
>>>>>>> 558781a51593a5e0bc4746c3df015a5340be980a
              </MagneticButton>
            </Reveal>
          </div>
        </Reveal>

        {/* Course Stats Bar */}
        <RevealGroup delayChildren={0.15} stagger={0.06} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { value: 40, label: "hours", desc: "per course", icon: BookOpen, color: "text-brand" },
            { value: 9, label: "tools", desc: "live", icon: Users, color: "text-primary" },
            { value: 2, label: "levels", desc: "certification", icon: Award, color: "text-warning" },
          ].map((stat, i) => (
            <RevealItem key={stat.label} delay={i * 0.06} variant="scale-up">
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="flex items-center gap-4 p-5 border border-border bg-background/50 backdrop-blur-sm transition-colors hover:border-foreground/20 hover:bg-background"
              >
                <span className={cn("size-10 flex items-center justify-center rounded-xl bg-brand/10", stat.color)}>
                  <stat.icon className="size-5" />
                </span>
                <div>
                  <AnimatedCounter
                    value={stat.value}
                    duration={1.5}
                    delay={i * 0.2}
                    className="text-2xl font-mono font-medium tracking-tight text-foreground"
                    suffix={`+ ${t(stat.label)}`}
                  />
                  <p className="text-xs text-muted-foreground">{t(stat.desc)}</p>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>

        <RevealGroup className="course-grid mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {courses.map((course, courseIndex) => (
            <RevealItem key={course.id} className="h-full" delay={courseIndex * 0.08} variant="fade-in">
              <CourseCard course={course} iconConfig={courseIcons[courseIndex % courseIcons.length]!} />
            </RevealItem>
          ))}
        </RevealGroup>


        {/* Bundles + 2-Tier Certification Callout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 lg:self-start" variant="fade-up" delay={0.1}>
            <div className="border border-border p-7">
              <TextReveal
                split="words"
                stagger={0.04}
                duration={0.4}
                as="p"
                className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
              >
                {t("Course bundles")}
              </TextReveal>
              <RevealGroup className="mt-6 flex flex-col gap-6" stagger={0.08}>
                {bundles.map((bundle, i) => (
                  <RevealItem key={t(bundle.name)} delay={i * 0.05} variant="slide-left" y={10}>
                    <motion.div
                      whileHover={{ x: 4, y: -2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border/80 bg-background/50 p-4 transition-colors hover:border-foreground/25 hover:bg-background group"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground group-hover:text-brand transition-colors">
                          {t(bundle.name)}
                        </p>
                        <p className="mt-1 font-mono text-xs text-muted-foreground">{t(bundle.savings)}</p>
                      </div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-muted-foreground line-through transition-opacity group-hover:opacity-50">
                          {bundle.regularPrice}
                        </span>
                        <motion.span
                          initial={{ scale: 0.95 }}
                          whileHover={{ scale: 1.05 }}
                          transition={{ type: "spring", stiffness: 400, damping: 17 }}
                          className="text-base font-medium text-foreground"
                        >
                          {bundle.bundlePrice}
                        </motion.span>
                      </div>
                    </motion.div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </Reveal>

          <Reveal
            delay={0.15}
            className="relative h-full lg:col-span-5 lg:pr-[4.5rem]"
            variant="fade-up"
          >
            <aside
              aria-label="Two-tier certification note"
              className="relative z-20 ml-auto mb-4 w-36 -rotate-2 border border-[#8b6a45]/40 bg-[#f2dfb6] px-3 py-3 text-[#30291f] shadow-md lg:absolute lg:right-0 lg:top-5 lg:mb-0"
            >
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 size-1.5 rounded-full bg-[#b44d45]"
              />
              <p className="font-mono text-[9px] tracking-[0.14em] text-[#785833] uppercase">
                {t("Course note")}
              </p>
              <p
                className="mt-1 pr-9 text-xl font-bold leading-[0.95]"
                style={{ fontFamily: '"Caveat", cursive' }}
              >
                {t("Two-tier")}
                <br />
                {t("certification")}
              </p>
              <span
                aria-hidden="true"
                className="absolute -right-2 bottom-2 grid size-11 rotate-12 place-items-center rounded-full border-[3px] border-double border-[#b44d45]/70 bg-[#f2dfb6]/90 text-center font-mono text-[7px] font-bold leading-tight tracking-tighter text-[#b44d45]"
              >
                50%
                <br />
                80%
              </span>
            </aside>
            <div className="relative flex h-full flex-col justify-between overflow-hidden border border-border bg-secondary/40 p-7">
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 300 }}
              />
              <div className="relative z-10 lg:pt-20">
                <h3 className="text-lg font-medium tracking-tight text-foreground">
                  {t("Verifiable on Polygon PoS")}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t("Standard (≥50%): Completion certificate with a final project. Polygon Verified Honors (≥80%): Soulbound smart contract on Polygon with a public verification link for employers.")}
                </p>
                <motion.aside
                  aria-label="Illustrative certificate verification flow"
                  initial={reducedMotion ? false : { opacity: 0, y: 10, rotate: 1 }}
                  whileInView={reducedMotion ? {} : { opacity: 1, y: 0, rotate: -1 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-5 border border-brand/25 bg-brand/5 p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                      {t("Verification flow")}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-background/70 px-2 py-1 font-mono text-[10px] text-foreground">
                      <ShieldCheck className="size-3 text-brand" />
                      Polygon PoS
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px] text-muted-foreground">
                    <span className="flex flex-col items-center gap-1.5 text-center">
                      <span className="flex size-7 items-center justify-center rounded-full border border-border bg-background text-foreground">
                        1
                      </span>
                      {t("Deploy")}
                    </span>
                    <span className="flex flex-col items-center gap-1.5 text-center">
                      <motion.span
                        initial={reducedMotion ? false : { scale: 0.7, opacity: 0.5 }}
                        whileInView={
                          reducedMotion
                            ? {}
                            : {
                                scale: [1, 1.08, 1],
                                boxShadow: [
                                  "0 0 0 0 rgb(180 77 69 / 0%)",
                                  "0 0 0 5px rgb(180 77 69 / 18%)",
                                  "0 0 0 0 rgb(180 77 69 / 0%)",
                                ],
                              }
                        }
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.5,
                          delay: 0.55,
                          repeat: reducedMotion ? 0 : Infinity,
                          repeatDelay: 0.8,
                          ease: "easeInOut",
                        }}
                        className="flex size-7 items-center justify-center rounded-full border border-brand/40 bg-brand/10 text-brand"
                      >
                        <CheckCircle2 className="size-4" />
                      </motion.span>
                      <motion.span
                        whileInView={
                          reducedMotion
                            ? {}
                            : { opacity: [0.75, 1, 0.75], scale: [1, 1.05, 1] }
                        }
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.5,
                          delay: 0.55,
                          repeat: reducedMotion ? 0 : Infinity,
                          repeatDelay: 0.8,
                          ease: "easeInOut",
                        }}
                        className="origin-center font-semibold text-brand"
                      >
                        {t("Verify")}
                      </motion.span>
                    </span>
                    <span className="flex flex-col items-center gap-1.5 text-center">
                      <span className="flex size-7 items-center justify-center rounded-full border border-border bg-background text-foreground">
                        3
                      </span>
                      {t("Share link")}
                    </span>
                  </div>
                  <p className="mt-3 border-t border-brand/15 pt-2 text-center font-mono text-[10px] text-muted-foreground">
                    Explorer: <span className="text-foreground">PolygonScan</span>
                    {" · "}{t("public proof link")}
                  </p>
                </motion.aside>
                <p className="mt-5 font-mono text-xs text-muted-foreground">
                  {t("Min. 75% attendance · Final project (40%) + Labs (25%) + Exam (15%)")}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Platform (Academy) Directories */}
        <Reveal className="mt-12 hidden border-t border-border pt-10 md:block" variant="fade-up">
          <div>
            <TextReveal
              split="words"
              stagger={0.04}
              duration={0.4}
              as="p"
              className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
            >
              {t("Platform Directories")}
            </TextReveal>
            <h3 className="mt-2 text-xl font-medium tracking-tight text-foreground md:text-2xl">
              {t("Growing the Academy ecosystem")}
            </h3>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {t("New learning paths and verification tools under development.")}
            </p>
          </div>

          <RevealGroup className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {[
              {
                name: "AWS Cloud Practitioner Prep",
                desc: "Focused prep for AWS Certified Cloud Practitioner — practice exams, lab scenarios, and exam-day strategy.",
                status: "Coming soon",
                statusColor: "bg-info/10 text-info",
                icon: Cloud,
              },
              {
                name: "FinTech & Blockchain",
                desc: "Follow-up to Blockchain Fundamentals — DeFi protocols, stablecoins, tokenization, and MiCA compliance.",
                status: "In progress",
                statusColor: "bg-warning/10 text-warning",
                icon: Globe,
              },
              {
                name: "Certificate Verification",
                desc: "Public verification page for on-chain credentials — Polygon soulbound tokens with employer-facing lookup.",
                status: "Planned",
                statusColor: "bg-planned/10 text-planned",
                icon: BadgeCheck,
              },
            ].map((directory, i) => (
              <RevealItem key={t(directory.name)} delay={i * 0.08} variant="fade-up" y={20}>
                <motion.article
                  className="group relative flex h-full flex-col border border-border p-7 transition-all duration-300 hover:border-foreground/25 hover:shadow-lg hover:shadow-brand/5"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-1 bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <div className="flex items-center gap-3 mb-4">
                    <span className={cn("size-10 flex items-center justify-center rounded-xl bg-brand/10 text-brand")}>
                      <directory.icon className="size-5" />
                    </span>
                    <Badge variant="secondary" className={cn("font-mono text-[11px]", directory.statusColor)}>
                      {t(directory.status)}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
                    {t(directory.name)}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {t(directory.desc)}
                  </p>
                </motion.article>
              </RevealItem>
            ))}
          </RevealGroup>
        </Reveal>

      </Container>
    </Section>
  )
}

function CourseCard({
  course,
  iconConfig,
}: {
  course: (typeof courses)[0]
  iconConfig: { icon: React.ElementType; color: string; note: string }
}) {
  const { t } = useLocale()
  const Icon = iconConfig.icon

  return (
    <motion.article
      className="course-card group relative flex h-full flex-col justify-between overflow-hidden border border-border p-7 transition-all duration-300 hover:border-foreground/25 hover:shadow-xl hover:shadow-brand/5"
      whileHover={{
        y: -8,
        boxShadow: "var(--course-hover-shadow)",
      }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Bottom-right page peel: the corner curls up and reveals the page underneath */}
      <div aria-hidden="true" className="page-peel">
        <div className="peel-under">
          <div className="peel-note">
            <span className="peel-kicker">{t("Lab note")}</span>
            <p>{t(iconConfig.note)}</p>
            <span className="peel-arrow">→</span>
          </div>
        </div>
        <div className="peel-flap">
          <div className="peel-flap-face" />
        </div>
      </div>
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className={cn("flex size-8 items-center justify-center rounded-full bg-brand/10", iconConfig.color)}>
              <Icon className="size-4" />
            </span>
            <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">{course.code}</span>
          </div>
          <Badge
            variant={course.enrollmentOpen ? "default" : "secondary"}
            className="font-mono text-[11px]"
          >
            {t(course.status)}
          </Badge>
        </div>

        <h3 className="mt-4 text-2xl font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
          {t(course.title)}
        </h3>
        <p className="mt-1.5 font-mono text-xs text-muted-foreground">
          {t(course.duration)} · {course.hours} {t("hours")} · {t(course.format)}
        </p>

        <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
          {t(course.summary)}
        </p>

        <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
          {course.highlights.map((item, i) => (
            <RevealItem key={item} delay={i * 0.04} variant="slide-left" y={8}>
              <motion.li
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="flex items-start gap-2.5 text-sm leading-snug text-foreground/90 group"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 400, damping: 12, delay: i * 0.05 }}
                  className="mt-0.5 size-4 shrink-0 text-brand flex-shrink-0"
                >
                  <CheckCircle2 className="size-4" />
                </motion.span>
                <span>{t(item)}</span>
              </motion.li>
            </RevealItem>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-7 flex flex-col items-start gap-2 border-t border-border pt-5">
        <div>
<<<<<<< HEAD
          <CoursePrice course={course} />
          {course.specialPrice && <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{t(course.specialPrice)}</p>}
          {course.enrollmentOpen && (
            <ApplyButton courseTitle={course.title} />
=======
          <div className="flex items-baseline gap-2"><p className="text-2xl font-medium tracking-tight text-foreground">{course.price}</p>{course.standardPrice && <span className="font-mono text-xs text-muted-foreground line-through">{course.standardPrice}</span>}</div>
          {course.earlyBird && <p className="mt-2 max-w-sm text-xs leading-relaxed text-muted-foreground">{t(course.earlyBird)}</p>}
          {course.specialPrice && <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{t(course.specialPrice)}</p>}
          {course.enrollmentOpen && (
            <Button
              variant="outline"
              className="mt-4"
              render={<Link href={`mailto:contact@aquilynx.tech?subject=Academy%20application%20-%20${encodeURIComponent(course.title)}&body=Hello%20AQUILYNX%20Academy%2C%0A%0AI%20would%20like%20to%20apply%20for%20${encodeURIComponent(course.title)}.%0A%0AFull%20name%3A%0AEmail%3A`} />}
              nativeButton={false}
            >
              {t("Apply for this program")}
            </Button>
>>>>>>> 558781a51593a5e0bc4746c3df015a5340be980a
          )}
        </div>

      </div>
    </motion.article>
  )
}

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
}) {
  return (
    <motion.a
      {...props}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-flex"
    >
      {children}
    </motion.a>
  )
}

function CoursePrice({ course }: { course: (typeof courses)[number] }) {
  const { t } = useLocale()
  const full = course.earlyBirdFull ?? false
  // Start from a fixed date so server and browser render the same, then apply today's date.
  const [stage, setStage] = useState(() => offerStage(full, new Date(0)))
  useEffect(() => setStage(offerStage(full, new Date())), [full])
  const offered = Boolean(course.holidayPrice)
  const price = !offered
    ? course.price
    : stage === "early_bird"
      ? course.price
      : stage === "holiday"
        ? course.holidayPrice
        : course.standardPrice
  return (
    <>
      {offered && stage !== "standard" && (
        <p className="mb-2 inline-block rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
          {t(stage === "early_bird" ? "Early Bird · 15% off · first 20 applications" : "Early Bird is full · 10% off until 4 January 2027")}
        </p>
      )}
      <div className="flex items-baseline gap-2">
        <p className="text-2xl font-medium tracking-tight text-foreground">{price}</p>
        {offered && stage !== "standard" && (
          <span className="font-mono text-xs text-muted-foreground line-through">{course.standardPrice}</span>
        )}
      </div>
      {offered && stage === "early_bird" && (
        <p className="mt-2 max-w-sm text-xs leading-relaxed text-muted-foreground">
          {t("After the 20 places are filled: {price} (10% off) until 4 January 2027.").replace("{price}", course.holidayPrice ?? "")}
        </p>
      )}
      {!course.enrollmentOpen && (
        <p className="mt-2 text-xs font-medium text-muted-foreground">{t("In progress · applications are not open yet")}</p>
      )}
    </>
  )
}

/** "Apply" opens a chooser (Gmail, Outlook, Yahoo, mail app, copy) instead of forcing the system mail app. */
function ApplyButton({ courseTitle }: { courseTitle?: string }) {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)
  const what = courseTitle ?? "AQUILYNX Academy"
  return (
    <>
      <Button variant="outline" className={courseTitle ? "mt-4" : ""} onClick={() => setOpen(true)}>
        {t(courseTitle ? "Apply for this program" : "Apply to Academy")}
        <ArrowUpRight className="size-4" data-icon="inline-end" />
      </Button>
      {open && (
        <ApplyChooser
          heading={t(what)}
          subject={courseTitle ? `Academy application - ${courseTitle}` : "Academy application"}
          body={`Hello AQUILYNX Academy,\n\nI would like to apply ${courseTitle ? `for ${courseTitle}` : "to AQUILYNX Academy"}.\n\nFull name: {MUST FILL}\nEmail:        {MUST FILL}`}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  )
}
