import { useEffect, useRef } from 'react'

interface MystiqueProps {
  onReveal: () => void
  onComplete: () => void
}

interface Scale {
  x: number
  y: number
  path: Path2D
  delay: number
}

export default function Mystique({
  onReveal,
  onComplete,
}: MystiqueProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const callbacks = useRef({ onReveal, onComplete })

  useEffect(() => {
    callbacks.current = { onReveal, onComplete }
  }, [onReveal, onComplete])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')

    if (
      !canvas ||
      !ctx ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      callbacks.current.onReveal()
      callbacks.current.onComplete()
      return
    }

    const width = window.innerWidth
    const height = window.innerHeight
    const radius = 22
    const duration = 3200
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    canvas.width = width * dpr
    canvas.height = height * dpr

    ctx.scale(dpr, dpr)

    const initialLight =
      document.documentElement.dataset.theme === 'light'

    const scales: Scale[] = []
    const spacingX = radius * 1.5
    const spacingY = radius * Math.sqrt(3)

    const maxDistance = Math.hypot(width / 2, height / 2)

    for (let col = -1; col <= width / spacingX + 1; col++) {
      for (let row = -1; row <= height / spacingY + 1; row++) {
        const x = col * spacingX
        const y = (row + (col % 2) * 0.5) * spacingY

        const path = new Path2D()

        for (let k = 0; k < 6; k++) {
          const angle = k * Math.PI / 3

          const px = Math.round(
            (x + Math.cos(angle) * radius) * 100,
          ) / 100

          const py = Math.round(
            (y + Math.sin(angle) * radius) * 100,
          ) / 100

          const vx =
            px + Math.sin(px * 0.23 + py * 0.17) * 4 - x

          const vy =
            py + Math.cos(px * 0.19 - py * 0.21) * 4 - y

          if (k === 0) path.moveTo(vx, vy)
          else path.lineTo(vx, vy)
        }

        path.closePath()

        const distance = Math.min(
          Math.hypot(x, y),
          Math.hypot(width - x, y),
          Math.hypot(x, height - y),
          Math.hypot(width - x, height - y),
        )

        const irregular =
          Math.sin(x * 0.071 + y * 0.034) * 22 +
          Math.cos(x * 0.032) * 14

        const delay = Math.max(
          0,
          Math.min(
            0.68,
            ((distance + irregular) / maxDistance) * 0.68,
          ),
        )

        scales.push({ x, y, path, delay })
      }
    }

    const context = ctx

    let frame = 0
    let revealed = false
    let cancelled = false

    const startTime = performance.now()

    function draw(now: number) {
      if (cancelled) return

      const progress = Math.min(
        1,
        (now - startTime) / duration,
      )

      context.clearRect(0, 0, width, height)

      for (const scale of scales) {
        const f = Math.max(
          0,
          Math.min(1, (progress - scale.delay) / 0.32),
        )

        if (f <= 0 || f >= 1) continue

        const angle = f * Math.PI
        const intensity = Math.sin(angle)

        const light = f < 0.5
          ? initialLight
          : !initialLight

        context.save()

        context.translate(scale.x, scale.y)

        context.scale(
          1,
          Math.max(0.025, Math.abs(Math.cos(angle))),
        )

        context.clip(scale.path)

        const gradient = context.createLinearGradient(
          -radius,
          -radius,
          radius,
          radius,
        )

        const colors = light
          ? [
              '#655080',
              '#a28cc5',
              '#d2b9e8',
              '#8979bb',
              '#bd8ebf',
            ]
          : [
              '#101322',
              '#241b38',
              '#49365f',
              '#241b38',
              '#49365f',
            ]

        colors.forEach((color, i) =>
          gradient.addColorStop(i / 4, color),
        )

        context.globalAlpha = intensity * 0.95
        context.fillStyle = gradient
        context.fill(scale.path)

        const shade = context.createLinearGradient(
          0,
          -radius,
          0,
          radius,
        )

        shade.addColorStop(0, 'rgba(255,245,255,.12)')
        shade.addColorStop(0.55, 'rgba(112,78,150,0)')
        shade.addColorStop(1, 'rgba(83,53,119,.22)')

        context.fillStyle = shade
        context.fill(scale.path)

        for (let k = 0; k < 42; k++) {
          context.fillStyle = k % 2
            ? 'rgba(255,233,255,.13)'
            : 'rgba(101,80,128,.18)'

          context.fillRect(
            Math.sin(k * 43.7) * radius,
            Math.cos(k * 71.3) * radius,
            0.8,
            0.8,
          )
        }

        const sweep = -65 + 130 * f

        const shine = context.createLinearGradient(
          sweep - 20,
          -20,
          sweep + 20,
          20,
        )

        shine.addColorStop(0, 'rgba(244,114,182,0)')

        shine.addColorStop(
          0.35,
          light
            ? 'rgba(255,210,240,.22)'
            : 'rgba(244,114,182,.45)',
        )

        shine.addColorStop(
          0.5,
          light
            ? 'rgba(255,255,255,.65)'
            : 'rgba(255,225,250,.8)',
        )

        shine.addColorStop(
          0.65,
          light
            ? 'rgba(216,180,254,.2)'
            : 'rgba(168,85,247,.45)',
        )

        shine.addColorStop(1, 'rgba(168,85,247,0)')

        context.fillStyle = shine
        context.fill(scale.path)

        const edge = context.createLinearGradient(
          -radius,
          -radius,
          radius,
          radius,
        )

        const edges = light
          ? [
              '#fff1ff',
              '#d9d5ff',
              '#8979bb',
              '#f4c6eb',
              '#a28cc5',
            ]
          : [
              '#796394',
              '#49365f',
              '#241b38',
              '#796394',
              '#49365f',
            ]

        edges.forEach((color, i) =>
          edge.addColorStop(i / 4, color),
        )

        context.strokeStyle = edge
        context.lineWidth = 2.6
        context.stroke(scale.path)

        context.restore()

        context.save()

        context.translate(scale.x, scale.y)

        context.scale(
          1,
          Math.max(0.025, Math.abs(Math.cos(angle))),
        )

        context.shadowColor = light
          ? '#e8c4f5'
          : '#f472b6'

        context.shadowBlur = 6 * intensity
        context.globalAlpha = 0.7 * intensity
        context.lineWidth = 1.1

        context.strokeStyle = light
          ? '#fff1ff'
          : '#e7a4e0'

        context.stroke(scale.path)
        context.restore()
      }

      if (progress >= 0.5 && !revealed) {
        revealed = true
        callbacks.current.onReveal()
      }

      if (progress < 1) {
        frame = requestAnimationFrame(draw)
      } else {
        context.clearRect(0, 0, width, height)
        callbacks.current.onComplete()
      }
    }

    frame = requestAnimationFrame(draw)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] h-screen w-screen pointer-events-none"
    />
  )
}