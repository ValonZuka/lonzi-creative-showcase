import type { ReactNode } from "react";

export function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-brand">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function Section({ id, children, className = "", mood }: { id: string; children: ReactNode; className?: string; mood?: "cool" | "tech" | "educational" }) {
  return (
    <section id={id} data-site-mood={mood} className={`scroll-mt-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">{children}</div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground">
      {children}
    </span>
  );
}
