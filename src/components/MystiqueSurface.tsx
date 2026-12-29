import { useState } from 'react'

const radius = 24
const width = 360
const height = 240
const spacingX = radius * 1.5
const spacingY = radius * Math.sqrt(3)

const scales = Array.from({ length: 13 }, (_, col) =>
  Array.from({ length: 9 }, (_, row) => {
    const x = col * spacingX - radius
    const y = (row + (col % 2) * 0.5) * spacingY - radius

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

    const points = Array.from({ length: 6 }, (_, k) => {
      const angle = k * Math.PI / 3

      const px = Math.round((x + Math.cos(angle) * radius) * 100) / 100
      const py = Math.round((y + Math.sin(angle) * radius) * 100) / 100

      const vx = px + Math.sin(px * 0.23 + py * 0.17) * 3
      const vy = py + Math.cos(px * 0.19 - py * 0.21) * 3

      return `${vx - x + radius + 4}px ${vy - y + radius + 4}px`
    })

    return {
      x,
      y,
      delay,
      polygon: `polygon(${points.join(',')})`,
    }
  }),
).flat()

function Surface({ light }: { light: boolean }) {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center"
      style={{
        background: light
          ? 'linear-gradient(135deg, #fff5fa, #d2b9e8)'
          : 'linear-gradient(135deg, #101322, #49365f)',
        color: light ? '#241b38' : '#ffffff',
      }}
    >
      <span className="text-xs tracking-[0.3em]">
        FULL STACK DEVELOPER
      </span>

      <h2 className="mt-4 text-3xl">
        Beyond the interface.
      </h2>

      <span className="mt-5 rounded-full border px-5 py-2">
        Explorar
      </span>
    </div>
  )
}

export default function MystiqueSurface() {
  const [light, setLight] = useState(false)
  const [running, setRunning] = useState(false)
  const [cycle, setCycle] = useState(0)

  function transform() {
    if (running) return

    setRunning(true)
    setCycle(value => value + 1)
    setLight(value => !value)

    window.setTimeout(() => {
      setRunning(false)
    }, 3200)
  }

  return (
    <div className="flex flex-col items-center gap-6 p-8">
      <style>{`
        @keyframes mystique-shine {
          0%, 100% {
            opacity: 0;
            background-position: 0% 50%;
          }

          25% {
            opacity: .85;
          }

          50% {
            opacity: 1;
            background-position: 100% 50%;
          }

          75% {
            opacity: .85;
          }
        }
      `}</style>

      <button
        onClick={transform}
        disabled={running}
        className="rounded-full border px-6 py-3 disabled:opacity-50"
      >
        Transformar
      </button>

      <div
        style={{
          position: 'relative',
          width,
          height,
          overflow: 'hidden',
          background: light ? '#d2b9e8' : '#241b38',
        }}
      >
        {scales.map(({ x, y, delay, polygon }, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: x - radius - 4,
              top: y - radius - 4,
              width: radius * 2 + 8,
              height: radius * 2 + 8,
              perspective: '400px',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transformStyle: 'preserve-3d',
                transform: light
                  ? 'rotateX(180deg)'
                  : 'rotateX(0deg)',
                transition: 'transform 900ms ease-in-out',
                transitionDelay: `${delay}ms`,
              }}
            >
              {[false, true].map(face => (
                <div
                  key={String(face)}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    overflow: 'hidden',
                    backfaceVisibility: 'hidden',
                    transform: face
                      ? 'rotateX(180deg)'
                      : 'rotateX(0deg)',
                    clipPath: polygon,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      width,
                      height,
                      left: radius + 4 - x,
                      top: radius + 4 - y,
                    }}
                  >
                    <Surface light={face} />
                  </div>

                  {running && (
                    <div
                      key={cycle}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        pointerEvents: 'none',
                        opacity: 0,
                        background: face
                          ? `linear-gradient(
                              135deg,
                              #655080,
                              #a28cc5,
                              #fff1ff,
                              #d2b9e8,
                              #8979bb,
                              #bd8ebf
                            )`
                          : `linear-gradient(
                              135deg,
                              #101322,
                              #241b38,
                              #49365f,
                              #f472b6,
                              #241b38,
                              #101322
                            )`,
                        backgroundSize: '300% 300%',
                        boxShadow: face
                          ? 'inset 0 0 12px #fff1ff'
                          : 'inset 0 0 12px #796394',
                        animation:
                          `mystique-shine 900ms ease-in-out ${delay}ms both`,
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}