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
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const wrapRefs = { lynx: useRef<HTMLDivElement>(null), eagle: useRef<HTMLDivElement>(null) };
  const leanRefs = { lynx: useRef<HTMLButtonElement>(null), eagle: useRef<HTMLButtonElement>(null) };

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
    const experience = inExperience ? document.getElementById("experience") : null;
    const experienceProgress = experience
      ? clamp01((vh - experience.getBoundingClientRect().top) / (vh + experience.offsetHeight))
      : 0;

    // How engaged the pillars section is (0 = away, 1 = standing on capitals) and how far down the shafts we are.
    let wTarget = 0;
    let descend = 0;
    const pillars = document.querySelector<HTMLElement>("[data-pillars]");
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

    let moving = Math.abs(wTarget - s.pillarW) > 0.002 || Math.abs(s.tiltTarget.x - s.tilt.x) > 0.001 || Math.abs(s.tiltTarget.y - s.tilt.y) > 0.001;

    (["lynx", "eagle"] as Who[]).forEach((who) => {
      const wrap = wrapRefs[who].current;
      const lean = leanRefs[who].current;
      if (!wrap || !lean) return;
      const w = wrap.offsetWidth;
      const h = wrap.offsetHeight;

      // Side / corner resting position
      let bx: number;
      let by: number;
      if (inExperience && !reduced) {
        const drift = Math.sin(experienceProgress * Math.PI) * Math.min(vw * 0.055, 72);
        bx = who === "lynx" ? 20 + drift : vw - w - 20 - drift;
        const verticalProgress =
          who === "lynx" ? 0.76 - 0.54 * experienceProgress : 0.2 + 0.54 * experienceProgress;
        by = vh * verticalProgress - h / 2;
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
      const cap = document.querySelector<HTMLElement>(`[data-perch="${key}"]`);
      const base = document.querySelector<HTMLElement>(`[data-perch-base="${key}"]`);
      if (cap && base && s.pillarW > 0.001) {
        const cr = cap.getBoundingClientRect();
        const br = base.getBoundingClientRect();
        const px = cr.left - w / 2;
        const py = lerp(cr.top, br.top, descend) - h + 12;
        x = lerp(b.x, px, s.pillarW);
        y = lerp(b.y, py, s.pillarW);
      }

      wrap.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      wrap.style.opacity = "1";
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
  const glow = `drop-shadow(0 18px 24px var(--companion-shadow)) drop-shadow(0 0 ${hover ? 22 : 0}px var(--brand))`;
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
                  className="companion-art char-wing w-16 select-none transition-[filter,scale] duration-300 md:w-24 lg:w-32 2xl:w-40"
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

export function LynxArtwork({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      <path
        d="M38 54 27 16l30 28c14-8 32-8 46 0l30-28-11 38c10 14 12 34 4 51-9 19-27 31-46 31s-37-12-46-31c-8-17-6-37 4-51Z"
        fill="currentColor"
        fillOpacity=".12"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="m38 54 11 8m73-8-11 8M58 84h.1m43 0h.1" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="m75 101 5 4 5-4m-5 4v7m-2-2c-12 6-20 7-30 5m31-5c12 6 20 7 30 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m31 95-18-4m19 12-19 2m116-10 18-4m-19 12 19 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".8" />
      <path d="m46 51-7-13m75 13 7-13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

export function EagleArtwork({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      <path
        d="M86 72C62 51 35 43 9 48c15 11 22 25 37 36 11 8 24 12 39 12m9-24c24-21 51-29 77-24-15 11-22 25-37 36-11 8-24 12-39 12"
        fill="currentColor"
        fillOpacity=".12"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M88 60c-9-10-10-25-3-36 7-10 23-12 32-4 8 7 8 18 2 26l21 8-20 7c-3 17-11 32-25 43-2 2-4 5-5 10-1-5-3-8-5-10-14-11-22-26-25-43"
        fill="currentColor"
        fillOpacity=".16"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="m117 23 10 3-10 5m-18 2h.1m14 0h.1M85 114l-8 17m17-17 8 17m-25 0h35" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25 57 47 76m-10-30 20 25m98-14-22 19m10-30-20 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".65" />
    </svg>
  );
}
