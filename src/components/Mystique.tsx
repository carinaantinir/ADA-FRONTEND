import { useEffect, useRef } from 'react'
import html2canvas from 'html2canvas-pro'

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

    if (!canvas || !ctx) {
      callbacks.current.onReveal()
      callbacks.current.onComplete()
      return
    }

    const width = window.innerWidth
    const height = window.innerHeight
    const radius = 22
    const duration = 3200
    const spacingX = radius * 1.5
    const spacingY = radius * Math.sqrt(3)

    const initialLight =
      document.documentElement.dataset.theme === 'light'

    canvas.width = width
    canvas.height = height

    let cancelled = false
    let revealed = false
    let frame = 0

    const scales: Scale[] = []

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

          const vx = px + Math.sin(px * 0.23 + py * 0.17) * 4 - x
          const vy = py + Math.cos(px * 0.19 - py * 0.21) * 4 - y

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

        const delay = Math.max(
          0,
          Math.min(
            2300,
            distance / Math.hypot(width / 2, height / 2) * 2300,
          ),
        )

        scales.push({ x, y, path, delay })
      }
    }

    function capture() {
      return html2canvas(document.body, {
        scale: 1,
        width,
        height,
        x: window.scrollX,
        y: window.scrollY,
        logging: false,
        useCORS: true,
        ignoreElements: element =>
          element.hasAttribute('data-mystique'),
      })
    }

    function reveal() {
      if (revealed || cancelled) return

      revealed = true
      callbacks.current.onReveal()
    }

    async function start() {
      if (!ctx) return

      if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        reveal()
        callbacks.current.onComplete()
        return
      }

      try {
        const oldSurface = await capture()

        if (cancelled) return

        ctx.drawImage(oldSurface, 0, 0)

        reveal()

        await new Promise(resolve => setTimeout(resolve, 450))

        if (cancelled) return

        const newSurface = await capture()

        if (cancelled) return

        const context = ctx
        const startTime = performance.now()

        function draw(now: number) {
          if (cancelled) return

          const elapsed = now - startTime

          context.drawImage(oldSurface, 0, 0)

          for (const scale of scales) {
            const f = Math.max(
              0,
              Math.min(1, (elapsed - scale.delay) / 900),
            )

            if (f <= 0) continue

            const { x, y, path } = scale

            context.save()
            context.translate(x, y)
            context.clip(path)

            if (f >= 1) {
              context.drawImage(newSurface, -x, -y)
              context.restore()
              continue
            }

            context.fillStyle = initialLight
              ? '#796394'
              : '#241b38'

            context.fill(path)
            context.restore()

            const angle = f * Math.PI
            const intensity = Math.sin(angle)
            const light = f < 0.5
              ? initialLight
              : !initialLight

            context.save()
            context.translate(x, y)

            context.scale(
              1,
              Math.max(0.015, Math.abs(Math.cos(angle))),
            )

            context.clip(path)

            context.drawImage(
              f < 0.5 ? oldSurface : newSurface,
              -x,
              -y,
            )

            const texture = context.createLinearGradient(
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
              texture.addColorStop(i / 4, color),
            )

            context.globalAlpha = intensity * 0.65
            context.fillStyle = texture
            context.fill(path)
            context.globalAlpha = 1

            const sweep = -65 + 130 * f

            const shine = context.createLinearGradient(
              sweep - 20,
              -20,
              sweep + 20,
              20,
            )

            shine.addColorStop(0, 'rgba(244,114,182,0)')
            shine.addColorStop(0.35, 'rgba(244,114,182,.35)')
            shine.addColorStop(0.5, 'rgba(255,245,255,.8)')
            shine.addColorStop(0.65, 'rgba(168,85,247,.35)')
            shine.addColorStop(1, 'rgba(168,85,247,0)')

            context.globalAlpha = intensity
            context.fillStyle = shine
            context.fill(path)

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
            context.stroke(path)

            context.shadowColor = light
              ? '#e8c4f5'
              : '#f472b6'

            context.shadowBlur = 6 * intensity
            context.lineWidth = 1.1
            context.strokeStyle = light
              ? '#fff1ff'
              : '#e7a4e0'

            context.stroke(path)
            context.restore()
          }

          if (elapsed < duration) {
            frame = requestAnimationFrame(draw)
          } else {
            context.drawImage(newSurface, 0, 0)
            callbacks.current.onComplete()
          }
        }

        frame = requestAnimationFrame(draw)
      } catch (error) {
        if (cancelled) return

        console.error('Mystique:', error)
        reveal()
        callbacks.current.onComplete()
      }
    }

    void start()

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      data-mystique="true"
      aria-hidden="true"
      className="fixed inset-0 z-[100] h-screen w-screen"
    />
  )
}