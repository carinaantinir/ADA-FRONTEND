import { motion, useReducedMotion } from 'motion/react'
import { Code2, HeartPulse, MapPin } from 'lucide-react'
import foto from '../assets/foto.jpg'

export default function About() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="sobre-mi"
      className="relative flex min-h-screen items-center
        overflow-hidden px-6 py-24 md:px-16"
    >
      <div className="pointer-events-none absolute right-0 top-1/4
        h-96 w-96 rounded-full bg-pink-500/10 blur-[150px]"
      />

      <div className="relative mx-auto grid max-w-7xl
        items-center gap-16 lg:grid-cols-2">

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.9 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-3 rounded-[2rem]
            bg-linear-to-br from-pink-500/40 to-violet-600/20
            blur-2xl"
          />

          <div className="group relative overflow-hidden
            rounded-[2rem] border border-pink-400/30">

            <img
              src={foto}
              alt="Carina Antiñir"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover
                transition-transform duration-700
                motion-safe:group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-t
              from-[#101322]/90 via-transparent to-transparent"
            />

            <div className="absolute bottom-8 left-8">
              <h3 className="text-3xl font-light">
                Carina Antiñir
              </h3>

              <p className="mt-2 text-pink-300">
                Full Stack Developer
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.9 }}
        >
          <span className="text-sm tracking-[0.4em] text-pink-400">
            04 / IDENTIDAD
          </span>

          <h2 className="mt-6 text-5xl font-light md:text-7xl">
            Tecnología con
            <span className="block text-pink-400">
              propósito.
            </span>
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-gray-300">
            Soy desarrolladora Full Stack y Licenciada en
            Hemoterapia. Combino mi experiencia profesional
            en salud con el desarrollo de soluciones digitales.
          </p>

          <p className="mt-5 text-lg leading-relaxed text-gray-400">
            Mi objetivo es transformar ideas y necesidades
            reales en aplicaciones funcionales, seguras,
            intuitivas y escalables.
          </p>

          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-4">
              <Code2 className="text-pink-400" size={25} />
              <span>Full Stack Development · UX/UI</span>
            </div>

            <div className="flex items-center gap-4">
              <HeartPulse className="text-pink-400" size={25} />
              <span>Salud · Innovación · Tecnología</span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-pink-400" size={25} />
              <span>Bariloche · Patagonia Argentina</span>
            </div>

          </div>

          <blockquote className="mt-10 border-l-2
            border-pink-400 pl-6 text-xl italic
            leading-relaxed text-pink-300">
            “La tecnología también puede cuidar vidas
            cuando nace de la experiencia real.”
          </blockquote>

          <a
            href="#contacto"
            className="mt-10 inline-block rounded-full
              border border-pink-400 px-8 py-3
              text-pink-300 transition-all duration-300
              hover:bg-pink-400 hover:text-[#101322]
              hover:shadow-[0_0_30px_#ff5c9a50]"
          >
            Conectemos
          </a>

        </motion.div>
      </div>
    </section>
  )
}