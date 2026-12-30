import { useEffect, useRef } from 'react'
import patagonia from '../assets/patagonia.webp'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useInView,
  useAnimationControls,
} from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const isInView = useInView(heroRef)
  const glowControls = useAnimationControls()
  const arrowControls = useAnimationControls()

  const { i18n } = useTranslation()
  const isSpanish = i18n.language.startsWith('es')

  useEffect(() => {
    let running = false

    function syncAnimations() {
      const shouldRun =
        isInView && !document.hidden && !reduceMotion

      if (shouldRun === running) return

      running = shouldRun

      if (!shouldRun) {
        glowControls.stop()
        arrowControls.stop()
        return
      }

      void glowControls.start({
        x: [0, 100, 0],
        y: [0, -50, 0],
        opacity: [0.2, 0.5, 0.2],
        transition: {
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      })

      void arrowControls.start({
        y: [0, 10, 0],
        transition: {
          duration: 2,
          repeat: Infinity,
        },
      })
    }

    if (reduceMotion) {
      glowControls.set({
        x: 0,
        y: 0,
        opacity: 1,
      })

      arrowControls.set({ y: 0 })
    }

    syncAnimations()

    document.addEventListener(
      'visibilitychange',
      syncAnimations,
    )

    return () => {
      document.removeEventListener(
        'visibilitychange',
        syncAnimations,
      )

      glowControls.stop()
      arrowControls.stop()
    }
  }, [
    isInView,
    reduceMotion,
    glowControls,
    arrowControls,
  ])

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1.3]
  )

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 180]
  )

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.8],
    [1, 0]
  )

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative min-h-svh overflow-hidden
        flex items-center justify-center"
    >
      <motion.div
        style={{
          scale: reduceMotion ? 1 : scale,
        }}
        className="absolute inset-0"
      >
        <img
          src={patagonia}
          alt={isSpanish
            ? 'Paisaje de la Patagonia'
            : 'Patagonian landscape'}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0
          bg-linear-to-t from-[#101322]
          via-[#101322]/50 to-[#101322]/20"
        />
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : {
          x: 0,
          y: 0,
          opacity: 0.2,
        }}
        animate={glowControls}
        className="pointer-events-none absolute
          left-0 top-1/4 h-96 w-96 rounded-full
          bg-pink-500/30 blur-[150px]"
      />

      <motion.div
        style={{
          y: reduceMotion ? 0 : y,
          opacity: reduceMotion ? 1 : opacity,
        }}
        className="relative z-10 mx-auto
          max-w-7xl px-6 py-24 text-center"
      >
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
          className="mb-8 text-xs uppercase
            tracking-[0.5em] text-pink-300"
        >
          Patagonia · Argentina
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={reduceMotion ? false : { y: '110%' }}
            animate={{ y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-5xl font-light
              tracking-tight sm:text-7xl lg:text-9xl"
          >
            Carina Antiñir
          </motion.h1>
        </div>

        <motion.h2
          initial={reduceMotion ? false : {
            opacity: 0,
            filter: 'blur(15px)',
          }}
          animate={{
            opacity: 1,
            filter: 'blur(0px)',
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.2,
            delay: reduceMotion ? 0 : 0.5,
          }}
          className="mt-5 text-2xl font-light
            tracking-widest text-pink-300 md:text-4xl
            drop-shadow-[0_0_20px_#ff5c9a80]"
        >
          {isSpanish
            ? 'Desarrollo de Software & Soluciones Tecnológicas'
            : 'Software Development & Technology Solutions'}
        </motion.h2>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.9,
          }}
          className="mt-8 text-xl text-white/90 md:text-3xl"
        >
          {isSpanish
            ? 'Más allá de la interfaz.'
            : 'Beyond the interface.'}
        </motion.p>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduceMotion ? 0 : 1.2 }}
          className="mt-6 text-xs uppercase
            tracking-[0.3em] text-gray-300 md:text-sm"
        >
          Full Stack Developer | Backend Focus
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 1.4 }}
          className="mt-12 flex flex-wrap
            justify-center gap-5"
        >
          <a
            href="#proyectos"
            className="inline-flex items-center gap-3
              rounded-full bg-pink-400 px-8 py-4
              text-[#101322] transition-colors
              shadow-[0_0_35px_#ff5c9a50]
              hover:bg-pink-300"
          >
            {isSpanish
              ? 'Explorar proyectos'
              : 'Explore projects'}
            <ArrowUpRight size={20} />
          </a>

          <a
            href="#contacto"
            className="rounded-full border border-white/30
              bg-white/5 px-8 py-4 backdrop-blur-xl
              transition-colors hover:border-pink-400"
          >
            {isSpanish
              ? 'Trabajemos juntos'
              : "Let's work together"}
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#servicios"
        aria-label={isSpanish
          ? 'Explorar servicios'
          : 'Explore services'}
        animate={arrowControls}
        className="absolute bottom-8 left-1/2 z-20
          -translate-x-1/2 rounded-full
          border border-pink-300/30 p-4 text-pink-300"
      >
        <ArrowDown size={24} />
      </motion.a>
    </section>
  )
}