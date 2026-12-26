import { useRef, useState, type FormEvent } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, Check, LoaderCircle, RefreshCw, Send, X } from "lucide-react"
import { useLocale } from "@/lib/i18n"
import { ApplyChooser } from "@/components/aq/apply-chooser"

const ENDPOINT = "https://formsubmit.co/ajax/contact@aquilynx.tech"
const TOPICS = ["Website", "Web app / custom system", "POS & inventory", "Security review", "Cloud / DevOps", "Blockchain / Web3", "Academy course", "Something else"]
const TIMELINES = ["As soon as possible", "Within 1 month", "Flexible"]
const field = "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"

type Status = "idle" | "sending" | "sent" | "failed"

export function ConversationForm() {
  const { t } = useLocale()
  const reduced = useReducedMotion()
  const formRef = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false)
  const [topics, setTopics] = useState<string[]>([])
  const [data, setData] = useState({ name: "", email: "", timeline: TIMELINES[2]!, message: "", trap: "" })
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState("")
  const [chooser, setChooser] = useState(false)

  const set = (key: keyof typeof data) => (e: { target: { value: string } }) => setData((d) => ({ ...d, [key]: e.target.value }))
  const toggle = (topic: string) => setTopics((l) => (l.includes(topic) ? l.filter((x) => x !== topic) : [...l, topic]))
  const subject = `Project inquiry - ${topics.join(", ")}`
  const body = `Name: ${data.name}\nEmail: ${data.email}\nTopics: ${topics.join(", ")}\nTimeline: ${data.timeline}\n\n${data.message}`

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === "sending" || data.trap) return
    if (!topics.length) return setError("Choose at least one topic.")
    if (data.name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(data.email)) return setError("Enter your name and a valid email address.")
    setError("")
    setStatus("sending")
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: subject, _template: "table", name: data.name, email: data.email, topics: topics.join(", "), timeline: data.timeline, message: data.message }),
      })
      const json = await res.json()
      setStatus(res.ok && String(json.success) === "true" ? "sent" : "failed")
    } catch {
      setStatus("failed")
    }
  }

  const cancel = () => {
    setOpen(false)
    setStatus("idle")
    setError("")
  }

  const panelTransition = reduced ? { duration: 0 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const }

  return (
    <div className="mt-6">
      <motion.button
        type="button"
        aria-expanded={open}
        aria-controls="conversation-form-panel"
        onClick={() => (open ? cancel() : setOpen(true))}
        whileHover={reduced ? {} : { y: -2 }}
        whileTap={reduced ? {} : { scale: 0.98 }}
        className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 font-medium text-brand-foreground transition-colors hover:bg-brand/90"
      >
        {t(open ? "Close conversation form" : "Start a conversation")}
        {open ? <X className="size-4" /> : <ArrowUpRight className="size-4" />}
      </motion.button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="conversation-form-panel"
            key="conversation-form-panel"
            initial={reduced ? false : { opacity: 0, height: 0, y: 12 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0, y: 8 }}
            transition={panelTransition}
            className="mt-6 overflow-hidden text-left"
          >
            <div className="rounded-2xl border border-border bg-card/70 p-4 shadow-[0_18px_55px_-35px_rgba(0,0,0,.45)] sm:p-6">
              <AnimatePresence mode="wait" initial={false}>
                {status === "sent" ? (
                  <motion.div
                    key="sent"
                    role="status"
                    initial={reduced ? false : { opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: reduced ? 0 : 0.3 }}
                    className="flex flex-col items-center gap-3 py-8 text-center"
                  >
                    <motion.span
                      initial={reduced ? false : { scale: 0, rotate: -25 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 14, delay: 0.08 }}
                      className="flex size-16 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-500"
                    >
                      <Check className="size-8" strokeWidth={2.5} />
                    </motion.span>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{t("Message sent successfully!")}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{t("Message sent. I will reply within 24 hours.")}</p>
                    </div>
                    <button type="button" onClick={cancel} className="mt-2 rounded-lg border border-border px-4 py-2 text-sm text-foreground transition hover:bg-secondary">{t("Close")}</button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    noValidate
                    onSubmit={submit}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: reduced ? 0 : 0.22 }}
                    className="space-y-4"
                  >
                    <fieldset>
                      <legend className="mb-2 text-sm text-foreground">{t("What would you like to discuss?")}</legend>
                      <div className="flex flex-wrap gap-2">
                        {TOPICS.map((topic) => (
                          <motion.button key={topic} type="button" aria-pressed={topics.includes(topic)} onClick={() => toggle(topic)} whileTap={reduced ? {} : { scale: 0.96 }} className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${topics.includes(topic) ? "border-brand bg-brand text-brand-foreground" : "border-border text-foreground hover:border-foreground/40"}`}>
                            {t(topic)}
                          </motion.button>
                        ))}
                      </div>
                    </fieldset>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input className={field} aria-label={t("Full name")} placeholder={t("Full name")} autoComplete="name" maxLength={100} value={data.name} onChange={set("name")} disabled={status === "sending"} />
                      <input className={field} type="email" aria-label={t("Email address")} placeholder={t("Email address")} autoComplete="email" maxLength={254} value={data.email} onChange={set("email")} disabled={status === "sending"} />
                    </div>
                    <select className={field} aria-label={t("Timeline")} value={data.timeline} onChange={set("timeline")} disabled={status === "sending"}>
                      {TIMELINES.map((x) => <option key={x} value={x}>{t(x)}</option>)}
                    </select>
                    <textarea className={field} rows={4} maxLength={2000} aria-label={t("Tell me about your idea")} placeholder={t("Tell me about your idea")} value={data.message} onChange={set("message")} disabled={status === "sending"} />
                    <input className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" value={data.trap} onChange={set("trap")} />
                    {error && <p role="alert" className="text-sm text-destructive">{t(error)}</p>}

                    {status === "failed" && (
                      <motion.div
                        role="alert"
                        initial={reduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col gap-3 rounded-xl border border-destructive/25 bg-destructive/5 p-4 sm:flex-row sm:items-center"
                      >
                        <motion.span
                          aria-hidden="true"
                          animate={reduced ? {} : { rotate: [0, -7, 7, -4, 0] }}
                          transition={{ duration: 0.55 }}
                          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive"
                        >
                          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M8.5 9.5h.01M15.5 9.5h.01M8.5 16c1.8-2 5.2-2 7 0" />
                          </svg>
                        </motion.span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-foreground">{t("That didn't go through")}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{t("The message could not be sent from here. Please try again, or use your email app instead.")}</p>
                        </div>
                        <div className="flex shrink-0 flex-wrap gap-2">
                          <button type="button" onClick={() => formRef.current?.requestSubmit()} className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-xs font-semibold text-brand-foreground transition hover:bg-brand/90">
                            <RefreshCw className="size-3.5" /> {t("Try again")}
                          </button>
                          <button type="button" onClick={() => setChooser(true)} className="rounded-lg border border-border px-3 py-2 text-xs text-foreground transition hover:bg-secondary">{t("Use email app")}</button>
                        </div>
                      </motion.div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <motion.button type="submit" disabled={status === "sending"} whileTap={reduced || status === "sending" ? {} : { scale: 0.97 }} className="inline-flex min-w-28 items-center justify-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground disabled:cursor-wait disabled:opacity-70">
                        {status === "sending" ? <><LoaderCircle className="size-4 animate-spin" /> {t("Sending…")}</> : <><Send className="size-4" /> {t("Send")}</>}
                      </motion.button>
                      <button type="button" onClick={cancel} disabled={status === "sending"} className="rounded-lg border border-border px-5 py-2.5 text-sm text-foreground transition hover:bg-secondary disabled:opacity-50">{t("Cancel")}</button>
                    </div>
                    <p className="text-xs text-muted-foreground">{t("Your message is delivered through FormSubmit.")}</p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {chooser && <ApplyChooser subject={subject} body={body} heading="AQUILYNX" onClose={() => setChooser(false)} />}
    </div>
  )
}
