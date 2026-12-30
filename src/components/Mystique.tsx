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
  sx: number
  sy: number
  sw: number
  sh: number
}

const RADIUS = 22
const DURATION = 3200
const FLIP_DURATION = 900

const LIGHT_TEXTURE = [
  '#655080',
  '#a28cc5',
  '#d2b9e8',
  '#8979bb',
  '#bd8ebf',
]

const DARK_TEXTURE = [
  '#101322',
  '#241b38',
  '#49365f',
  '#241b38',
  '#49365f',
]

const LIGHT_EDGES = [
  '#fff1ff',
  '#d9d5ff',
  '#8979bb',
  '#f4c6eb',
  '#a28cc5',
]

const DARK_EDGES = [
  '#796394',
  '#49365f',
  '#241b38',
  '#796394',
  '#49365f',
]

function release(surface: HTMLCanvasElement | null) {
  if (!surface) return

  surface.width = 0
  surface.height = 0
}

function createScales(width: number, height: number) {
  const scales: Scale[] = []
  const spacingX = RADIUS * 1.5
  const spacingY = RADIUS * Math.sqrt(3)
  const maxDistance = Math.hypot(width / 2, height / 2)

  for (let col = -1; col <= width / spacingX + 1; col++) {
    for (let row = -1; row <= height / spacingY + 1; row++) {
      const x = col * spacingX
      const y = (row + (col % 2) * 0.5) * spacingY

      const sx = Math.max(0, Math.floor(x - RADIUS - 5))
      const sy = Math.max(0, Math.floor(y - RADIUS - 5))
      const sw = Math.min(width, Math.ceil(x + RADIUS + 5)) - sx
      const sh = Math.min(height, Math.ceil(y + RADIUS + 5)) - sy

      if (sw <= 0 || sh <= 0) continue

      const path = new Path2D()

      for (let k = 0; k < 6; k++) {
        const angle = k * Math.PI / 3

        const px = Math.round(
          (x + Math.cos(angle) * RADIUS) * 100,
        ) / 100

        const py = Math.round(
          (y + Math.sin(angle) * RADIUS) * 100,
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
        Math.min(2300, distance / maxDistance * 2300),
      )

      scales.push({ x, y, path, delay, sx, sy, sw, sh })
    }
  }

  return scales.sort((a, b) => a.delay - b.delay)
}

function drawSurface(
  context: CanvasRenderingContext2D,
  surface: HTMLCanvasElement,
  scale: Scale,
) {
  const { x, y, sx, sy, sw, sh } = scale

  context.drawImage(
    surface,
    sx, sy, sw, sh,
    sx - x, sy - y, sw, sh,
  )
}

function drawScale(
  context: CanvasRenderingContext2D,
  scale: Scale,
  oldSurface: HTMLCanvasElement,
  newSurface: HTMLCanvasElement,
  progress: number,
  initialLight: boolean,
) {
  const { x, y, path } = scale
  const angle = progress * Math.PI
  const intensity = Math.sin(angle)
  const firstHalf = progress < 0.5
  const light = firstHalf ? initialLight : !initialLight

  context.save()
  context.translate(x, y)

  context.fillStyle = initialLight
    ? '#796394'
    : '#241b38'

  context.fill(path)
  context.restore()

  context.save()
  context.translate(x, y)

  context.scale(
    1,
    Math.max(0.015, Math.abs(Math.cos(angle))),
  )

  context.clip(path)

  drawSurface(
    context,
    firstHalf ? oldSurface : newSurface,
    scale,
  )

  const texture = context.createLinearGradient(
    -RADIUS, -RADIUS, RADIUS, RADIUS,
  )

  const colors = light ? LIGHT_TEXTURE : DARK_TEXTURE

  colors.forEach((color, i) =>
    texture.addColorStop(i / 4, color),
  )

  context.globalAlpha = intensity * 0.65
  context.fillStyle = texture
  context.fill(path)

  const sweep = -65 + 130 * progress

  const shine = context.createLinearGradient(
    sweep - 20, -20, sweep + 20, 20,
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
    -RADIUS, -RADIUS, RADIUS, RADIUS,
  )

  const edges = light ? LIGHT_EDGES : DARK_EDGES

  edges.forEach((color, i) =>
    edge.addColorStop(i / 4, color),
  )

  context.strokeStyle = edge
  context.lineWidth = 2.6
  context.stroke(path)

  context.shadowColor = light ? '#e8c4f5' : '#f472b6'
  context.shadowBlur = 6 * intensity
  context.lineWidth = 1.1
  context.strokeStyle = light ? '#fff1ff' : '#e7a4e0'

  context.stroke(path)
  context.restore()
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

    const context: CanvasRenderingContext2D = ctx
    const width = window.innerWidth
    const height = window.innerHeight

    const initialLight =
      document.documentElement.dataset.theme === 'light'

    canvas.width = width
    canvas.height = height

    let cancelled = false
    let finished = false
    let revealed = false
    let frame = 0
    let completed = 0

    let timer: ReturnType<typeof setTimeout> | undefined
    let resolveDelay: (() => void) | undefined

    let oldSurface: HTMLCanvasElement | null = null
    let newSurface: HTMLCanvasElement | null = null
    let base: HTMLCanvasElement | null = null

    let scales: Scale[] = []

    function cleanup() {
      cancelAnimationFrame(frame)

      if (timer !== undefined) {
        clearTimeout(timer)
        timer = undefined
      }

      resolveDelay?.()
      resolveDelay = undefined

      release(oldSurface)
      release(newSurface)
      release(base)

      oldSurface = null
      newSurface = null
      base = null

      scales = []
    }

    function reveal() {
      if (revealed || cancelled) return

      revealed = true
      callbacks.current.onReveal()
    }

    function complete() {
      if (cancelled || finished) return

      finished = true
      cleanup()
      callbacks.current.onComplete()
    }

    function interrupt() {
      if (cancelled || finished) return

      reveal()
      complete()
    }

    function handleVisibility() {
      if (document.hidden) interrupt()
    }

    function capture() {
      const offscreen = Array.from(
        document.querySelectorAll<HTMLElement>('main section[id]'),
      ).filter(section => {
        const rect = section.getBoundingClientRect()

        return rect.bottom < -240 || rect.top > height + 240
      }).map(section => section.id)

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

        onclone: clonedDocument => {
          offscreen.forEach(id => {
            clonedDocument.getElementById(id)?.style.setProperty(
              'visibility',
              'hidden',
              'important',
            )
          })
        },
      })
    }

    function waitForTheme() {
      return new Promise<void>(resolve => {
        resolveDelay = resolve

        timer = setTimeout(() => {
          timer = undefined
          resolveDelay = undefined
          resolve()
        }, 450)
      })
    }

    async function start() {
      try {
        if (
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
          interrupt()
          return
        }

        const previous = await capture()

        if (cancelled || finished) {
          release(previous)
          return
        }

        oldSurface = previous

        context.drawImage(previous, 0, 0)

        reveal()

        await waitForTheme()

        if (cancelled || finished) return

        const next = await capture()

        if (cancelled || finished) {
          release(next)
          return
        }

        newSurface = next

        base = document.createElement('canvas')
        base.width = width
        base.height = height

        const baseCtx = base.getContext('2d')

        if (!baseCtx) {
          interrupt()
          return
        }

        const background: CanvasRenderingContext2D = baseCtx

        background.drawImage(previous, 0, 0)

        scales = createScales(width, height)

        const startTime = performance.now()

        function draw(now: number) {
          if (
            cancelled ||
            finished ||
            !oldSurface ||
            !newSurface ||
            !base
          ) return

          try {
            const elapsed = now - startTime

            if (elapsed >= DURATION) {
              context.drawImage(newSurface, 0, 0)
              complete()
              return
            }

            while (
              completed < scales.length &&
              elapsed >= scales[completed].delay + FLIP_DURATION
            ) {
              const scale = scales[completed]

              background.save()
              background.translate(scale.x, scale.y)
              background.clip(scale.path)

              drawSurface(background, newSurface, scale)

              background.restore()
              completed++
            }

            context.drawImage(base, 0, 0)

            for (let i = completed; i < scales.length; i++) {
              const scale = scales[i]
              const progress =
                (elapsed - scale.delay) / FLIP_DURATION

              if (progress <= 0) break

              drawScale(
                context,
                scale,
                oldSurface,
                newSurface,
                Math.min(1, progress),
                initialLight,
              )
            }

            frame = requestAnimationFrame(draw)
          } catch (error) {
            console.error('Mystique render:', error)
            interrupt()
          }
        }

        frame = requestAnimationFrame(draw)
      } catch (error) {
        if (cancelled || finished) return

        console.error('Mystique capture:', error)
        interrupt()
      }
    }

    window.addEventListener('resize', interrupt)
    document.addEventListener('visibilitychange', handleVisibility)

    frame = requestAnimationFrame(() => {
      void start()
    })

    return () => {
      cancelled = true

      window.removeEventListener('resize', interrupt)
      document.removeEventListener('visibilitychange', handleVisibility)

      cleanup()
      release(canvas)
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