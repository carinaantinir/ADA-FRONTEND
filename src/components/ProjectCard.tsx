import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'

interface Props {
    project: Project
}

export default function ProjectCard({ project }: Props) {
    return (
    <motion.article
        whileHover={{ y: -8 }}
        className="group relative h-[65vh] min-h-[420px]
        w-[85vw] md:w-[65vw] shrink-0 overflow-hidden
        rounded-3xl border border-pink-400/20
        bg-[#241B38]
        transition-shadow duration-500
        hover:shadow-[0_0_45px_#ff5c9a40]"
    >
        <img
        src={`${import.meta.env.BASE_URL}${project.image}`}
        alt={project.title}
        className="absolute inset-0 h-full w-full
        object-cover transition-transform duration-1000
        group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-linear-to-t
        from-black via-black/60 to-transparent"
        />

        <div className="absolute right-8 top-8
        rounded-full border border-white/30
        bg-black/20 p-4 backdrop-blur-md"
        >
        <ArrowUpRight size={28} />
        </div>

        <div className="absolute bottom-0 w-full p-8 md:p-12">

        <span className="text-sm uppercase
            tracking-[0.3em] text-pink-400">
            {project.category}
        </span>

        <h3 className="mt-4 text-4xl md:text-6xl font-light">
            {project.title}
        </h3>

        <p className="mt-4 max-w-xl text-gray-300">
            {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
            {project.technologies.map((technology) => (
            <span
            key={technology}
            className="rounded-full border border-white/20
            bg-white/10 px-4 py-2 text-xs backdrop-blur-md"
            >
            {technology}
            </span>
        ))}
        </div>

    </div>
    </motion.article>
    )
}