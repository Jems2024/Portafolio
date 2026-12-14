'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, X } from 'lucide-react'
import { usePortfolioLocale } from './locale-context'

const SHOWREEL_VIDEO =
  'https://customer-assets.emergentagent.com/job_filmmaker-barcelona/artifacts/qkv7mv6p_Toma%20Dron%201.mp4'

const NAV_LABELS = {
  es: {
    featured: 'Destacados',
    works: 'Proyectos',
    services: 'Servicios',
    about: 'Sobre mí',
    contact: 'Contacto',
    role: 'Filmmaker',
    reel: 'Reel',
    closeReel: 'Cerrar showreel',
  },
  en: {
    featured: 'Featured',
    works: 'Works',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
    role: 'Filmmaker',
    reel: 'Reel',
    closeReel: 'Close showreel',
  },
  ca: {
    featured: 'Destacats',
    works: 'Projectes',
    services: 'Serveis',
    about: 'Sobre mi',
    contact: 'Contacte',
    role: 'Filmmaker',
    reel: 'Reel',
    closeReel: 'Tancar showreel',
  },
}

export default function SiteHeader({ transparent = false }) {
  const pathname = usePathname()
  const [locale, setLocale] = usePortfolioLocale()
  const [menuOpen, setMenuOpen] = useState(false)
  const [reelOpen, setReelOpen] = useState(false)

  const labels = NAV_LABELS[locale] || NAV_LABELS.es

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setReelOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const items = [
    { href: '/', label: labels.featured, active: pathname === '/' },
    {
      href: '/works',
      label: labels.works,
      active: pathname === '/works' || pathname.startsWith('/proyectos'),
    },
    { href: '/services', label: labels.services, active: pathname === '/services' },
    { href: '/about', label: labels.about, active: pathname === '/about' },
    { href: '/contact', label: labels.contact, active: pathname === '/contact' },
  ]

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          transparent
            ? 'border-b border-white/[0.08] bg-[#07080C]/60 shadow-[inset_0_-1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl'
            : 'border-b border-white/[0.09] bg-[#07080C]/80 shadow-[inset_0_-1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl'
        }`}
      >
        <div className="mx-auto flex h-[52px] max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
          {/* Left Apple-clean wordmark */}
          <Link
            href="/"
            className="group flex shrink-0 items-baseline gap-2 whitespace-nowrap active:scale-[0.98]"
          >
            <span className="text-[14px] font-bold tracking-[-0.02em] text-[#F5F5F7]">
              Jared Durón
            </span>
            <span className="hidden text-[11px] font-medium text-[#86868B] transition-colors group-hover:text-[#EC9731] sm:inline">
              {labels.role}
            </span>
          </Link>

          {/* Center Apple Liquid Glass pill nav with spring layoutId */}
          <nav
            className="hidden items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] md:flex"
            aria-label="Main navigation"
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1 text-[12px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors active:scale-[0.97] ${
                  item.active ? 'text-[#07080C]' : 'text-white/70 hover:text-white'
                }`}
              >
                {item.active && (
                  <motion.span
                    layoutId="appleGlobalNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#F5F5F7] shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Right: 1-click Showreel button + language segmented control + mobile menu */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setReelOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.06] px-3 py-1 text-[11px] font-semibold tracking-[-0.01em] text-[#F5F5F7] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-[#EC9731]/60 hover:bg-[#EC9731] hover:text-black active:scale-[0.97]"
            >
              <Play className="h-2.5 w-2.5 fill-current text-[#EC9731] group-hover:text-black" />
              <span>{labels.reel}</span>
            </button>

            <div
              className="hidden items-center rounded-full border border-white/[0.09] bg-white/[0.04] p-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] md:flex"
              role="group"
              aria-label="Language selector"
            >
              {['es', 'en', 'ca'].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLocale(l)}
                  className={`rounded-full px-2.5 py-1 transition-all active:scale-[0.96] ${
                    locale === l
                      ? 'bg-[#EC9731] text-black'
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
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white active:scale-[0.95] md:hidden"
            >
              <span className="flex flex-col gap-1.5">
                <span
                  className={`block h-[1.5px] w-3.5 rounded-full bg-white transition-transform ${
                    menuOpen ? 'translate-y-[3.5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-3.5 rounded-full bg-white transition-transform ${
                    menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Frosted mobile sheet */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/[0.08] bg-[#07080C]/95 backdrop-blur-2xl md:hidden"
            >
              <div className="px-6 py-5">
                <nav className="flex flex-col divide-y divide-white/[0.08]">
                  {items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`py-3.5 text-[20px] font-semibold tracking-[-0.02em] ${
                        item.active ? 'text-[#EC9731]' : 'text-[#F5F5F7]/85 hover:text-white'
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
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${
                        locale === l
                          ? 'bg-[#EC9731] text-black'
                          : 'border border-white/15 text-white/60'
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

      {/* Global Apple Cinema Showreel Modal */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setReelOpen(false)}
            className="fixed inset-0 z-[140] flex items-center justify-center bg-black/92 p-4 backdrop-blur-2xl md:p-10"
          >
            <button
              type="button"
              onClick={() => setReelOpen(false)}
              aria-label={labels.closeReel}
              className="liquid-glass absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-[#EC9731] hover:text-black active:scale-[0.95]"
            >
              <X className="h-4 w-4" />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl overflow-hidden rounded-3xl border border-white/[0.14] bg-black shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0B0E18] px-5 py-3 text-[11px] font-medium text-[#86868B]">
                <span className="font-semibold text-[#F5F5F7]">Jared Durón — Showreel Cinematográfico</span>
                <span className="font-mono-num text-[#EC9731]">BARCELONA · 4K</span>
              </div>
              <div className="aspect-video w-full bg-black">
                <video
                  className="h-full w-full object-cover"
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                >
                  <source src={SHOWREEL_VIDEO} type="video/mp4" />
                </video>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
