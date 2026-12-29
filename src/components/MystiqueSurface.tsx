import { useState } from 'react'

const radius = 30
const width = 360
const height = 240
const spacingX = radius * 1.5
const spacingY = radius * Math.sqrt(3)

const scales = Array.from({ length: 10 }, (_, col) =>
  Array.from({ length: 7 }, (_, row) => {
    const x = col * spacingX - radius
    const y = (row + (col % 2) * 0.5) * spacingY - radius

    return {
      x,
      y,
      delay: Math.min(
        Math.hypot(x, y),
        Math.hypot(width - x, y),
        Math.hypot(x, height - y),
        Math.hypot(width - x, height - y),
      ) * 8,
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

  return (
    <div className="flex flex-col items-center gap-6 p-8">
      <button
        onClick={() => setLight(value => !value)}
        className="rounded-full border px-6 py-3"
      >
        Transformar
      </button>

      <div
        style={{
          position: 'relative',
          width,
          height,
          overflow: 'hidden',
          background: '#796394',
        }}
      >
        {scales.map(({ x, y, delay }, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: x - radius,
              top: y - radius,
              width: radius * 2,
              height: radius * 2,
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
                transition: 'transform 850ms ease-in-out',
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
                    clipPath:
                      'polygon(100% 50%, 75% 93.3%, 25% 93.3%, 0% 50%, 25% 6.7%, 75% 6.7%)',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      width,
                      height,
                      left: radius - x,
                      top: radius - y,
                    }}
                  >
                    <Surface light={face} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}