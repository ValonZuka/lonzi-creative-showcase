import { useEffect, useRef, useState, type CSSProperties } from "react";
import eagleAsset from "@/assets/companion-eagle.webp.asset.json";
import lynxAsset from "@/assets/companion-lynx.webp.asset.json";
import { MOOD_LABEL, useMood } from "@/components/aq/mood-provider";

/**
 * The AQUILYNX characters: a Balkan lynx (left) and a golden eagle (right).
 * They breathe, glide with the scroll, lean toward the cursor and turn to the
 * Work section when it is in view. Tapping either one cycles the page theme
 * (education → blockchain → cloud → achievements → default).
 */
const eagleImg = eagleAsset.url;
const lynxImg = lynxAsset.url;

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
      <div className="pointer-events-none fixed inset-0 z-30 hidden lg:block" aria-live="polite">
        <Character
          who="lynx"
          src={lynxImg}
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
          src={eagleImg}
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
        <img src={lynxImg} alt="" className="size-9 rounded-full bg-secondary object-cover object-top" />
        {MOOD_LABEL[currentMood]}
      </button>
    </>
  );
}

function Character(props: {
  who: "lynx" | "eagle";
  src: string;
  alt: string;
  side: "left" | "right";
  top: number;
  tilt: { x: number; y: number };
  hop: boolean;
  onTap: () => void;
  onDone: () => void;
}) {
  const { who, src, alt, side, top, tilt, hop, onTap, onDone } = props;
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
            <img
              src={src}
              alt=""
              draggable={false}
              className={(who === "eagle" ? "char-wing w-32 2xl:w-40" : "char-breathe w-24 2xl:w-28") + " select-none transition-[filter,scale] duration-300"}
              style={{
                scale: hover ? "1.08" : "1",
                filter: `drop-shadow(0 18px 24px color-mix(in oklab, var(--foreground) 28%, transparent)) drop-shadow(0 0 ${hover ? 22 : 0}px var(--brand))`,
              }}
            />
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
