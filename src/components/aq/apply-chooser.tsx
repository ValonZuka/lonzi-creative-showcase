import { useCallback, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react"
import { useLocale } from "@/lib/i18n"

const DEFAULT_TO = "contact@aquilynx.tech"

function buildMailUrls(TO: string, subject: string, body: string) {
  const to = encodeURIComponent(TO)
  const su = encodeURIComponent(subject)
  const bo = encodeURIComponent(body)
  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${bo}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${su}&body=${bo}`,
    yahoo: `https://compose.mail.yahoo.com/?to=${to}&subject=${su}&body=${bo}`,
    mailto: `mailto:${TO}?subject=${su}&body=${bo}`,
    template: `To: ${TO}\nSubject: ${subject}\n\n${body}`,
  }
}

const mailOptions = [
  { id: "gmail", label: "Gmail", detail: "Open Gmail in your browser", mark: "G", className: "apply-mail-mark-gmail" },
  { id: "outlook", label: "Outlook", detail: "Open Outlook on the web", mark: "O", className: "apply-mail-mark-outlook" },
  { id: "yahoo", label: "Yahoo Mail", detail: "Compose with Yahoo Mail", mark: "Y", className: "apply-mail-mark-yahoo" },
] as const

/** Lets the visitor pick which mail service writes the message. Rendered on <body> so section transforms can't trap it. */
export function ApplyChooser({ to = DEFAULT_TO, subject, body, heading, onClose }: { to?: string; subject: string; body: string; heading: string; onClose: () => void }) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)
  const [visible, setVisible] = useState(true)
  const reduced = useReducedMotion()
  const urls = buildMailUrls(to, subject, body)

  const close = useCallback(() => setVisible(false), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [close])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(urls.template)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const transition = reduced ? { duration: 0 } : { type: "spring" as const, stiffness: 360, damping: 30 }

  return createPortal(
    <AnimatePresence onExitComplete={onClose}>
      {visible && <motion.div
        key="apply-chooser-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label={heading}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0 : 0.2 }}
        onClick={close}
      >
        <motion.div
          className="apply-chooser-panel relative w-full max-w-md overflow-hidden rounded-2xl border border-amber-300/25 bg-[#10100f] p-5 text-white shadow-[0_24px_100px_rgba(0,0,0,0.55)] sm:p-7"
          initial={reduced ? false : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
          transition={transition}
          onClick={(e) => e.stopPropagation()}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/80 to-transparent" />
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-amber-200/70">{heading}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{t("Choose how to send your email")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{t("Your application details are already prepared. Choose where to compose your message.")}</p>
            </div>
            <button type="button" autoFocus onClick={close} aria-label={t("Close")} className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-white/25 hover:bg-white/10 hover:text-white">
              <X className="size-4" />
            </button>
          </div>

          <div className="mt-6 grid gap-2.5">
            {mailOptions.map((option, index) => (
              <motion.a
                key={option.id}
                href={urls[option.id]}
                target="_blank"
                rel="noreferrer"
                initial={reduced ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: reduced ? 0 : 0.06 + index * 0.055, duration: 0.25 }}
                whileHover={reduced ? {} : { x: 3, borderColor: "rgba(232,177,58,.65)" }}
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3.5 transition-colors hover:bg-amber-300/[0.07]"
              >
                <span className={`apply-mail-mark ${option.className}`}>{option.mark}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-white">{option.label}</span>
                  <span className="mt-0.5 block text-xs text-white/45">{t(option.detail)}</span>
                </span>
                <ArrowUpRight className="size-4 text-white/35 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-200" />
              </motion.a>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <a href={urls.mailto} className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 px-3 text-xs font-medium text-white/75 transition hover:border-white/25 hover:bg-white/[0.06] hover:text-white">
              <Mail className="size-4" /> {t("Mail app on this device")}
            </a>
            <button type="button" onClick={copy} className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-amber-200/30 bg-amber-200/[0.07] px-3 text-xs font-semibold text-amber-100 transition hover:border-amber-200/60 hover:bg-amber-200/[0.13]">
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              {t(copied ? "Copied" : "Copy email & message")}
            </button>
          </div>
          <p className="mt-4 text-center font-mono text-[10px] tracking-wide text-white/35">{to}</p>
        </motion.div>
      </motion.div>}
    </AnimatePresence>,
    document.body,
  )
}
