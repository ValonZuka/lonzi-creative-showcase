/**
 * Luxury Winter / Christmas atmosphere for the AQUILYNX hero and VIDEO.mp4 showcase.
 * Components:
 *  - <HolidayBackdrop />     — Subtle ambient aurora glow + 60fps multi-depth canvas snowfall across the hero.
 *  - <HolidayFrameOverlay /> — Frosted snowcaps, glowing warm-gold fairy lights, and crystal-pine corner filigree for the video frame.
 *  - <HolidayBadge />        — Sleek frosted "Winter Edition · 2026" pill with faceted snowflake mark.
 *  - <HolidayScene />        — Architectural frosted alpine pine horizon & faceted North Star under the video.
 *
 * After the holidays, remove the holiday imports/JSX from hero.tsx.
 */

import { useEffect, useRef } from "react"

function isDarkTheme(): boolean {
  if (typeof document === "undefined") return true
  const html = document.documentElement
  if (html.classList.contains("dark")) return true
  if (html.classList.contains("light")) return false
  return window.matchMedia("(prefers-color-scheme: dark)").matches
}

interface Snowflake {
  x: number
  y: number
  r: number
  speed: number
  drift: number
  phase: number
  opacity: number
  kind: "bokeh" | "crisp" | "glint"
  rot: number
  rotSpeed: number
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  strokeStyle: string,
  alpha: number,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.globalAlpha = alpha
  ctx.strokeStyle = strokeStyle
  ctx.lineWidth = Math.max(0.7, radius * 0.16)
  ctx.lineCap = "round"

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -radius)
    // tiny branch chevrons
    const b = radius * 0.56
    const s = radius * 0.28
    ctx.moveTo(-s * 0.7, -(b - s * 0.45))
    ctx.lineTo(0, -b)
    ctx.lineTo(s * 0.7, -(b - s * 0.45))
    ctx.stroke()
  }
  ctx.restore()
}

/** Ambient northern-lights aurora glow + smooth multi-depth snowfall behind/over the hero. */
export function HolidayBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let width = 0
    let height = 0
    let rafId = 0
    let dpr = 1
    let flakes: Snowflake[] = []

    const buildFlakes = () => {
      const area = width * height
      const count = Math.min(82, Math.max(36, Math.round(area / 18000)))
      flakes = Array.from({ length: count }, (_, i) => {
        const roll = (i * 0.6180339887) % 1
        const kind: Snowflake["kind"] =
          roll > 0.88 ? "glint" : roll > 0.68 ? "crisp" : "bokeh"
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r:
            kind === "glint"
              ? 4.2 + Math.random() * 3.8
              : kind === "crisp"
                ? 1.4 + Math.random() * 1.9
                : 2.2 + Math.random() * 3.4,
          speed:
            kind === "bokeh"
              ? 0.28 + Math.random() * 0.36
              : kind === "crisp"
                ? 0.55 + Math.random() * 0.65
                : 0.38 + Math.random() * 0.38,
          drift: 0.25 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          opacity:
            kind === "bokeh"
              ? 0.14 + Math.random() * 0.22
              : kind === "crisp"
                ? 0.4 + Math.random() * 0.42
                : 0.45 + Math.random() * 0.38,
          kind,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.012,
        }
      })
    }

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect()
      width = rect?.width ?? window.innerWidth
      height = rect?.height ?? 720
      dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildFlakes()
    }

    // Soft flake drawn once per theme, then reused (no new gradient per flake per frame).
    const sprite = document.createElement("canvas")
    sprite.width = sprite.height = 32
    let spriteDark: boolean | null = null
    const paintSprite = (dark: boolean) => {
      const s = sprite.getContext("2d")
      if (!s) return
      spriteDark = dark
      const rgb = dark ? ["255, 250, 240", "191, 224, 255"] : ["120, 155, 200", "160, 190, 225"]
      const grad = s.createRadialGradient(16, 16, 0, 16, 16, 16)
      grad.addColorStop(0, `rgba(${rgb[0]}, ${dark ? 1 : 0.85})`)
      grad.addColorStop(dark ? 0.55 : 0.6, `rgba(${rgb[1]}, ${dark ? 0.45 : 0.3})`)
      grad.addColorStop(1, `rgba(${rgb[1]}, 0)`)
      s.clearRect(0, 0, 32, 32)
      s.fillStyle = grad
      s.fillRect(0, 0, 32, 32)
    }

    let lastDraw = 0
    const renderFrame = (time: number) => {
      // 30 fps is enough for snow; movement below is doubled to keep the same speed.
      if (!reduced && time && time - lastDraw < 32) {
        rafId = requestAnimationFrame(renderFrame)
        return
      }
      lastDraw = time
      const dark = isDarkTheme()
      if (dark !== spriteDark) paintSprite(dark)
      const t = time * 0.001
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]!
        if (!reduced) {
          f.y += f.speed * 2
          f.x += Math.sin(t * 0.8 + f.phase) * f.drift * 2
          f.rot += f.rotSpeed * 2
          if (f.y > height + 16) {
            f.y = -14
            f.x = Math.random() * width
          }
          if (f.x > width + 16) f.x = -14
          else if (f.x < -16) f.x = width + 14
        }

        const twinkle = reduced ? 1 : 0.72 + 0.28 * Math.sin(t * 2.1 + f.phase)
        const alpha = f.opacity * twinkle

        if (f.kind === "glint") {
          const stroke = dark ? "#e9f4ff" : "#5678a3"
          drawCrystal(ctx, f.x, f.y, f.r, f.rot, stroke, alpha)
        } else if (f.kind === "bokeh") {
          ctx.globalAlpha = alpha
          ctx.drawImage(sprite, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2)
          ctx.globalAlpha = 1
        } else {
          ctx.save()
          ctx.globalAlpha = alpha
          ctx.fillStyle = dark ? (i % 5 === 0 ? "#ffe7b0" : "#f4f9ff") : "#4e6d94"
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
      }

      if (!reduced) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    resize()
    renderFrame(0)
    cancelAnimationFrame(rafId)

    // Off-screen or hidden tab: stop the snow, the hero video and the hero CSS animations.
    const section = canvas.closest("section")
    const video = section?.querySelector("video")
    let inView = false
    const sync = () => {
      const active = inView && !document.hidden
      cancelAnimationFrame(rafId)
      section?.toggleAttribute("data-offscreen", !active)
      if (active) {
        video?.play()?.catch(() => {})
        if (!reduced) rafId = requestAnimationFrame(renderFrame)
      } else {
        video?.pause()
      }
    }
    const io = new IntersectionObserver(([entry]) => {
      inView = !!entry?.isIntersecting
      sync()
    })
    io.observe(canvas)
    document.addEventListener("visibilitychange", sync)

    const onResize = () => {
      resize()
      if (reduced) renderFrame(0)
    }

    const observer = new MutationObserver(() => {
      if (reduced) renderFrame(0)
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    window.addEventListener("resize", onResize, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", onResize)
      document.removeEventListener("visibilitychange", sync)
      io.disconnect()
      observer.disconnect()
    }
  }, [])

  return (
    <div className="hw-backdrop" aria-hidden="true">
      <div className="hw-aurora hw-aurora-1" />
      <div className="hw-aurora hw-aurora-2" />
      <div className="hw-aurora hw-aurora-3" />
      <canvas ref={canvasRef} className="hw-snow-canvas" />
    </div>
  )
}

/** Small geometric crystal icon for badges / accents */
function SnowflakeMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07" />
      <path d="m12 5-2 2m2-2 2 2M12 19l-2-2m2 2 2-2M5 12l2-2m-2 2 2 2M19 12l-2-2m2 2-2 2" />
    </svg>
  )
}

/** Sleek frosted pill displayed near the hero video caption or heading */
export function HolidayBadge() {
  return (
    <span className="hw-badge" aria-label="Winter Holiday Edition">
      <SnowflakeMark className="hw-badge-icon" />
      <span className="hw-badge-text">Winter Season · 2027</span>
      <span className="hw-badge-dot" aria-hidden="true" />
    </span>
  )
}

/** Frosted filigree ornament placed on each corner of the VIDEO.mp4 frame */
function CornerFiligree({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 72 72" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hw-gold-edge" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff4cf" />
          <stop offset="45%" stopColor="#e8b853" />
          <stop offset="100%" stopColor="#8d6218" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="hw-crystal-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#a8ddff" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#6eb6ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Fine beveled corner bracket */}
      <path
        d="M5 42 V16 C5 9.925 9.925 5 16 5 H42"
        stroke="url(#hw-gold-edge)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M10 29 V17 C10 13.134 13.134 10 17 10 H29"
        stroke="rgba(220, 240, 255, 0.55)"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      {/* Delicate frosted pine sprigs tucked at the corner */}
      <g strokeLinecap="round" opacity="0.9">
        <path d="M9 12 C18 9 26 11 33 17" stroke="#1f6f54" strokeWidth="1.5" />
        <path d="M12 9 C9 18 11 26 17 33" stroke="#175a44" strokeWidth="1.5" />
        <path d="M15 11 L21 7 M20 12 L26 9 M25 14 L31 12" stroke="#48a883" strokeWidth="1.2" />
        <path d="M11 15 L7 21 M12 20 L9 26 M14 25 L12 31" stroke="#3c9674" strokeWidth="1.2" />
        <path d="M18 13 L23 18 M13 18 L18 23" stroke="#d9f0ff" strokeWidth="0.85" opacity="0.7" />
      </g>
      {/* Subtle ruby winter berries */}
      <circle cx="15" cy="14" r="2.2" fill="#e13b4e" />
      <circle cx="19.5" cy="11.5" r="1.7" fill="#c9273a" />
      <circle cx="12" cy="19" r="1.8" fill="#d93245" />
      <circle cx="14.3" cy="13.2" r="0.65" fill="#fff" opacity="0.85" />
      {/* Faceted frost star at the tip */}
      <circle cx="7" cy="7" r="7" fill="url(#hw-crystal-glow)" />
      <path
        d="M7 1.5 L8.2 5.8 L12.5 7 L8.2 8.2 L7 12.5 L5.8 8.2 L1.5 7 L5.8 5.8 Z"
        fill="#f7fcff"
      />
    </svg>
  )
}

/** Deterministic pseudo-random helper so SSR and client render identical SVG geometry */
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Organic frosted evergreen & red-berry garland recreated in code from the reference photo */
function FrostedBerryGarland() {
  const rand = mulberry32(20261225)
  const w = 640
  const vineY = (x: number) => {
    const t = x / w
    return 36 + Math.sin(t * Math.PI * 3.1 + 0.35) * 6.5 + Math.cos(t * Math.PI * 6.2 - 0.5) * 2.8
  }

  // Main undulating woody vine path
  const vinePts: string[] = []
  for (let x = 6; x <= w - 6; x += 12) {
    vinePts.push(`${x.toFixed(1)},${vineY(x).toFixed(1)}`)
  }
  const mainVinePath = `M${vinePts[0]} ${vinePts.slice(1).map((p) => `L${p}`).join(" ")}`

  const pinePalette = ["#1d3d32", "#264e3f", "#336150", "#497967", "#699384", "#8db0a4"]
  const twigs: { d: string; w: number; color: string }[] = []
  const fronds: { d: string; color: string; w: number; op: number }[] = []
  const frostTips: { d: string; w: number; op: number }[] = []

  // Build organic branching cypress/pine sprigs along the vine
  const sprigCount = 58
  for (let i = 0; i < sprigCount; i++) {
    const t = i / (sprigCount - 1)
    const x = 14 + t * (w - 28) + (rand() - 0.5) * 6
    const y = vineY(x) + (rand() - 0.5) * 3.2
    const side = i % 2 === 0 ? -1 : 1
    const angle = side * (0.42 + rand() * 0.92) + (rand() - 0.5) * 0.25
    const len = 14 + rand() * 19
    const ex = x + Math.cos(angle) * len * (side > 0 ? 0.9 : 0.85) + (rand() - 0.5) * 8
    const ey = y + Math.sin(angle) * len
    const mx = (x + ex) * 0.5 + (rand() - 0.5) * 5
    const my = (y + ey) * 0.5 + (rand() - 0.5) * 4

    twigs.push({
      d: `M${x.toFixed(1)} ${y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
      w: 1.0 + rand() * 0.7,
      color: rand() > 0.4 ? "#3b2c24" : "#2d3b32",
    })

    // Feathery cedar/pine needles radiating along each twig
    const needlePairs = 5 + Math.floor(rand() * 4)
    const dx = ex - x
    const dy = ey - y
    const baseAngle = Math.atan2(dy, dx)
    for (let j = 1; j <= needlePairs; j++) {
      const f = j / (needlePairs + 0.4)
      const nx = x + dx * f + (mx - (x + ex) * 0.5) * 4 * f * (1 - f)
      const ny = y + dy * f + (my - (y + ey) * 0.5) * 4 * f * (1 - f)
      const nLen = (1 - f * 0.42) * (6.2 + rand() * 6.5)

      for (const s of [-1, 1]) {
        const na = baseAngle + s * (0.42 + rand() * 0.36)
        const tx = nx + Math.cos(na) * nLen
        const ty = ny + Math.sin(na) * nLen
        const color = pinePalette[Math.floor(rand() * pinePalette.length)]!
        fronds.push({
          d: `M${nx.toFixed(1)} ${ny.toFixed(1)} L${tx.toFixed(1)} ${ty.toFixed(1)}`,
          color,
          w: 1.15 + rand() * 0.85,
          op: 0.82 + rand() * 0.18,
        })

        // Subtle frost/snow dusting on upper & outer fronds
        if (rand() > 0.58) {
          const fx0 = nx + (tx - nx) * 0.38
          const fy0 = ny + (ty - ny) * 0.38
          frostTips.push({
            d: `M${fx0.toFixed(1)} ${fy0.toFixed(1)} L${tx.toFixed(1)} ${ty.toFixed(1)}`,
            w: 0.9 + rand() * 0.65,
            op: 0.45 + rand() * 0.42,
          })
        }
      }
    }
  }

  // Organic crimson berry clusters matching the photo's spacing
  const clusterXs = [28, 74, 134, 198, 266, 326, 386, 444, 502, 558, 606]
  const clusters = clusterXs.map((cx, idx) => {
    const baseY = vineY(cx) + (idx % 2 === 0 ? -4 : 5)
    const count = idx % 3 === 0 ? 5 : idx % 2 === 0 ? 4 : 3
    const berries = Array.from({ length: count }, (_, b) => {
      const a = (b / count) * Math.PI * 2 + rand() * 0.9
      const dist = 2.6 + rand() * 5.8
      const r = 2.7 + rand() * 1.45
      return {
        x: cx + Math.cos(a) * dist,
        y: baseY + Math.sin(a) * dist * 0.85,
        r,
      }
    })
    return { cx, baseY, berries }
  })

  return (
    <svg className="hw-berry-garland" viewBox="0 0 640 84" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="hw-berry-grad" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ff6b78" />
          <stop offset="32%" stopColor="#d92434" />
          <stop offset="78%" stopColor="#99111f" />
          <stop offset="100%" stopColor="#5e0811" />
        </radialGradient>
      </defs>

      {/* Main undulating dark woody stem */}
      <path d={mainVinePath} fill="none" stroke="#3a2c24" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d={mainVinePath} fill="none" stroke="#223e33" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />

      {/* Side twigs */}
      <g fill="none" strokeLinecap="round">
        {twigs.map((tw, i) => (
          <path key={i} d={tw.d} stroke={tw.color} strokeWidth={tw.w} opacity="0.9" />
        ))}
      </g>

      {/* Feathery frosted evergreen fronds */}
      <g fill="none" strokeLinecap="round">
        {fronds.map((f, i) => (
          <path key={i} d={f.d} stroke={f.color} strokeWidth={f.w} opacity={f.op} />
        ))}
      </g>

      {/* Soft snow & frost dusting across needles */}
      <g fill="none" stroke="#eff7ff" strokeLinecap="round">
        {frostTips.map((ft, i) => (
          <path key={i} d={ft.d} strokeWidth={ft.w} opacity={ft.op} />
        ))}
      </g>

      {/* Glossy crimson holly berry clusters */}
      {clusters.map((cl, i) => (
        <g key={i} className="hw-berry-cluster">
          {/* Tiny stems linking berries to the vine */}
          {cl.berries.map((b, j) => (
            <path
              key={`s-${j}`}
              d={`M${cl.cx.toFixed(1)} ${cl.baseY.toFixed(1)} L${b.x.toFixed(1)} ${b.y.toFixed(1)}`}
              stroke="#462520"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          ))}
          {/* Glossy berries */}
          {cl.berries.map((b, j) => (
            <g key={`b-${j}`}>
              <circle cx={b.x} cy={b.y} r={b.r} fill="url(#hw-berry-grad)" />
              <circle cx={b.x - b.r * 0.32} cy={b.y - b.r * 0.32} r={b.r * 0.28} fill="#fff" opacity="0.78" />
              <circle cx={b.x + b.r * 0.35} cy={b.y + b.r * 0.28} r={b.r * 0.16} fill="#3d050a" opacity="0.55" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

const FAIRY_LIGHTS: { x: number; y: number; color: string; glow: string; delay: number; r: number }[] = [
  { x: 42, y: 12, color: "#fff3cc", glow: "#ffd166", delay: 0.0, r: 3.1 },
  { x: 96, y: 20, color: "#d6f0ff", glow: "#7cc8ff", delay: -0.7, r: 2.7 },
  { x: 152, y: 17, color: "#ffe19e", glow: "#f5b041", delay: -1.4, r: 3.2 },
  { x: 210, y: 9, color: "#ffbcc4", glow: "#f04c5f", delay: -0.4, r: 2.8 },
  { x: 270, y: 18, color: "#fff5d8", glow: "#ffcf5c", delay: -1.9, r: 3.2 },
  { x: 330, y: 20, color: "#d8f2ff", glow: "#7fd1ff", delay: -1.1, r: 2.7 },
  { x: 390, y: 10, color: "#ffe29f", glow: "#f2b24c", delay: -2.2, r: 3.2 },
  { x: 448, y: 19, color: "#ffd2d8", glow: "#eb4e60", delay: -0.9, r: 2.6 },
  { x: 506, y: 19, color: "#fff4d4", glow: "#ffce54", delay: -1.6, r: 3.1 },
  { x: 558, y: 11, color: "#d9f3ff", glow: "#80d1ff", delay: -0.3, r: 2.8 },
]

/**
 * Luxury frosted snowcaps, the organic red-berry pine garland, glowing warm-gold fairy lights,
 * delicate frost corners, and subtle inner crystal shimmer framing the VIDEO.mp4 container.
 */
export function HolidayFrameOverlay() {
  return (
    <div className="hw-frame-decor" aria-hidden="true">
      {/* Subtle outer aura glow tailored for winter */}
      <div className="hw-frame-glow" />

      {/* Crisp frosted snowcaps draped naturally along the top rim */}
      <svg className="hw-snowcap" viewBox="0 0 600 34" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="hw-snow-fill" x1="0" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="55%" stopColor="#e5f2ff" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#bdd8f2" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="hw-icicle-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eaf6ff" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#9cd0ff" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        {/* Left soft snow drift */}
        <path
          d="M12 12 C26 2 52 1 78 6 C104 11 124 3 154 5 C176 7 194 12 208 13 C172 16 140 15 112 17 C86 19 60 15 36 16 C22 17 14 15 12 12 Z"
          fill="url(#hw-snow-fill)"
        />
        {/* Center ridge snow drift */}
        <path
          d="M238 13 C258 4 282 2 308 7 C332 11 356 4 382 6 C398 7 412 11 420 13 C386 16 352 15 322 17 C292 18 264 16 238 13 Z"
          fill="url(#hw-snow-fill)"
        />
        {/* Right soft snow drift */}
        <path
          d="M446 13 C466 5 492 2 518 7 C544 12 566 5 588 12 C586 16 568 18 544 16 C518 14 490 18 468 16 C456 15 449 14 446 13 Z"
          fill="url(#hw-snow-fill)"
        />
        {/* Delicate crystalline icicles */}
        <path d="M88 16 L90.8 29 L93.2 16 Z" fill="url(#hw-icicle-fill)" />
        <path d="M101 16 L103 24 L105 16 Z" fill="url(#hw-icicle-fill)" />
        <path d="M312 16 L314.5 31 L317 16 Z" fill="url(#hw-icicle-fill)" />
        <path d="M326 16 L328 23 L330 16 Z" fill="url(#hw-icicle-fill)" />
        <path d="M510 15 L512.5 27 L515 15 Z" fill="url(#hw-icicle-fill)" />
      </svg>

      {/* Organic frosted evergreen & red-berry garland inspired by the uploaded image */}
      <FrostedBerryGarland />

      {/* Delicate champagne-gold wire & glowing fairy lights woven through the garland */}
      <svg className="hw-lights" viewBox="0 0 600 40" focusable="false">
        <defs>
          <radialGradient id="hw-halo-gold">
            <stop offset="0%" stopColor="#fff4cf" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#f7c85c" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f7c85c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hw-halo-ice">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="42%" stopColor="#8bd4ff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8bd4ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hw-halo-ruby">
            <stop offset="0%" stopColor="#ffe4e8" stopOpacity="0.9" />
            <stop offset="42%" stopColor="#f04c5f" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f04c5f" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M0 6 Q105 26 210 9 Q300 28 390 10 Q495 27 600 6"
          fill="none"
          stroke="url(#hw-gold-wire)"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        <defs>
          <linearGradient id="hw-gold-wire" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9e7428" stopOpacity="0.2" />
            <stop offset="20%" stopColor="#e5be6a" />
            <stop offset="50%" stopColor="#fff0c0" />
            <stop offset="80%" stopColor="#e5be6a" />
            <stop offset="100%" stopColor="#9e7428" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {FAIRY_LIGHTS.map((b, i) => {
          const haloId =
            b.glow === "#7cc8ff" || b.glow === "#7fd1ff" || b.glow === "#80d1ff"
              ? "hw-halo-ice"
              : b.glow === "#f04c5f" || b.glow === "#eb4e60"
                ? "hw-halo-ruby"
                : "hw-halo-gold"
          return (
            <g
              key={i}
              className="hw-light-bulb"
              style={{ animationDelay: `${b.delay}s`, animationDuration: `${2.3 + (i % 4) * 0.45}s` }}
            >
              <circle cx={b.x} cy={b.y + 4} r={b.r * 4.2} fill={`url(#${haloId})`} />
              <rect x={b.x - 1.1} y={b.y - 0.5} width="2.2" height="2.4" rx="0.6" fill="#c9a14c" />
              <circle cx={b.x} cy={b.y + 4} r={b.r} fill={b.color} />
              <circle cx={b.x - 0.8} cy={b.y + 3.2} r={b.r * 0.35} fill="#ffffff" />
            </g>
          )
        })}
      </svg>

      {/* Four frosted crystal + pine filigree corners */}
      <CornerFiligree className="hw-corner hw-corner-tl" />
      <CornerFiligree className="hw-corner hw-corner-tr" />
      <CornerFiligree className="hw-corner hw-corner-bl" />
      <CornerFiligree className="hw-corner hw-corner-br" />

      {/* Subtle twinkling starlight dust over the rim */}
      <span className="hw-sparkle hw-sparkle-1" />
      <span className="hw-sparkle hw-sparkle-2" />
      <span className="hw-sparkle hw-sparkle-3" />
      <span className="hw-sparkle hw-sparkle-4" />
    </div>
  )
}

const GOLD = "#ffd45c"
const RED = "#e0313f"
const BLUE = "#3b9cf0"
const SILVER = "#e8eef7"

function Bauble({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.28} fill="#fff" opacity="0.75" />
      <rect x={x - r * 0.28} y={y - r - r * 0.35} width={r * 0.56} height={r * 0.45} fill="#c9a24a" />
    </g>
  )
}

/** Original animated Christmas tree and hopping gift boxes under the hero video. */
export function HolidayScene() {
  const baubles: [number, number, number, string][] = [
    [112, 50, 4.5, RED], [99, 70, 5, GOLD], [128, 73, 4.5, BLUE], [90, 95, 5, BLUE], [115, 99, 5.5, RED],
    [137, 93, 4.5, SILVER], [78, 122, 5, GOLD], [103, 125, 5, SILVER], [128, 121, 5.5, GOLD], [149, 126, 5, RED],
  ]
  return (
    <svg className="holiday-scene" viewBox="0 0 220 168" aria-hidden="true" focusable="false">
      <ellipse cx="112" cy="156" rx="102" ry="9" fill="#9fb4d6" opacity="0.28" />
      <rect x="104" y="138" width="16" height="18" rx="2" fill="#7a4b2a" />
      <path d="M112 72 L152 116 Q146 120 140 116 L168 142 Q154 149 140 140 Q126 152 112 141 Q98 152 84 140 Q70 149 56 142 L84 116 Q78 120 72 116 Z" fill="#12543a" />
      <path d="M112 48 L144 86 Q138 90 132 86 L154 108 Q140 114 128 106 Q120 116 112 107 Q104 116 96 106 Q84 114 70 108 L92 86 Q86 90 80 86 Z" fill="#1a7049" />
      <path d="M112 20 L136 52 Q131 56 126 52 L142 72 Q130 78 122 70 Q117 79 112 71 Q107 79 102 70 Q94 78 82 72 L98 52 Q93 56 88 52 Z" fill="#279363" />
      <path d="M94 68 Q112 82 134 62 M80 100 Q112 120 146 92 M68 134 Q112 152 160 124" fill="none" stroke="#f3d27a" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
      {baubles.map(([x, y, r, color], i) => (
        <g key={i} className="hs-bulb" color={color} style={{ animationDelay: `${(i % 5) * -0.45}s` }}>
          <Bauble x={x} y={y} r={r} color={color} />
        </g>
      ))}
      <path className="hs-star" d="M112 2 L117 15 L131 16 L120 24.5 L124 38 L112 30 L100 38 L104 24.5 L93 16 L107 15 Z" fill={GOLD} />
      <g className="hs-gift">
        <rect x="30" y="126" width="36" height="30" rx="3" fill="#c92d3a" />
        <rect x="27" y="119" width="42" height="10" rx="3" fill={RED} />
        <path d="M44 119h8v37h-8z" fill={GOLD} />
        <path d="M48 119c-13-2-15-15-6-13 4 1 6 8 6 13zm0 0c13-2 15-15 6-13-4 1-6 8-6 13z" fill={GOLD} />
      </g>
      <g className="hs-gift" style={{ animationDelay: "-1.2s" }}>
        <rect x="156" y="134" width="28" height="22" rx="3" fill="#2a74c0" />
        <rect x="153" y="128" width="34" height="9" rx="3" fill={BLUE} />
        <path d="M167 128h6v28h-6z" fill="#fff" />
        <path d="M170 128c-10-2-11-11-5-10 3 1 5 6 5 10zm0 0c10-2 11-11 5-10-3 1-5 6-5 10z" fill="#fff" />
      </g>
      <g className="hs-gift" style={{ animationDelay: "-2.1s" }}>
        <rect x="190" y="142" width="20" height="14" rx="2" fill="#7f4fc9" />
        <path d="M197.5 142h5v14h-5z" fill={GOLD} />
      </g>
      {[[28, 26], [62, 52], [176, 34], [196, 80], [40, 86], [166, 66]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill="#9fb4d6" className="hs-snow" style={{ animationDelay: `${i * -1.1}s` }} />
      ))}
    </svg>
  )
}
