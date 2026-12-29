import { useState, lazy, Suspense } from 'react'
import { flushSync } from 'react-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import AnimatedSection from './components/AnimatedSection'
import Contact from './components/Contact'
import { usePreferences } from './hooks/usePreferences'
import TechStack from './components/TechStack'

const Mystique = lazy(() => import('./components/Mystique'))

function App() {
  const preferences = usePreferences()
  const isSpanish = preferences.language === 'es'

  const [pendingTheme, setPendingTheme] = useState<
    'light' | 'dark' | null
  >(null)

  function transformTheme(theme: 'light' | 'dark') {
    if (pendingTheme || theme === preferences.theme) return
    setPendingTheme(theme)
  }

  function revealTheme() {
    if (!pendingTheme) return

    flushSync(() => {
      document.documentElement.dataset.theme = pendingTheme
      preferences.setTheme(pendingTheme)
    })
  }

  return (
    <>
      <Navbar
        {...preferences}
        setTheme={transformTheme}
      />

      {pendingTheme && (
        <Suspense fallback={null}>
          <Mystique
            onReveal={revealTheme}
            onComplete={() => setPendingTheme(null)}
          />
        </Suspense>
      )}

      <main className="overflow-x-clip">
        <Hero />

        <Services />

        <TechStack />

        <Projects />

        <AnimatedSection id="sobre-mi">
          <div className="text-center">
            <span className="text-pink-400 tracking-[0.4em]">
              {isSpanish ? 'IDENTIDAD' : 'IDENTITY'}
            </span>

            <h2 className="mt-4 text-5xl md:text-7xl font-light">
              {isSpanish ? 'Sobre mí' : 'About me'}
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-xl
              leading-relaxed text-gray-300">
              {isSpanish
                ? 'Soy Carina Antiñir, desarrolladora Full Stack y Licenciada en Hemoterapia.'
                : "I'm Carina Antiñir, a Full Stack Developer with a bachelor's degree in Hemotherapy."}
            </p>

            <blockquote className="mx-auto mt-10 max-w-2xl
              text-2xl italic text-pink-300">
              {isSpanish
                ? '“La tecnología también puede cuidar vidas cuando nace de la experiencia real.”'
                : '“Technology can also protect lives when it is born from real-world experience.”'}
            </blockquote>
          </div>
        </AnimatedSection>

        <Contact />

        <footer className="border-t border-white/10
          px-6 py-10 text-center">

          <p className="text-pink-300">
            {isSpanish
              ? 'Carina Antiñir | Soluciones Tecnológicas'
              : 'Carina Antiñir | Technology Solutions'}
          </p>

          <p className="mt-3 text-sm text-gray-400">
            {isSpanish
              ? 'Bariloche · Patagonia Argentina'
              : 'Bariloche · Argentine Patagonia'}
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