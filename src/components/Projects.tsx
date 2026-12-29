import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useTranslation } from 'react-i18next'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const { i18n } = useTranslation()
  const isSpanish = i18n.language.startsWith('es')

  useGSAP(() => {
    const track = trackRef.current
    const section = sectionRef.current

    if (!track || !section) return

    const mm = gsap.matchMedia()

    mm.add(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      () => {
        const distance = () =>
          Math.max(0, track.scrollWidth - section.clientWidth)

        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',

          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1.5,
            invalidateOnRefresh: true,
          },
        })
      }
    )

    return () => mm.revert()

  }, { scope: sectionRef })

  return (
    <section
      id="proyectos"
      ref={sectionRef}
      className="min-h-screen overflow-hidden
      bg-[#101322] py-12"
    >
      <div className="px-8 mb-8">
        <span className="text-pink-400 tracking-[0.4em]">
          PORTFOLIO
        </span>

        <h2 className="mt-3 text-5xl md:text-7xl font-light">
          {isSpanish ? 'Proyectos' : 'Projects'}
        </h2>
      </div>

      <div
        ref={trackRef}
        className="flex gap-8 px-8 pb-8
        overflow-x-auto md:motion-safe:overflow-visible"
      >
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  )
}