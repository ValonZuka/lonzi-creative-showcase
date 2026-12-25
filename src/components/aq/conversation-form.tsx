import { useState, type FormEvent } from "react"
import { ArrowUpRight } from "lucide-react"
import { useLocale } from "@/lib/i18n"
import { ApplyChooser } from "@/components/aq/apply-chooser"

const ENDPOINT = "https://formsubmit.co/ajax/contact@aquilynx.tech"
const TOPICS = ["Website", "Web app / custom system", "POS & inventory", "Security review", "Cloud / DevOps", "Blockchain / Web3", "Academy course", "Something else"]
const TIMELINES = ["As soon as possible", "Within 1 month", "Flexible"]
const field = "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"

export function ConversationForm() {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)
  const [topics, setTopics] = useState<string[]>([])
  const [data, setData] = useState({ name: "", email: "", timeline: TIMELINES[2]!, message: "", trap: "" })
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle")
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

  return (
    <div className="mt-6">
      <button type="button" aria-expanded={open} onClick={() => (open ? cancel() : setOpen(true))} className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 font-medium text-brand-foreground transition-colors hover:bg-brand/90">
        {t("Start a conversation")}
        <ArrowUpRight className="size-4" />
      </button>

      {open && (
        <div className="mt-6 animate-slide-up text-left">
          {status === "sent" ? (
            <div role="status" className="space-y-3 text-center">
              <p className="text-foreground">{t("Message sent. I will reply within 24 hours.")}</p>
              <button type="button" onClick={cancel} className="text-sm text-muted-foreground underline">{t("Close")}</button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="space-y-4">
              <fieldset>
                <legend className="mb-2 text-sm text-foreground">{t("What would you like to discuss?")}</legend>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((topic) => (
                    <button key={topic} type="button" aria-pressed={topics.includes(topic)} onClick={() => toggle(topic)} className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${topics.includes(topic) ? "border-brand bg-brand text-brand-foreground" : "border-border text-foreground hover:border-foreground/40"}`}>
                      {t(topic)}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-3 sm:grid-cols-2">
                <input className={field} aria-label={t("Full name")} placeholder={t("Full name")} autoComplete="name" maxLength={100} value={data.name} onChange={set("name")} />
                <input className={field} type="email" aria-label={t("Email address")} placeholder={t("Email address")} autoComplete="email" maxLength={254} value={data.email} onChange={set("email")} />
              </div>
              <select className={field} aria-label={t("Timeline")} value={data.timeline} onChange={set("timeline")}>
                {TIMELINES.map((x) => (
                  <option key={x} value={x}>{t(x)}</option>
                ))}
              </select>
              <textarea className={field} rows={4} maxLength={2000} aria-label={t("Tell me about your idea")} placeholder={t("Tell me about your idea")} value={data.message} onChange={set("message")} />
              <input className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" value={data.trap} onChange={set("trap")} />
              {error && <p role="alert" className="text-sm text-destructive">{t(error)}</p>}
              {status === "failed" && (
                <p role="alert" className="text-sm text-destructive">
                  {t("The message could not be sent from here.")}{" "}
                  <button type="button" className="underline" onClick={() => setChooser(true)}>{t("Send it with your email instead")}</button>
                </p>
              )}
              <div className="flex gap-3">
                <button type="submit" disabled={status === "sending"} className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground disabled:opacity-60">
                  {t(status === "sending" ? "Sending…" : "Send")}
                </button>
                <button type="button" onClick={cancel} className="rounded-lg border border-border px-5 py-2.5 text-sm text-foreground hover:bg-secondary">{t("Cancel")}</button>
              </div>
              <p className="text-xs text-muted-foreground">{t("Your message is delivered through FormSubmit.")}</p>
            </form>
          )}
        </div>
      )}
      {chooser && <ApplyChooser subject={subject} body={body} heading="AQUILYNX" onClose={() => setChooser(false)} />}
    </div>
  )
}
