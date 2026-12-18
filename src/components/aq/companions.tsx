import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MOOD_LABEL, useMood } from "@/components/aq/mood-provider";

/**
 * A Balkan lynx and golden eagle that glide with scrolling, lean toward the
 * pointer, and enter a neon standoff in the blockchain mood. Tapping either
 * character cycles the page mood and triggers a hop.
 */
export function Companions() {
  const { currentMood, cycleMood } = useMood();
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hop, setHop] = useState<"lynx" | "eagle" | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const frame = useRef(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    const onMove = (e: PointerEvent) => {
      setTilt({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame.current);
      clearTimeout(toastTimer.current);
    };
  }, []);

  const tap = (who: "lynx" | "eagle") => {
    const m = cycleMood();
    setHop(null);
    requestAnimationFrame(() => setHop(who));
    setToast(`${MOOD_LABEL[m]} theme`);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1600);
  };

  const top = 52 + progress * 22;

  return (
    <>
      <div className="aq-companions pointer-events-none fixed inset-0 z-30 hidden lg:block" aria-live="polite">
        <Character
          who="lynx"
          alt="Lynx — tap to change the page theme"
          side="left"
          top={top}
          tilt={tilt}
          hop={hop === "lynx"}
          onTap={() => tap("lynx")}
          onDone={() => setHop(null)}
        />
        <Character
          who="eagle"
          alt="Eagle — tap to change the page theme"
          side="right"
          top={top - 18}
          tilt={tilt}
          hop={hop === "eagle"}
          onTap={() => tap("eagle")}
          onDone={() => setHop(null)}
        />
        {toast && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-border bg-card/90 px-4 py-2 text-sm font-medium text-foreground shadow-lg backdrop-blur animate-slide-up">
            {toast}
          </div>
        )}
      </div>
      {/* Phones/tablets: compact tap target so the theme cycle still works */}
      <button
        type="button"
        onClick={() => tap("lynx")}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-border bg-card/90 py-1 pl-1 pr-3 text-xs font-medium text-foreground shadow-lg backdrop-blur lg:hidden"
        aria-label="Change page theme"
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-secondary">
          <LynxArtwork className="companion-art size-7" />
        </span>
        {MOOD_LABEL[currentMood]}
      </button>
    </>
  );
}

function Character(props: {
  who: "lynx" | "eagle";
  alt: string;
  side: "left" | "right";
  top: number;
  tilt: { x: number; y: number };
  hop: boolean;
  onTap: () => void;
  onDone: () => void;
}) {
  const { who, alt, side, top, tilt, hop, onTap, onDone } = props;
  const [hover, setHover] = useState(false);
  const [rings, setRings] = useState<number[]>([]);
  const lean = side === "left" ? tilt.x : -tilt.x;
  const style: CSSProperties = {
    top: `${top}vh`,
    [side]: "1.25rem",
    transform: `translateY(-50%) perspective(600px) rotateY(${lean * 14}deg) rotateX(${-tilt.y * 6}deg)`,
  };
  return (
    <button
      type="button"
      aria-label={alt}
      title="Tap to change the theme"
      data-mascot={who}
      data-companion={who}
      onClick={() => { setRings((r) => [...r, Date.now()]); onTap(); }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="pointer-events-auto absolute cursor-pointer transition-[top,transform] duration-700 ease-out focus-visible:outline-none"
      style={style}
    >
      <span className="relative block">
        {rings.map((id) => (
          <span
            key={id}
            onAnimationEnd={() => setRings((r) => r.filter((x) => x !== id))}
            className="char-ring absolute inset-0 m-auto size-28 rounded-full border-2 border-brand"
          />
        ))}
        <span className={who === "eagle" ? "char-bob block" : "block"}>
          <span className={hop ? "char-hop block" : "block"} onAnimationEnd={(e) => e.target === e.currentTarget && onDone()}>
            {who === "eagle" ? (
              <EagleArtwork
                className="companion-art char-wing w-32 select-none transition-[filter,scale] duration-300 2xl:w-40"
                style={{
                  scale: hover ? "1.08" : "1",
                  filter: `drop-shadow(0 18px 24px color-mix(in oklab, var(--foreground) 28%, transparent)) drop-shadow(0 0 ${hover ? 22 : 0}px var(--brand))`,
                }}
              />
            ) : (
              <LynxArtwork
                className="companion-art char-breathe w-24 select-none transition-[filter,scale] duration-300 2xl:w-28"
                style={{
                  scale: hover ? "1.08" : "1",
                  filter: `drop-shadow(0 18px 24px color-mix(in oklab, var(--foreground) 28%, transparent)) drop-shadow(0 0 ${hover ? 22 : 0}px var(--brand))`,
                }}
              />
            )}
          </span>
        </span>
        <span
          className="absolute -bottom-1 left-1/2 h-3 w-3/4 -translate-x-1/2 rounded-full bg-foreground/20 blur-md"
          aria-hidden
        />
      </span>
    </button>
  );
}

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
