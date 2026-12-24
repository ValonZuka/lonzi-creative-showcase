
import { useEffect, useState, type MouseEvent } from "react"
import Link from "@/components/aq/link"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react"
import { Button } from "@/components/aq/ui/button"
import { brand } from "@/lib/brand"
import { BrandWordmark } from "@/components/aq/brand-wordmark"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/aq/theme-toggle"
import { Container } from "@/components/aq/layout"
import { useLocale } from "@/lib/i18n"

let pendingNavScroll: (() => void) | undefined

function navigateToAnchor(event: MouseEvent<HTMLAnchorElement>, href: string) {
  const id = href.startsWith("#") ? href.slice(1) : ""
  const target = id ? document.getElementById(id) : null
  if (!target) return

  event.preventDefault()
  if (pendingNavScroll) {
    window.removeEventListener("aq:landed", pendingNavScroll)
    pendingNavScroll = undefined
  }

  if (window.location.hash) {
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}`,
    )
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const scrollToTarget = () => {
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    })
  }
  const services = document.getElementById("services")
  const targetTop = target.getBoundingClientRect().top + window.scrollY
  const servicesTop = services ? services.getBoundingClientRect().top + window.scrollY : 0
  const crossesServices =
    services !== null &&
    ((window.scrollY < servicesTop && targetTop > servicesTop) ||
      (window.scrollY > servicesTop && targetTop < servicesTop))
  const pinnedServices = document.documentElement.style.overflowY === "hidden"
  const desktopPillarAnimation =
    !reducedMotion &&
    window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches

  if (desktopPillarAnimation && (crossesServices || pinnedServices)) {
    const resumeNavScroll = () => {
      pendingNavScroll = undefined
      window.requestAnimationFrame(scrollToTarget)
    }
    pendingNavScroll = resumeNavScroll
    window.addEventListener("aq:landed", resumeNavScroll, { once: true })
  }

  window.requestAnimationFrame(() => {
    scrollToTarget()
  })
}

export function Nav() {
  const { locale, setLocale, t } = useLocale()
  const links = [
    { href: "#academy", label: t("Academy") },
    { href: "#work", label: t("Studio & Labs") },
    { href: "#services", label: t("Services") },
    { href: "#about", label: t("About") },
    { href: "#contact", label: t("Contact") },
  ]
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()

  // Scroll progress for progress bar
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 z-50 h-0.5 bg-brand origin-left"
        style={{ scaleX: progressWidth, transformOrigin: "left center" }}
        aria-hidden="true"
      />

      <header
        className={cn(
          "aq-nav fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled || open
            ? "bg-background/90 backdrop-blur-md border-b border-border"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <nav className="w-full">
          <Container className="flex h-16 items-center justify-between md:h-20">
          <Link
            href="#top"
            className="inline-flex items-baseline gap-2 text-[15px] font-medium tracking-tight text-foreground"
            onClick={(event) => {
              setOpen(false)
              navigateToAnchor(event, "#top")
            }}
          >
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <BrandWordmark variant="nav" animateLetters />
            </motion.span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
              {brand.legalSuffix}
            </span>
          </Link>

          <ul className="hidden items-center gap-4 lg:flex xl:gap-8">
            {links.map((link, index) => (
              <MagneticNavItem key={link.href} index={index}>
                <Link
                  href={link.href}
                  aria-label={link.label}
                  onClick={(event) => navigateToAnchor(event, link.href)}
                  className="relative text-sm text-muted-foreground transition-colors hover:text-foreground after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-brand after:origin-bottom-left after:transition-transform hover:after:w-full hover:after:scale-x-100"
                >
                  <NavLabel label={link.label} />
                </Link>
              </MagneticNavItem>
            ))}
          </ul>

          <div className="nav-actions hidden lg:flex">
            <MagneticButton>
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5"
                render={<Link href="#contact" onClick={(event) => navigateToAnchor(event, "#contact")} />}
                nativeButton={false}
              >
                {t("Let's talk")}
                <ArrowUpRight className="size-3.5" data-icon="inline-end" />
              </Button>
            </MagneticButton>
            <button type="button" onClick={() => setLocale(locale === "en" ? "sq" : "en")} className="rounded-md border border-border px-2 py-1 text-[11px] font-semibold tracking-wide text-muted-foreground hover:text-foreground" aria-label="Switch language">{locale === "en" ? "SQ" : "EN"}</button>
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button type="button" onClick={() => setLocale(locale === "en" ? "sq" : "en")} className="rounded-md border border-border px-2 py-1 text-[11px] font-semibold tracking-wide text-muted-foreground" aria-label="Switch language">{locale === "en" ? "SQ" : "EN"}</button>
            <ThemeToggle />
            <motion.button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex size-9 items-center justify-center text-foreground"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <motion.div
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </motion.div>
            </motion.button>
          </div>
          </Container>
        </nav>

        <AnimatePresence mode="wait">
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 30, duration: 0.4 }}
              className="overflow-hidden border-t border-border bg-background/98 backdrop-blur-md lg:hidden"
            >
              <Container className="py-6">
                <ul className="flex flex-col gap-1">
                {links.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05, type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <Link
                      href={link.href}
                      onClick={(event) => {
                        setOpen(false)
                        navigateToAnchor(event, link.href)
                      }}
                      aria-label={link.label}
                      className="block py-3 text-base text-foreground"
                    >
                      <NavLabel label={link.label} />
                    </Link>
                  </motion.li>
                ))}
                </ul>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: links.length * 0.05 + 0.1, type: "spring", stiffness: 400, damping: 25 }}
                >
                  <MagneticButton>
                    <Button
                      className="mt-4 w-full gap-1.5"
                      onClick={() => setOpen(false)}
                      render={<Link href="#contact" onClick={(event) => navigateToAnchor(event, "#contact")} />}
                      nativeButton={false}
                    >
                      Let&apos;s talk
                      <ArrowUpRight className="size-3.5" data-icon="inline-end" />
                    </Button>
                  </MagneticButton>
                </motion.div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

function NavLabel({ label }: { label: string }) {
  return (
    <span aria-hidden="true" className="nav-shake-label">
      {Array.from(label).map((character, index) => (
        <span
          key={`${character}-${index}`}
          className="nav-shake-letter"
          style={{ "--letter-index": index } as React.CSSProperties}
        >
          {character === " " ? "\u00a0" : character}
        </span>
      ))}
    </span>
  )
}

function MagneticNavItem({ children, index }: { children: React.ReactNode; index: number }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-flex shrink-0"
      style={{ transitionDelay: `${index * 0.02}s` }}
    >
      {children}
    </motion.div>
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
