import { useEffect, useRef } from "react"
import { useReducedMotion } from "motion/react"

type BlockNode = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  kind: "red" | "blue"
}

type Packet = {
  from: number
  to: number
  t: number
  speed: number
  kind: "red" | "blue"
}

const MAX_NODES = 28
const LINK_DISTANCE = 185

export function StudioNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let inView = false
    let nodes: BlockNode[] = []
    let packets: Packet[] = []

    const seedScene = (w: number, h: number) => {
      const targetCount = Math.min(MAX_NODES, Math.max(18, Math.floor((w * h) / 42000)))
      nodes = Array.from({ length: targetCount }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        size: 5 + (i % 4) * 2,
        kind: i % 2 === 0 ? "red" : "blue",
      }))
      packets = []
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (nodes.length === 0) {
        seedScene(width, height)
      } else {
        for (const n of nodes) {
          n.x = Math.min(width, Math.max(0, n.x))
          n.y = Math.min(height, Math.max(0, n.y))
        }
      }
    }

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height)

      if (animate) {
        for (const n of nodes) {
          n.x += n.vx * 2
          n.y += n.vy * 2
          if (n.x < 8 || n.x > width - 8) n.vx *= -1
          if (n.y < 8 || n.y > height - 8) n.vy *= -1
        }
      }

      const activeLinks: Array<[number, number, number]> = []

      // Glowing links between nearby blocks
      ctx.save()
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        if (!a) continue
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          if (!b) continue
          const dx = b.x - a.x
          const dy = b.y - a.y
          const dist = Math.hypot(dx, dy)
          if (dist < LINK_DISTANCE) {
            const alpha = (1 - dist / LINK_DISTANCE) * 0.42
            activeLinks.push([i, j, alpha])
            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
            grad.addColorStop(
              0,
              a.kind === "red" ? `rgba(239, 68, 68, ${alpha})` : `rgba(59, 130, 246, ${alpha})`,
            )
            grad.addColorStop(
              1,
              b.kind === "red" ? `rgba(239, 68, 68, ${alpha})` : `rgba(59, 130, 246, ${alpha})`,
            )
            ctx.strokeStyle = grad
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            // Wide faint pass = glow, much cheaper than shadowBlur.
            ctx.globalAlpha = 0.25
            ctx.lineWidth = 5
            ctx.stroke()
            ctx.globalAlpha = 1
            ctx.lineWidth = 1.15
            ctx.stroke()
          }
        }
      }
      ctx.restore()

      // Spawn & advance packets along links
      if (animate && activeLinks.length > 0 && packets.length < 18 && Math.random() < 0.44) {
        const link = activeLinks[Math.floor(Math.random() * activeLinks.length)]
        const fromNode = link ? nodes[link[0]] : undefined
        if (link && fromNode) {
          packets.push({
            from: link[0],
            to: link[1],
            t: 0,
            speed: 0.012 + Math.random() * 0.014,
            kind: fromNode.kind,
          })
        }
      }

      if (animate) {
        ctx.save()
        const nextPackets: Packet[] = []
        for (const p of packets) {
          p.t += p.speed * 2
          if (p.t >= 1) continue
          const a = nodes[p.from]
          const b = nodes[p.to]
          if (!a || !b) continue
          const px = a.x + (b.x - a.x) * p.t
          const py = a.y + (b.y - a.y) * p.t
          ctx.fillStyle = p.kind === "red" ? "rgba(239, 68, 68, 0.25)" : "rgba(59, 130, 246, 0.25)"
          ctx.beginPath()
          ctx.arc(px, py, 6, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = p.kind === "red" ? "rgba(248, 113, 113, 0.95)" : "rgba(96, 165, 250, 0.95)"
          ctx.beginPath()
          ctx.arc(px, py, 2.2, 0, Math.PI * 2)
          ctx.fill()
          nextPackets.push(p)
        }
        packets = nextPackets
        ctx.restore()
      }

      // Floating red & blue blocks
      ctx.save()
      for (const n of nodes) {
        const half = n.size / 2
        const isRed = n.kind === "red"
        ctx.fillStyle = isRed ? "rgba(239, 68, 68, 0.14)" : "rgba(59, 130, 246, 0.14)"
        ctx.fillRect(n.x - half - 4, n.y - half - 4, n.size + 8, n.size + 8)
        ctx.fillStyle = isRed ? "rgba(239, 68, 68, 0.28)" : "rgba(59, 130, 246, 0.28)"
        ctx.strokeStyle = isRed ? "rgba(248, 113, 113, 0.72)" : "rgba(96, 165, 250, 0.72)"
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.roundRect(n.x - half, n.y - half, n.size, n.size, 2)
        ctx.fill()
        ctx.stroke()
      }
      ctx.restore()
    }

    let lastDraw = 0
    const tick = (time: number) => {
      if (!inView || document.hidden || reduced) {
        rafId = 0
        return
      }
      // 30 fps; movement is doubled above to keep the same speed.
      if (time - lastDraw >= 32) {
        lastDraw = time
        drawFrame(true)
      }
      rafId = requestAnimationFrame(tick)
    }

    const start = () => {
      if (reduced) {
        drawFrame(false)
        return
      }
      if (!rafId && inView && !document.hidden) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    resize()
    drawFrame(false)

    const ro = new ResizeObserver(() => {
      resize()
      if (reduced || !inView) drawFrame(false)
    })
    if (canvas.parentElement) ro.observe(canvas.parentElement)

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        inView = entry.isIntersecting
        if (inView) start()
        else stop()
      },
      { threshold: 0.01 },
    )
    io.observe(canvas)

    const onVisibility = () => {
      if (document.hidden) stop()
      else if (inView) start()
    }
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [reduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 size-full opacity-75"
    />
  )
}
