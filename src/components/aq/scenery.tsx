import { useEffect, useRef } from "react"
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react"

/** Scroll-linked oak and cliff scene behind the shared page companions. */
export function ExperienceScenery() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const inExperience = useInView(ref, { once: false, amount: 0.01 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const nearY = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 70, reduced ? 0 : -40])
  const farY = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 20, reduced ? 0 : -20])

  useEffect(() => {
    if (inExperience) {
      document.documentElement.dataset["experienceDomain"] = "true"
    } else {
      delete document.documentElement.dataset["experienceDomain"]
    }
    window.dispatchEvent(new Event("aq:experience-domain"))
    return () => {
      delete document.documentElement.dataset["experienceDomain"]
    }
  }, [inExperience])

  return (
    <div ref={ref} aria-hidden="true" className="exp-scenery pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="exp-stars" />

      {/* far hills, full width */}
      <motion.svg
        style={{ y: farY }}
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[34%] w-full"
      >
        <path d="M0 300 L0 150 C180 70 330 120 520 100 C720 80 860 20 1060 70 C1220 110 1340 60 1440 90 L1440 300 Z" fill="var(--scene-far)" />
        <path d="M0 300 L0 210 C200 150 380 200 600 170 C820 140 1000 190 1200 160 C1320 142 1390 170 1440 160 L1440 300 Z" fill="var(--scene-mid)" />
      </motion.svg>

      {/* Rock ledges frame the deep valley along the lower edge. */}
      <motion.svg
        style={{ y: farY }}
        viewBox="0 0 1440 1200"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-75"
      >
        <path d="M0 668 108 704 145 766 220 786 267 850 348 875 390 940 462 972 510 1044 570 1070 610 1200H0Z" fill="var(--scene-stone-dark)" />
        <path d="M0 724 92 752 129 812 204 834 246 892 326 916 370 974 446 1008" fill="none" stroke="var(--scene-stone)" strokeWidth="18" strokeLinejoin="round" />
        <path d="M1440 640 1340 680 1308 742 1230 768 1190 830 1114 852 1070 920 1000 948 958 1016 890 1052 850 1200H1440Z" fill="var(--scene-stone-dark)" />
        <path d="M1440 702 1362 732 1322 792 1256 814 1214 872 1138 896 1094 952 1018 986 972 1040" fill="none" stroke="var(--scene-stone)" strokeWidth="18" strokeLinejoin="round" />
        <path d="M36 716 90 730 114 769M230 816 272 829 296 862M1260 792 1300 804 1322 838M1084 914 1128 925 1150 953" fill="none" stroke="var(--scene-stone-highlight)" strokeWidth="5" strokeLinecap="round" opacity=".8" />
      </motion.svg>

      {/* A taller oak silhouette frames the heading. */}
      <motion.svg
        style={{ y: nearY }}
        viewBox="0 0 700 1400"
        className="scene-oak absolute bottom-0 left-0 h-auto w-[min(50vw,700px)] opacity-60 lg:opacity-100"
      >
        <path d="M38 1400C82 1264 42 1175 82 1050 113 954 72 856 106 755 139 651 91 545 128 438 157 354 112 246 151 126L220 96C194 245 243 350 203 462 174 548 230 659 195 766 165 866 214 966 180 1062 148 1160 209 1287 258 1400Z" fill="var(--scene-trunk)" />
        <path d="M89 1114C110 1022 126 962 147 886M120 775C141 690 156 630 173 553M143 448C165 367 174 298 187 220" fill="none" stroke="var(--scene-trunk-dark)" strokeWidth="10" strokeLinecap="round" />
        <path d="M126 805C212 746 335 766 512 690 560 672 620 680 690 652M130 530C222 464 358 485 526 397M150 320C225 258 342 269 480 201M100 1008C43 944 24 892 9 842M118 683C56 638 28 592 8 540" fill="none" stroke="var(--scene-trunk)" strokeWidth="24" strokeLinecap="round" />
        <path d="M126 805C212 746 335 766 512 690 560 672 620 680 690 652M130 530C222 464 358 485 526 397M150 320C225 258 342 269 480 201" fill="none" stroke="var(--scene-trunk-dark)" strokeWidth="3" strokeLinecap="round" opacity=".55" />

        <g className="scene-sway">
          <g fill="var(--scene-leaf-dark)">
            <circle cx="140" cy="178" r="92" /><circle cx="230" cy="142" r="82" />
            <circle cx="52" cy="230" r="74" /><circle cx="294" cy="210" r="69" />
            <circle cx="106" cy="90" r="65" />
          </g>
          <g fill="var(--scene-leaf)">
            <circle cx="133" cy="182" r="68" /><circle cx="227" cy="146" r="60" />
            <circle cx="51" cy="235" r="52" /><circle cx="290" cy="210" r="49" />
            <circle cx="107" cy="108" r="47" />
          </g>
          <g fill="var(--scene-leaf-dark)">
            <circle cx="493" cy="690" r="34" /><circle cx="516" cy="394" r="28" />
            <circle cx="474" cy="201" r="24" /><circle cx="32" cy="540" r="24" />
          </g>
        </g>
        <path d="M58 1270 72 1194M74 1276 101 1205M198 1236 184 1166" stroke="var(--scene-trunk-highlight)" strokeWidth="5" strokeLinecap="round" opacity=".55" />
      </motion.svg>

      {/* ground strip melting into the section edge */}
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[64px] w-full">
        <path d="M0 90 L0 40 C120 22 240 52 380 36 C520 20 640 54 800 38 C960 22 1100 52 1240 34 C1330 24 1400 38 1440 32 L1440 90 Z" fill="var(--scene-ground)" />
        <path d="M0 40 C120 22 240 52 380 36 C520 20 640 54 800 38 C960 22 1100 52 1240 34 C1330 24 1400 38 1440 32" stroke="var(--scene-grass)" strokeOpacity=".55" strokeWidth="3" fill="none" />
        <g fill="var(--scene-stone-dark)">
          <ellipse cx="620" cy="66" rx="26" ry="9" />
          <ellipse cx="652" cy="70" rx="14" ry="6" />
          <ellipse cx="1010" cy="62" rx="30" ry="10" />
          <ellipse cx="1270" cy="68" rx="18" ry="7" />
        </g>
      </svg>

      {/* falling leaves */}
      {[14, 33, 54].map((left, i) => (
        <span key={left} className="scene-leaf" style={{ left: `${left}%`, "--t": `${11 + i * 2}s`, "--d": `${-i * 3.1}s` } as React.CSSProperties} />
      ))}
    </div>
  )
}
