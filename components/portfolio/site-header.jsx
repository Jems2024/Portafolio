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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        transparent
          ? 'border-b border-white/[0.06] bg-black/55 backdrop-blur-2xl'
          : 'border-b border-white/[0.08] bg-black/78 backdrop-blur-2xl'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
        {/* Left brand */}
        <Link href="/" className="group flex shrink-0 items-baseline gap-2 whitespace-nowrap">
          <span className="text-[14px] font-bold tracking-[-0.02em] text-white">Jared Durón</span>
          <span className="hidden text-[11px] font-normal text-white/45 transition-colors group-hover:text-[#EC9731] sm:inline">
            {labels.role}
          </span>
        </Link>

        {/* Centered Apple-style clean navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative rounded-full px-3.5 py-1.5 text-[12px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors ${
                item.active
                  ? 'bg-white/[0.11] text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute bottom-0.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[#EC9731]" />
              )}
            </Link>
          ))}
        </nav>

        {/* Right: Apple-style compact language segmented pill + mobile menu */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center rounded-full border border-white/[0.1] bg-white/[0.04] p-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] md:flex">
            {['es', 'en', 'ca'].map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  locale === l
                    ? 'bg-white text-black'
                    : 'text-white/55 hover:text-white'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white md:hidden"
          >
            <span className="flex flex-col gap-1.5">
              <span className={`block h-[1.5px] w-4 rounded-full bg-white transition-transform ${menuOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`block h-[1.5px] w-4 rounded-full bg-white transition-transform ${menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Apple-style frosted mobile sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-black/95 backdrop-blur-2xl md:hidden"
          >
            <div className="px-6 py-5">
              <nav className="flex flex-col divide-y divide-white/[0.08]">
                {items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`py-3.5 text-[20px] font-semibold tracking-[-0.02em] ${
                      item.active ? 'text-[#EC9731]' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-5 flex items-center gap-2 pt-2">
                {['es', 'en', 'ca'].map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => {
                      setLocale(l)
                      setMenuOpen(false)
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                      locale === l ? 'bg-white text-black' : 'border border-white/15 text-white/60'
                    }`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
