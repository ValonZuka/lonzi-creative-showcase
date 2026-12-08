import { useEffect, useState, type FormEvent } from "react";
import { BRAND } from "@/lib/brand";
import { useLang } from "@/lib/i18n";
import { Section, SectionHead } from "./ui";

export type Topic = "studio" | "academy" | "labs";

export function Contact({ topic, setTopic, course }: { topic: Topic; setTopic: (t: Topic) => void; course: string }) {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    if (course) setMsg((m) => m || `${t({ sq: "Më intereson kursi", en: "I'm interested in the course" })}: ${course}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course]);
  const topics: { id: Topic; label: { sq: string; en: string } }[] = [
    { id: "studio", label: { sq: "Projekt (Studio)", en: "Project (Studio)" } },
    { id: "academy", label: { sq: "Kurse (Academy)", en: "Courses (Academy)" } },
    { id: "labs", label: { sq: "Partneritet (Labs)", en: "Partnership (Labs)" } },
  ];
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const label = t(topics.find((x) => x.id === topic)!.label);
    const subject = `[${BRAND.name} · ${label}] ${name}`;
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
  };
  const field = "mt-2 w-full rounded-lg border border-input bg-card px-4 py-3 text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHead
            eyebrow={t({ sq: "Kontakt", en: "Contact" })}
            title={t({ sq: "Na tregoni çfarë ju duhet", en: "Tell us what you need" })}
            sub={t({
              sq: "Zgjidhni temën dhe shkruani disa fjali. Formulari hap email-in tuaj me mesazhin të gatshëm.",
              en: "Pick a topic and write a few lines. The form opens your email app with the message ready.",
            })}
          />
          <ul className="mt-8 space-y-3 text-lg">
            <li><a className="font-semibold underline underline-offset-4" href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
            <li><a className="underline underline-offset-4" href={BRAND.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="underline underline-offset-4" href={BRAND.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li className="text-muted-foreground">{t(BRAND.location)}</li>
          </ul>
        </div>
        <form onSubmit={submit} className="rounded-2xl border border-border bg-secondary/60 p-6 sm:p-8">
          <fieldset>
            <legend className="text-sm font-semibold">{t({ sq: "Tema", en: "Topic" })}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {topics.map((x) => (
                <button
                  type="button"
                  key={x.id}
                  onClick={() => setTopic(x.id)}
                  aria-pressed={topic === x.id}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                    topic === x.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
                  }`}
                >
                  {t(x.label)}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="mt-6 block text-sm font-semibold">
            {t({ sq: "Emri", en: "Name" })}
            <input required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className={field} />
          </label>
          <label className="mt-5 block text-sm font-semibold">
            {t({ sq: "Mesazhi", en: "Message" })}
            <textarea required maxLength={2000} rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} className={field} />
          </label>
          <button type="submit" className="mt-6 w-full rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground hover:bg-primary/90">
            {t({ sq: "Dërgo me email", en: "Send by email" })}
          </button>
        </form>
      </div>
    </Section>
  );
}
