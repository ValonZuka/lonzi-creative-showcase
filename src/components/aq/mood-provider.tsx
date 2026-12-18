import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

// Page themes. Scrolling into a section with data-mood switches to it; tapping the
// lynx or eagle cycles through MOOD_CYCLE until the next section change.
export const MOODS = ["cool", "edu", "blockchain", "cloud", "achievement"] as const;
export type Mood = (typeof MOODS)[number];
export type SectionTheme = "default" | "notebook" | "tron";

// Keep the existing interaction moods; presentation uses three reusable themes.
export function themeForMood(mood?: string): SectionTheme {
  if (mood === "edu") return "notebook";
  if (mood === "blockchain") return "tron";
  return "default";
}
export const MOOD_CYCLE: Mood[] = ["edu", "blockchain", "cloud", "achievement", "cool"];
export const MOOD_LABEL: Record<Mood, string> = {
  cool: "AQUILYNX",
  edu: "Education",
  blockchain: "Blockchain",
  cloud: "Cloud",
  achievement: "Achievements",
};

export function nextMood(current: Mood): Mood {
  const i = MOOD_CYCLE.indexOf(current);
  return MOOD_CYCLE[(i + 1) % MOOD_CYCLE.length] ?? "cool";
}

type Ctx = { currentMood: Mood; cycleMood: () => Mood };
const MoodContext = createContext<Ctx | undefined>(undefined);
const isMood = (v: string | null): v is Mood => !!v && (MOODS as readonly string[]).includes(v);

export function MoodProvider({ children }: { children: ReactNode }) {
  const [currentMood, setCurrentMood] = useState<Mood>("cool");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-mood]");
    const ret = document.getElementById("mood-return-cool");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          if (e.target.id === "mood-return-cool") { setCurrentMood("cool"); continue; }
          const m = e.target.getAttribute("data-mood");
          if (isMood(m)) setCurrentMood(m);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => s !== document.documentElement && io.observe(s));
    if (ret) io.observe(ret);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-mood", currentMood);
    document.documentElement.setAttribute("data-theme", themeForMood(currentMood));
  }, [currentMood]);

  const cycleMood = useCallback(() => {
    const n = nextMood(currentMood);
    setCurrentMood(n);
    return n;
  }, [currentMood]);

  return <MoodContext.Provider value={{ currentMood, cycleMood }}>{children}</MoodContext.Provider>;
}

export function useMood() {
  const c = useContext(MoodContext);
  if (!c) throw new Error("useMood must be used within a MoodProvider");
  return c;
}
