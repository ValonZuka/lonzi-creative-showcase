import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { MOOD_LABEL, useMood } from "@/components/aq/mood-provider";

type Who = "lynx" | "eagle";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * One lynx and one golden eagle for the whole page. They glide along the sides while
 * you scroll, lean toward the pointer, and when the "Three pillars" section arrives
 * they walk to the pillar capitals (markers: data-perch / data-perch-base in
 * services.tsx), stand there, then descend to the bases as you scroll past.
 * Tapping either one cycles the page theme.
 *
 * Motion is driven by a single rAF loop writing transforms directly to the DOM
 * (no React state per frame), with frame-rate independent easing. The loop sleeps
 * when nothing is moving.
 */
export function Companions() {
  const { cycleMood } = useMood();
  const [hop, setHop] = useState<Who | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [cue, setCue] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const wrapRefs = { lynx: useRef<HTMLDivElement>(null), eagle: useRef<HTMLDivElement>(null) };
  const leanRefs = { lynx: useRef<HTMLButtonElement>(null), eagle: useRef<HTMLButtonElement>(null) };
  const cueRef = useRef<string | null>(null);
  const drawerOpenRef = useRef(false);

  const sim = useRef({
    raf: 0,
    last: 0,
    scrollY: -1,
    ready: false,
    pillarW: 0,
    base: { lynx: { x: 0, y: 0 }, eagle: { x: 0, y: 0 } },
    tilt: { x: 0, y: 0 },
    tiltTarget: { x: 0, y: 0 },
  });

  const domCache = useRef(new Map<string, HTMLElement>());
  /** querySelector once; look again only if the element left the page. */
  const find = useCallback((selector: string) => {
    let el = domCache.current.get(selector) ?? null;
    if (!el?.isConnected) {
      el = document.querySelector<HTMLElement>(selector);
      if (el) domCache.current.set(selector, el);
    }
    return el;
  }, []);

  // `find` never changes, so tick stays stable too.
  const tick = useCallback((now: number) => {
    const s = sim.current;
    s.raf = 0;
    const dt = Math.min(0.05, s.last ? (now - s.last) / 1000 : 1 / 60);
    s.last = now;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const compact = vw < 1024; // bottom-corner perches instead of side rails
    const stacked = vw < 768; // pillars stack in one column
    const max = document.documentElement.scrollHeight - vh;
    const p = max > 0 ? clamp01(window.scrollY / max) : 0;
    const inExperience = document.documentElement.dataset["experienceDomain"] === "true";
    const experience = inExperience ? find("#experience") : null;
    const experienceProgress = experience
      ? clamp01((vh - experience.getBoundingClientRect().top) / (vh + experience.offsetHeight))
      : 0;
    const orbiting = inExperience && !reduced;

    // How engaged the pillars section is (0 = away, 1 = standing on capitals) and how far down the shafts we are.
    let wTarget = 0;
    let descend = 0;
    const pillars = find("[data-pillars]");
    if (pillars && pillars.dataset["landed"] === "true") {
      const r = pillars.getBoundingClientRect();
      const enter = clamp01((vh * 0.9 - r.top) / (vh * 0.3));
      const exit = clamp01((r.bottom - vh * 0.1) / (vh * 0.3));
      wTarget = smooth(Math.min(enter, exit));
      descend = smooth(clamp01((vh * 0.08 - r.top) / (r.height * 0.6)));
    }

    const ease = (rate: number) => (reduced || !s.ready ? 1 : 1 - Math.exp(-dt * rate));
    s.pillarW += (wTarget - s.pillarW) * ease(5);
    s.tilt.x += (s.tiltTarget.x - s.tilt.x) * ease(8);
    s.tilt.y += (s.tiltTarget.y - s.tilt.y) * ease(8);

    const messagePerchActive =
      cueRef.current === "Have you ever watched TRON?" && drawerOpenRef.current;
    let moving =
      orbiting ||
      (messagePerchActive && !reduced) ||
      Math.abs(wTarget - s.pillarW) > 0.002 ||
      Math.abs(s.tiltTarget.x - s.tilt.x) > 0.001 ||
      Math.abs(s.tiltTarget.y - s.tilt.y) > 0.001;

    (["lynx", "eagle"] as Who[]).forEach((who) => {
      const wrap = wrapRefs[who].current;
      const lean = leanRefs[who].current;
      if (!wrap || !lean) return;
      const w = wrap.offsetWidth;
      const h = wrap.offsetHeight;
      const messageDrawer = messagePerchActive && who === "eagle"
        ? find("#companion-message-drawer")
        : null;

      // Side / corner resting position
      let bx: number;
      let by: number;
      if (messageDrawer) {
        const drawerRect = messageDrawer.getBoundingClientRect();
        bx = drawerRect.left + drawerRect.width / 2 - w / 2;
        by = Math.max(12, drawerRect.top - h + 18);
      } else if (orbiting) {
        const angle =
          now / 5000 + experienceProgress * Math.PI * 2 + (who === "eagle" ? Math.PI : 0);
        const centerX = Math.min(vw * 0.28, 250);
        const centerY = vh * 0.38;
        bx = centerX + Math.cos(angle) * Math.min(vw * 0.14, 160) - w / 2;
        by = centerY + Math.sin(angle) * Math.min(vh * 0.18, 150) - h / 2;
      } else if (compact) {
        bx = who === "lynx" ? 8 : vw - w - 8;
        by = vh - h - 14;
      } else {
        bx = who === "lynx" ? 20 : vw - w - 20;
        by = vh * ((who === "lynx" ? 0.52 : 0.34) + 0.22 * p) - h / 2;
      }
      const b = s.base[who];
      if (!s.ready) {
        b.x = bx;
        b.y = by;
      }
      const k = ease(6);
      b.x += (bx - b.x) * k;
      b.y += (by - b.y) * k;
      if (Math.abs(bx - b.x) > 0.1 || Math.abs(by - b.y) > 0.1) moving = true;

      // Pillar perch (rigidly attached to the page so it never slips while scrolling)
      let x = b.x;
      let y = b.y;
      const key = who === "lynx" ? "lynx" : stacked ? "eagle-m" : "eagle";
      const cap = find(`[data-perch="${key}"]`);
      const base = find(`[data-perch-base="${key}"]`);
      if (!messageDrawer && cap && base && s.pillarW > 0.001) {
        const cr = cap.getBoundingClientRect();
        const br = base.getBoundingClientRect();
        const px = cr.left - w / 2;
        const py = lerp(cr.top, br.top, descend) - h + 12;
        x = lerp(b.x, px, s.pillarW);
        y = lerp(b.y, py, s.pillarW);
      }

      wrap.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      wrap.style.opacity = "1";
      wrap.style.zIndex = messageDrawer ? "45" : "";
      const lx = who === "lynx" ? s.tilt.x : -s.tilt.x;
      lean.style.transform = reduced ? "" : `perspective(600px) rotateY(${(lx * 14).toFixed(2)}deg) rotateX(${(-s.tilt.y * 6).toFixed(2)}deg)`;
    });

    s.ready = true;
    const scrolled = s.scrollY !== window.scrollY;
    s.scrollY = window.scrollY;
    if (moving || scrolled) s.raf = requestAnimationFrame(tick);
    else s.last = 0;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    cueRef.current = cue;
    drawerOpenRef.current = drawerOpen;
    if (!sim.current.raf) sim.current.raf = requestAnimationFrame(tick);
  }, [cue, drawerOpen, tick]);

  useEffect(() => {
    const kick = () => {
      if (!sim.current.raf) sim.current.raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      sim.current.tiltTarget = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
      kick();
    };
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    window.addEventListener("load", kick);
    window.addEventListener("aq:landed", kick);
    window.addEventListener("aq:experience-domain", kick);
    window.addEventListener("pointermove", onMove, { passive: true });
    const settle = setTimeout(kick, 600); // images/fonts can shift the pillar markers after first paint
    const s = sim.current;
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      window.removeEventListener("load", kick);
      window.removeEventListener("aq:landed", kick);
      window.removeEventListener("aq:experience-domain", kick);
      window.removeEventListener("pointermove", onMove);
      clearTimeout(settle);
      clearTimeout(toastTimer.current);
      if (s.raf) cancelAnimationFrame(s.raf);
      s.raf = 0;
      s.last = 0;
    };
  }, [tick]);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-companion-cue]");
    if (targets.length === 0) return;

    let activeTarget: HTMLElement | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeTarget = entry.target as HTMLElement;
            setCue(activeTarget.dataset["companionCue"] ?? null);
            setDrawerOpen(true);
          } else if (activeTarget === entry.target) {
            activeTarget = null;
            setCue(null);
            setDrawerOpen(false);
          }
        }
      },
      { rootMargin: "-8% 0px -8% 0px", threshold: 0 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const tap = (who: Who) => {
    const m = cycleMood();
    setHop(null);
    requestAnimationFrame(() => setHop(who));
    setToast(`${MOOD_LABEL[m]} theme`);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1600);
  };

  return (
    <div className="aq-companions pointer-events-none fixed inset-0 z-30" aria-live="polite">
      <Character who="lynx" wrapRef={wrapRefs.lynx} leanRef={leanRefs.lynx} alt="Lynx — tap to change the page theme" hop={hop === "lynx"} onTap={() => tap("lynx")} onDone={() => setHop(null)} />
      <Character who="eagle" wrapRef={wrapRefs.eagle} leanRef={leanRefs.eagle} alt="Eagle — tap to change the page theme" hop={hop === "eagle"} onTap={() => tap("eagle")} onDone={() => setHop(null)} />
      <aside
        id="companion-message-drawer"
        aria-hidden={!drawerOpen}
        className={`companion-drawer fixed right-3 top-[4.5rem] z-40 w-[min(18rem,calc(100vw-1.5rem))] rounded-2xl border border-brand/40 bg-card/95 p-3 pr-10 text-foreground shadow-2xl backdrop-blur-xl md:right-12 md:top-1/2 md:w-[min(21rem,calc(100vw-5rem))] md:p-5 ${drawerOpen ? "is-open" : ""}`}
      >
        <p className="font-mono text-[10px] tracking-[0.18em] text-brand uppercase">AQUILYNX · mesazh</p>
        <p className="mt-1 text-[13px] font-medium leading-snug md:mt-2 md:text-base md:leading-relaxed" aria-live="polite">
          {cue ?? "Lëviz te Akademia, Studio & Labs ose About për një mesazh të veçantë."}
        </p>
      </aside>
      {cue && (
        <button
          type="button"
          className="companion-drawer-toggle pointer-events-auto fixed right-5 top-[4.65rem] z-50 flex size-8 items-center justify-center rounded-full border border-brand/50 bg-card text-brand shadow-lg transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:right-3 md:top-1/2 md:size-10 md:-translate-y-1/2"
          aria-label={drawerOpen ? "Mbyll panelin e mesazhit" : "Hap panelin e mesazhit"}
          aria-expanded={drawerOpen}
          aria-controls="companion-message-drawer"
          title={drawerOpen ? "Mbyll mesazhin" : "Hap mesazhin"}
          onClick={() => setDrawerOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`size-5 transition-transform duration-300 ${drawerOpen ? "rotate-180" : ""}`} aria-hidden="true">
            <path d="M4 5h16v14H4z" />
            <path d="m14 9-3 3 3 3" />
            <path d="M11 12h6" />
          </svg>
        </button>
      )}
      {toast && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-border bg-card/90 px-4 py-2 text-sm font-medium text-foreground shadow-lg backdrop-blur animate-slide-up">
          {toast}
        </div>
      )}
    </div>
  );
}

function Character(props: {
  who: Who;
  alt: string;
  wrapRef: RefObject<HTMLDivElement | null>;
  leanRef: RefObject<HTMLButtonElement | null>;
  hop: boolean;
  onTap: () => void;
  onDone: () => void;
}) {
  const { who, alt, wrapRef, leanRef, hop, onTap, onDone } = props;
  const [hover, setHover] = useState(false);
  const [rings, setRings] = useState<number[]>([]);
  const glow = hover
    ? "drop-shadow(0 18px 24px var(--companion-shadow)) drop-shadow(0 0 22px var(--brand))"
    : "drop-shadow(0 18px 24px var(--companion-shadow))";
  return (
    <div ref={wrapRef} className="fixed top-0 left-0 will-change-transform" style={{ opacity: 0 }}>
      <button
        ref={leanRef}
        type="button"
        aria-label={alt}
        title="Tap to change the theme"
        data-mascot={who}
        data-companion={who}
        onClick={() => {
          setRings((r) => [...r, Date.now()]);
          onTap();
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="pointer-events-auto block cursor-pointer focus-visible:outline-none"
      >
        <span className="relative block">
          {rings.map((id) => (
            <span
              key={id}
              onAnimationEnd={() => setRings((r) => r.filter((x) => x !== id))}
              className="char-ring absolute inset-0 m-auto size-16 rounded-full border-2 border-brand md:size-28"
            />
          ))}
          <span className={who === "eagle" ? "char-bob block" : "block"}>
            <span className={hop ? "char-hop block" : "block"} onAnimationEnd={(e) => e.target === e.currentTarget && onDone()}>
              {who === "eagle" ? (
                <EagleArtwork
                  className="companion-art char-wing w-20 select-none transition-[filter,scale] duration-300 md:w-28 lg:w-36 2xl:w-44"
                  style={{ scale: hover ? "1.08" : "1", filter: glow }}
                />
              ) : (
                <LynxArtwork
                  className="companion-art char-breathe w-14 select-none transition-[filter,scale] duration-300 md:w-20 lg:w-24 2xl:w-28"
                  style={{ scale: hover ? "1.08" : "1", filter: glow }}
                />
              )}
            </span>
          </span>
          <span className="absolute -bottom-1 left-1/2 h-2 w-3/4 -translate-x-1/2 rounded-full bg-foreground/20 blur-md" aria-hidden />
        </span>
      </button>
    </div>
  );
}

import type { CSSProperties } from "react";
import { EAGLE_PATH, LYNX_PATH } from "@/components/aq/companion-paths";

/** The AQUILYNX lynx (front-facing head mark). Colour comes from currentColor, so themes can recolour it. */
export function LynxArtwork({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox={`0 0 ${LYNX_PATH.w} ${LYNX_PATH.h}`} fill="currentColor" fillRule="evenodd" aria-hidden="true" focusable="false" className={className} style={style}>
      <path d={LYNX_PATH.d} />
    </svg>
  );
}

/** The AQUILYNX eagle in flight. Mirrored by default so it faces into the page from the right-hand side. */
export function EagleArtwork({
  className,
  style,
  flip = true,
}: {
  className?: string;
  style?: CSSProperties;
  flip?: boolean;
}) {
  return (
    <svg viewBox={`0 0 ${EAGLE_PATH.w} ${EAGLE_PATH.h}`} fill="currentColor" fillRule="evenodd" aria-hidden="true" focusable="false" className={className} style={style}>
      <path d={EAGLE_PATH.d} transform={flip ? `translate(${EAGLE_PATH.w} 0) scale(-1 1)` : undefined} />
    </svg>
  );
}
