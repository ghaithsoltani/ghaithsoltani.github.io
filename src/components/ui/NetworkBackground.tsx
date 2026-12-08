import { useEffect, useRef } from 'react'

/**
 * Lightweight canvas "infrastructure network": slowly drifting nodes linked when close.
 * - Pauses when off-screen or the tab is hidden.
 * - Renders a single static frame for prefers-reduced-motion.
 */
export default function NetworkBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let raf = 0
    let running = true
    type Node = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean }
    let nodes: Node[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(70, Math.max(26, (width * height) / 22000)))
      nodes = Array.from({ length: count }, () => {
        const hub = Math.random() < 0.12
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: hub ? 2.2 : 1.2,
          hub,
        }
      })
    }

    const linkDist = () => Math.min(170, Math.max(110, width / 9))

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const maxD = linkDist()
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < maxD) {
            const alpha = (1 - d / maxD) * (a.hub || b.hub ? 0.32 : 0.16)
            ctx.strokeStyle = `rgba(91,157,255,${alpha})`
            ctx.lineWidth = 0.7
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = n.hub ? 'rgba(120,175,255,0.9)' : 'rgba(148,180,230,0.55)'
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const step = () => {
      if (!running) return
      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < -20) n.x = width + 20
        if (n.x > width + 20) n.x = -20
        if (n.y < -20) n.y = height + 20
        if (n.y > height + 20) n.y = -20
      }
      draw()
      raf = requestAnimationFrame(step)
    }

    resize()
    if (reduce) draw()
    else raf = requestAnimationFrame(step)

    const io = new IntersectionObserver(([entry]) => {
      if (reduce) return
      const shouldRun = entry.isIntersecting && !document.hidden
      if (shouldRun && !running) {
        running = true
        raf = requestAnimationFrame(step)
      } else if (!shouldRun) {
        running = false
        cancelAnimationFrame(raf)
      }
    })
    io.observe(canvas)

    const onVisibility = () => {
      if (reduce) return
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!running) {
        running = true
        raf = requestAnimationFrame(step)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    let resizeTimer = 0
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        resize()
        if (reduce) draw()
      }, 150)
    }
    window.addEventListener('resize', onResize)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />
}
