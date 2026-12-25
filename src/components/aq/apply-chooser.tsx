import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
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

const itemClass = "border border-border px-4 py-2.5 text-left text-sm text-foreground transition-colors hover:border-foreground/40 hover:bg-secondary"

/** Lets the visitor pick which mail service writes the message. Rendered on <body> so section transforms can't trap it. */
export function ApplyChooser({ to = DEFAULT_TO, subject, body, heading, onClose }: { to?: string; subject: string; body: string; heading: string; onClose: () => void }) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)
  const urls = buildMailUrls(to, subject, body)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(urls.template)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={heading} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className="w-full max-w-sm rounded-xl border border-border bg-background p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">{heading}</p>
        <h3 className="mt-1 text-lg font-medium text-foreground">{t("Choose how to send your email")}</h3>
        <div className="mt-4 flex flex-col gap-2">
          <a className={itemClass} href={urls.gmail} target="_blank" rel="noreferrer">Gmail</a>
          <a className={itemClass} href={urls.outlook} target="_blank" rel="noreferrer">Outlook (web)</a>
          <a className={itemClass} href={urls.yahoo} target="_blank" rel="noreferrer">Yahoo Mail</a>
          <a className={itemClass} href={urls.mailto}>{t("Mail app on this device")}</a>
          <button type="button" className={itemClass} onClick={copy}>{t(copied ? "Copied" : "Copy email & message")}</button>
        </div>
        <button type="button" autoFocus onClick={onClose} className="mt-4 w-full font-mono text-xs text-muted-foreground hover:text-foreground">{t("Close")}</button>
      </div>
    </div>,
    document.body,
  )
}
