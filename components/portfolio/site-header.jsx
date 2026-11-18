'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { usePortfolioLocale } from './locale-context'

const NAV_LABELS = {
  es: { featured: 'Destacados', works: 'Proyectos', services: 'Servicios', about: 'Sobre mí', contact: 'Contacto', role: 'Filmmaker' },
  en: { featured: 'Featured', works: 'Works', services: 'Services', about: 'About', contact: 'Contact', role: 'Filmmaker' },
  ca: { featured: 'Destacats', works: 'Projectes', services: 'Serveis', about: 'Sobre mi', contact: 'Contacte', role: 'Filmmaker' },
}

export default function SiteHeader({ transparent = false }) {
  const pathname = usePathname()
  const [locale, setLocale] = usePortfolioLocale()
  const [menuOpen, setMenuOpen] = useState(false)

  const labels = NAV_LABELS[locale] || NAV_LABELS.es

  const items = [
    { href: '/', label: labels.featured, active: pathname === '/' },
    { href: '/works', label: labels.works, active: pathname === '/works' || pathname.startsWith('/proyectos') },
    { href: '/services', label: labels.services, active: pathname === '/services' },
    { href: '/about', label: labels.about, active: pathname === '/about' },
    { href: '/contact', label: labels.contact, active: pathname === '/contact' },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        transparent
          ? 'bg-gradient-to-b from-[#070B1A]/85 via-[#070B1A]/35 to-transparent'
          : 'border-b border-[#314595]/35 bg-[#090E21]/92 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex w-full items-center justify-between gap-2 px-4 py-4 md:px-10 md:py-5">
        <Link href="/" className="group flex shrink-0 flex-col leading-[1.15] whitespace-nowrap">
          <span className="text-[13px] font-bold tracking-tight text-white md:text-[15px]">Jared Durón</span>
          <span className="text-[10px] font-light tracking-[0.06em] text-white/60 transition-colors group-hover:text-[#EC9731] md:text-[11px]">
            {labels.role}
          </span>
        </Link>

        <div className="flex items-center gap-7">
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] whitespace-nowrap transition-colors ${
                  item.active
                    ? 'border-b-2 border-[#EC9731] text-white'
                    : 'border-b-2 border-transparent text-white/55 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 border-l border-[#314595]/50 pl-5 text-[10px] font-semibold uppercase tracking-[0.18em] md:flex">
            {['es', 'en', 'ca'].map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                className={`pb-0.5 transition-colors ${
                  locale === l ? 'text-[#EC9731]' : 'text-white/40 hover:text-white/85'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Mobile compact menu toggle */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center border border-[#314595]/60 bg-[#090E21]/80 text-white"
            >
              <span className="flex flex-col gap-1.5">
                <span className={`block h-px w-4 bg-white transition-transform ${menuOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
                <span className={`block h-px w-4 bg-white transition-transform ${menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="border-b border-[#314595]/40 bg-[#090E21]/98 px-6 pb-6 pt-2 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col divide-y divide-[#314595]/25">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`py-3.5 text-sm font-semibold uppercase tracking-[0.2em] ${
                    item.active ? 'text-[#EC9731]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex items-center gap-4 border-t border-[#314595]/25 pt-4 text-[11px] font-semibold uppercase tracking-[0.2em]">
              {['es', 'en', 'ca'].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => {
                    setLocale(l)
                    setMenuOpen(false)
                  }}
                  className={locale === l ? 'border-b border-[#EC9731] text-[#EC9731]' : 'text-white/45'}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
