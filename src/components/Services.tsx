import { motion, useReducedMotion } from 'motion/react'
import type { MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Code2,
  Layers,
  Workflow,
  BrainCircuit,
  ShieldCheck,
  HeartPulse,
  ArrowUpRight,
} from 'lucide-react'

const services = [
  {
    number: '01',
    title: 'Desarrollo de Software a Medida',
    titleEn: 'Custom Software Development',
    description: 'Aplicaciones Full Stack, sistemas de gestión, APIs, arquitectura Backend y bases de datos adaptadas a tu negocio.',
    descriptionEn: 'Full Stack applications, management systems, APIs, Backend architecture and databases tailored to your business.',
    icon: Code2,
  },
  {
    number: '02',
    title: 'UX/UI Design',
    titleEn: 'UX/UI Design',
    description: 'Experiencias digitales intuitivas y funcionales.',
    descriptionEn: 'Intuitive and functional digital experiences.',
    icon: Layers,
  },
  {
    number: '03',
    title: 'Automatización',
    titleEn: 'Automation',
    description: 'Optimización de procesos y tareas repetitivas.',
    descriptionEn: 'Optimization of processes and repetitive tasks.',
    icon: Workflow,
  },
  {
    number: '04',
    title: 'Inteligencia Artificial',
    titleEn: 'Artificial Intelligence',
    description: 'Integración de herramientas de IA en soluciones digitales.',
    descriptionEn: 'Integration of AI tools into digital solutions.',
    icon: BrainCircuit,
  },
  {
    number: '05',
    title: 'Seguridad Digital',
    titleEn: 'Digital Security',
    description: 'Desarrollo con buenas prácticas de seguridad.',
    descriptionEn: 'Software development following security best practices.',
    icon: ShieldCheck,
  },
  {
    number: '06',
    title: 'Digital Health',
    titleEn: 'Digital Health',
    description: 'Tecnología aplicada a la gestión sanitaria.',
    descriptionEn: 'Technology applied to healthcare management.',
    icon: HeartPulse,
  },
]

export default function Services() {
  const reduceMotion = useReducedMotion()
  const { i18n } = useTranslation()
  const isSpanish = i18n.language.startsWith('es')

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()

    card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`)
  }

  return (
    <section
      id="servicios"
      className="relative min-h-screen overflow-hidden px-6 py-24 md:px-16"
    >
      <div className="pointer-events-none absolute -left-40 top-20
        h-96 w-96 rounded-full bg-pink-600/15 blur-[120px]"
      />

      <div className="pointer-events-none absolute -right-40 bottom-0
        h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]"
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0 : 0.8 }}
        className="relative mb-16"
      >
        <span className="text-sm tracking-[0.4em] text-pink-400">
          {isSpanish ? 'SOLUCIONES' : 'SOLUTIONS'}
        </span>

      <h2 className="mt-5 text-5xl font-light md:text-7xl">
  {isSpanish
    ? 'Creamos mundos digitales.'
    : 'We create digital worlds.'}
  <span className="block text-pink-400">
    {isSpanish
      ? 'Desarrollamos soluciones reales.'
      : 'We build real solutions.'}
  </span>
</h2>

        <p className="mt-6 max-w-xl text-lg text-gray-400">
          {isSpanish
            ? 'Desarrollo de software, diseño y tecnología para potenciar tus proyectos.'
            : 'Software development, design and technology to empower your projects.'}
        </p>
      </motion.div>

      <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = service.icon
          const title = isSpanish
            ? service.title
            : service.titleEn

          return (
            <motion.article
              key={service.number}
              initial={reduceMotion ? false : {
                opacity: 0,
                y: 70,
                scale: 0.95,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : index * 0.12,
              }}
              whileHover={reduceMotion ? undefined : { y: -8 }}
              onMouseMove={handleMouseMove}
              className="service-card group relative min-h-64
                overflow-hidden rounded-3xl border border-white/10
                bg-white/5 p-8 backdrop-blur-xl"
            >
              <div className="service-glow" />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <Icon
                    size={38}
                    strokeWidth={1.3}
                    className="text-pink-400"
                  />
                </div>

                <h3 className="mt-8 text-2xl font-light">
                  {title}
                </h3>

                <p className="mt-4 leading-relaxed text-gray-400">
                  {isSpanish
                    ? service.description
                    : service.descriptionEn}
                </p>

                <a
                  href="#contacto"
                  aria-label={isSpanish
                    ? `Consultar sobre ${title}`
                    : `Inquire about ${title}`}
                  className="mt-6 inline-flex items-center gap-2
                    text-sm text-pink-300 transition-colors
                    hover:text-white"
                >
                  {isSpanish ? 'Consultar' : 'Inquire'}
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}