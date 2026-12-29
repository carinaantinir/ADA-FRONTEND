import { useRef } from 'react'
import { flushSync } from 'react-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import AnimatedSection from './components/AnimatedSection'
import Contact from './components/Contact'
import MystiqueSurface from './components/MystiqueSurface'
import { usePreferences } from './hooks/usePreferences'

function App() {
  const preferences = usePreferences()
  const transitioning = useRef(false)

  async function transformTheme(theme: 'light' | 'dark') {
    if (transitioning.current || theme === preferences.theme) return

    function updateTheme() {
      flushSync(() => {
        document.documentElement.dataset.theme = theme
        preferences.setTheme(theme)
      })
    }

    if (
      !document.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      updateTheme()
      return
    }

    transitioning.current = true

    try {
      const transition = document.startViewTransition(updateTheme)
      await transition.finished
    } finally {
      transitioning.current = false
    }
  }

  return (
    <>
      <Navbar
        {...preferences}
        setTheme={transformTheme}
      />

      <main className="overflow-x-clip">
        <Hero />

        <MystiqueSurface />

        <Services />

        <Projects />

        <AnimatedSection id="sobre-mi">
          <div className="text-center">
            <span className="text-pink-400 tracking-[0.4em]">
              IDENTIDAD
            </span>

            <h2 className="mt-4 text-5xl md:text-7xl font-light">
              Sobre mí
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-xl
              leading-relaxed text-gray-300">
              Soy Carina Antiñir, desarrolladora Full Stack
              y Licenciada en Hemoterapia.
            </p>

            <blockquote className="mx-auto mt-10 max-w-2xl
              text-2xl italic text-pink-300">
              “La tecnología también puede cuidar vidas
              cuando nace de la experiencia real.”
            </blockquote>
          </div>
        </AnimatedSection>

        <Contact />

        <footer className="border-t border-white/10
          px-6 py-10 text-center">

          <p className="text-pink-300">
            Carina Antiñir | Soluciones Tecnológicas
          </p>

          <p className="mt-3 text-sm text-gray-400">
            Bariloche · Patagonia Argentina
          </p>

          <p className="mt-4 text-xs text-gray-500">
            © {new Date().getFullYear()} Carina Antiñir
          </p>
        </footer>
      </main>
    </>
  )
}

export default App