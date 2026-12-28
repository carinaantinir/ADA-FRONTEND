import Hero from './components/Hero'
import AnimatedSection from './components/AnimatedSection'
import Services from './components/Services'
import Projects from './components/Projects'

function App() {
  return (
    <main className="bg-[#101322] text-white overflow-x-clip">

      <Hero />

      <Services />

      <Projects />

      <AnimatedSection id="sobre-mi">
        <div className="text-center">
          <span className="text-pink-400 tracking-[0.4em]">
            04 / IDENTIDAD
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

      <AnimatedSection id="contacto">
        <div className="text-center">
          <span className="text-pink-400 tracking-[0.4em]">
            05 / CONTACTO
          </span>

          <h2 className="mt-4 text-5xl md:text-7xl font-light">
            Construyamos tu próxima idea
          </h2>

          <p className="mt-6 text-xl text-gray-400">
            Desde Patagonia, hacia el mundo.
          </p>
        </div>
      </AnimatedSection>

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
  )
}

export default App