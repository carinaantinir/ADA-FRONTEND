import { motion, useReducedMotion } from 'motion/react'
import { Code2, ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const reduceMotion = useReducedMotion()
  const { i18n } = useTranslation()
  const isSpanish = i18n.language.startsWith('es')

  const title = isSpanish ? project.title : project.titleEn

  function translateTechnology(technology: string) {
    if (isSpanish) return technology

    if (technology === 'Algoritmos') return 'Algorithms'
    if (technology === 'API REST') return 'REST API'

    return technology
  }

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -8 }}
      className="project-card group relative flex min-h-[500px]
        w-[85vw] shrink-0 flex-col justify-end
        overflow-hidden rounded-3xl border border-pink-400/20
        bg-[#241B38] md:w-[65vw]"
    >
      <img
        src={`${import.meta.env.BASE_URL}${project.image}`}
        alt={title}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.display = 'none'
        }}
        className="absolute inset-0 h-full w-full
          object-cover transition-transform duration-700
          motion-safe:group-hover:scale-105"
      />

      <div
        className="absolute inset-0 bg-linear-to-br
          from-violet-950/30 via-[#101322]/50 to-[#101322]"
      />

      <div className="relative z-10 p-8 md:p-12">
        <span className="text-xs uppercase tracking-[0.3em] text-pink-300">
          {isSpanish ? project.categoryEs : project.category}
        </span>

        <h3 className="mt-4 text-4xl font-light md:text-6xl">
          {title}
        </h3>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">
          {isSpanish
            ? project.description
            : project.descriptionEn}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/15
                bg-white/5 px-4 py-2 text-xs text-pink-200
                backdrop-blur-xl"
            >
              {translateTechnology(technology)}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          {project.repositories.map((repository) => (
            <a
              key={repository.url}
              href={repository.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3
                rounded-full border border-pink-400/40
                bg-white/5 px-6 py-3 text-sm text-pink-300
                backdrop-blur-xl transition-all duration-300
                hover:border-pink-400 hover:bg-pink-400/10"
            >
              <Code2 size={18} />

              {isSpanish
                ? repository.label
                : repository.labelEn ?? repository.label}

              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </div>
    </motion.article>
  )
}