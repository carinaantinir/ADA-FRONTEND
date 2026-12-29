import { Code2, Server, Database, Wrench } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const stack = [
  {
    title: 'Frontend',
    titleEs: 'Frontend',
    icon: Code2,
    technologies: [
      'React', 'TypeScript', 'JavaScript', 'Tailwind CSS',
    ],
  },
  {
    title: 'Backend',
    titleEs: 'Backend',
    icon: Server,
    technologies: [
      'Node.js', 'Express', 'Python', 'REST API',
    ],
  },
  {
    title: 'Databases',
    titleEs: 'Bases de datos',
    icon: Database,
    technologies: [
      'MongoDB', 'MySQL', 'Mongoose',
    ],
  },
  {
    title: 'Development Tools',
    titleEs: 'Herramientas de desarrollo',
    icon: Wrench,
    technologies: [
      'Git', 'GitHub', 'Docker', 'Postman', 'PNPM',
    ],
  },
]

export default function TechStack() {
  const { i18n } = useTranslation()
  const isSpanish = i18n.language.startsWith('es')

  return (
    <section id="tech-stack" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <span className="tracking-[0.4em] text-pink-400">
            {isSpanish ? 'TECNOLOGÍAS' : 'TECHNOLOGIES'}
          </span>

          <h2 className="mt-4 text-5xl font-light md:text-7xl">
            {isSpanish ? 'Stack tecnológico' : 'Tech Stack'}
          </h2>

          <p className="mt-6 text-xl text-gray-400">
            {isSpanish
              ? 'Más allá de la interfaz.'
              : 'Beyond the interface.'}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {stack.map(({ title, titleEs, icon: Icon, technologies }) => (
            <article
              key={title}
              className="service-card rounded-3xl border
                border-white/10 bg-[#241B38] p-8"
            >
              <Icon size={32} className="mb-6 text-pink-400" />

              <h3 className="mb-6 text-2xl">
                {isSpanish ? titleEs : title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {technologies.map(technology => (
                  <span
                    key={technology}
                    className="rounded-full border
                      border-pink-400/20 px-4 py-2
                      text-sm text-pink-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}