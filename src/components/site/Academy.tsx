import { useLang } from "@/lib/i18n";
import { COURSES } from "@/lib/courses";
import { EagleMark } from "./Emblems";
import { Section, SectionHead, Tag } from "./ui";

export function Academy({ onInterest }: { onInterest: (courseTitle: string) => void }) {
  const { t } = useLang();
  return (
    <Section id="academy" mood="educational" className="bg-secondary/60">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHead
          eyebrow="Academy"
          title={t({ sq: "Kurse praktike teknologjie, online", en: "Practical technology courses, online" })}
          sub={t({
            sq: "Mësim i kombinuar me laboratorë dhe projekte reale. Kurset janë në përgatitje — lini emrin dhe ju njoftojmë kur hapen regjistrimet.",
            en: "Instruction combined with hands-on labs and real projects. Courses are in preparation — leave your name and we'll tell you when enrolment opens.",
          })}
        />
        <EagleMark className="hidden size-24 shrink-0 text-primary lg:block" />
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {COURSES.map((c) => (
          <article key={c.id} className="flex flex-col rounded-2xl border border-border bg-card p-7">
            <h3 className="font-display text-2xl font-bold">{t(c.title)}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t(c.summary)}</p>
            <div className="mt-4 flex flex-wrap gap-2">{c.topics.map((s) => <Tag key={s}>{s}</Tag>)}</div>
            <dl className="mt-6 flex-1 space-y-2 border-t border-border pt-5 text-sm">
              {[
                [{ sq: "Formati", en: "Format" }, c.format],
                [{ sq: "Kohëzgjatja", en: "Duration" }, c.duration],
                [{ sq: "Statusi", en: "Status" }, c.status],
              ].map(([k, v]) => (
                <div key={k!.en} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{t(k!)}</dt>
                  <dd className="text-right font-medium">{t(v!)}</dd>
                </div>
              ))}
            </dl>
            {c.id === "blockchain" ? (
              <button
                onClick={() => onInterest(t(c.title))}
                className="mt-6 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {t({ sq: "Apliko tani", en: "Apply now" })}
              </button>
            ) : (
              <button
                disabled
                className="mt-6 rounded-full border border-border px-5 py-3 font-semibold text-muted-foreground"
              >
                {c.id === "fintech"
                  ? t({ sq: "Do fillojë pas Blockchain", en: "Starts after Blockchain" })
                  : t({ sq: "Së shpejti", en: "Coming soon" })}
              </button>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
