import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { usePreferences } from '../hooks/usePreferences'

const links = [
  { name: 'nav.home', href: '#inicio' },
  { name: 'nav.services', href: '#servicios' },
  { name: 'nav.projects', href: '#proyectos' },
  { name: 'nav.about', href: '#sobre-mi' },
]

export default function Navbar(
  preferences: Omit<ReturnType<typeof usePreferences>, 'setTheme'> & {
    setTheme: (theme: 'light' | 'dark') => void
  }
) {
  const [isOpen, setIsOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const { t } = useTranslation()
  const isSpanish = preferences.language === 'es'

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.8 }}
      className="fixed inset-x-0 top-5 z-50 px-4 md:px-10"
    >
      <nav
        aria-label={isSpanish ? 'Navegación principal' : 'Main navigation'}
        className="mx-auto flex max-w-7xl items-center
          justify-between gap-3 rounded-full border border-white/15
          bg-[#101322]/60 px-6 py-4 text-white backdrop-blur-2xl
          shadow-[0_0_35px_#ff5c9a15]"
      >
        <a
          href="#inicio"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-3"
        >
          <span className="text-2xl font-light tracking-tight">
            C<span className="text-pink-400">A</span>.
          </span>

          <span className="hidden text-xs tracking-[0.2em]
            text-gray-300 xl:block">
            {isSpanish
              ? 'SOLUCIONES TECNOLÓGICAS'
              : 'TECHNOLOGY SOLUTIONS'}
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm text-gray-300
                transition-colors hover:text-pink-300"
            >
              {link.name === 'nav.services'
                ? isSpanish ? 'Soluciones' : 'Solutions'
                : t(link.name)}

              <span className="absolute -bottom-2 left-0
                h-px w-0 bg-pink-400 transition-all
                duration-300 group-hover:w-full"
              />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Cambiar idioma / Change language"
            onClick={() =>
              preferences.setLanguage(
                preferences.language === 'es' ? 'en' : 'es'
              )
            }
            className="rounded-full border border-pink-400/30
              px-3 py-2 text-sm text-pink-300
              transition-colors hover:bg-pink-400/10"
          >
            {preferences.language === 'es' ? 'EN' : 'ES'}
          </button>

          <button
            type="button"
            aria-label="Cambiar tema / Change theme"
            onClick={() =>
              preferences.setTheme(
                preferences.theme === 'dark' ? 'light' : 'dark'
              )
            }
            className="rounded-full border border-pink-400/30
              p-2 text-pink-300 transition-colors
              hover:bg-pink-400/10"
          >
            {preferences.theme === 'dark'
              ? <Sun size={20} />
              : <Moon size={20} />}
          </button>

          <a
            href="#contacto"
            className="hidden items-center gap-2 rounded-full
              border border-pink-400/50 px-5 py-2 text-sm
              text-pink-300 transition-all duration-300
              hover:bg-pink-400 hover:text-[#101322]
              hover:shadow-[0_0_25px_#ff5c9a60] lg:flex"
          >
            {t('nav.contact')}
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            aria-label={
              isOpen
                ? isSpanish ? 'Cerrar menú' : 'Close menu'
                : isSpanish ? 'Abrir menú' : 'Open menu'
            }
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((previous) => !previous)}
            className="rounded-full p-2 text-pink-300 lg:hidden"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -15 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
            className="mx-auto mt-3 flex max-w-7xl flex-col
              gap-6 rounded-3xl border border-white/10
              bg-[#101322]/95 p-8 text-white
              backdrop-blur-2xl lg:hidden"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-xl font-light transition-colors
                  hover:text-pink-400"
              >
                {link.name === 'nav.services'
                  ? isSpanish ? 'Soluciones' : 'Solutions'
                  : t(link.name)}
              </a>
            ))}

            <a
              href="#contacto"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 text-xl text-pink-400"
            >
              {t('nav.contact')}
              <ArrowUpRight size={20} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}