import { useEffect, useRef, useState } from "react";
import { EagleMark, LynxMark } from "./Emblems";

export function Companions() {
  const [progress, setProgress] = useState(0);
  const frame = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const top = 68 + progress * 16;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 hidden xl:block">
      <div
        className="companion companion-left absolute left-3 w-20 origin-bottom text-primary 2xl:left-6"
        style={{ top: `${top}vh` }}
      >
        <LynxMark className="size-20 drop-shadow-lg" title="" />
      </div>
      <div
        className="companion companion-right absolute right-3 w-20 origin-bottom text-primary 2xl:right-6"
        style={{ top: `${top - 10}vh` }}
      >
        <EagleMark className="size-20 drop-shadow-lg" title="" />
      </div>
    </div>
  );
}
