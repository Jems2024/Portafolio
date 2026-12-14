'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid, X } from 'lucide-react'
import { PROJECTS } from '@/lib/projects'
import SiteHeader from '@/components/portfolio/site-header'
import { usePortfolioLocale } from '@/components/portfolio/locale-context'

const FEATURED_IDS = [
  'pallapupas-videos',
  'knx-ise',
  'cyberpunk-portraits',
  'john-deere-expo',
  'ayudas-invisibles-bts',
  'el-agua-es-lo-que-nos-une',
  'barcelona-city',
  'knx-light-building-video',
  'sauvage-dior',
  'cortometraje',
  'guardianes-de-bosque-video',
  'the-last-of-us-reimagined-scene',
  'prosperos-podcast',
  'fotografias',
]

const COPY = {
  es: {
    srH1: 'Jared Durón — Filmmaker, Fotografía Comercial y Diseño Gráfico en Barcelona',
    view: 'Abrir pieza',
    indexBtn: 'Índice',
    allWorks: 'Ver archivo completo',
    prev: 'Proyecto anterior',
    next: 'Siguiente proyecto',
    closeIndex: 'Cerrar índice rápido',
  },
  en: {
    srH1: 'Jared Durón — Filmmaker, Commercial Photography & Graphic Design in Barcelona',
    view: 'Open work',
    indexBtn: 'Index',
    allWorks: 'View full archive',
    prev: 'Previous project',
    next: 'Next project',
    closeIndex: 'Close quick index',
  },
  ca: {
    srH1: 'Jared Durón — Filmmaker, Fotografia Comercial i Disseny Gràfic a Barcelona',
    view: 'Obrir peça',
    indexBtn: 'Índex',
    allWorks: 'Veure arxiu complet',
    prev: 'Projecte anterior',
    next: 'Següent projecte',
    closeIndex: 'Tancar índex ràpid',
  },
}

export default function FeaturedHomePage() {
  const [locale] = usePortfolioLocale()
  const trackRef = useRef(null)
  const drag = useRef({ down: false, startX: 0, scrollLeft: 0, moved: false })
  const [dragging, setDragging] = useState(false)
  const [activeIndex, setActiveIndex] = useState(1)
  const [indexOpen, setIndexOpen] = useState(false)

  // GPU-composited progress bar via MotionValue (no React re-render per scroll pixel)
  const rawProgress = useMotionValue(0.05)
  const smoothProgress = useSpring(rawProgress, { stiffness: 180, damping: 28 })

  const t = COPY[locale] || COPY.es

  const featuredProjects = useMemo(
    () => [
      ...FEATURED_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean),
      ...PROJECTS.filter((p) => !FEATURED_IDS.includes(p.id)),
    ],
    []
  )

  const syncProgress = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const max = Math.max(1, el.scrollWidth - el.clientWidth)
    const ratio = Math.min(1, Math.max(0, el.scrollLeft / max))
    rawProgress.set(Math.max(0.05, ratio))
    const current = Math.min(
      featuredProjects.length,
      Math.max(1, Math.round(ratio * (featuredProjects.length - 1)) + 1)
    )
    setActiveIndex(current)
  }, [featuredProjects.length, rawProgress])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return undefined

    const onWheel = (e) => {
      if (indexOpen) return
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()
        el.scrollLeft += e.deltaY
      }
    }

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setIndexOpen(false)
        return
      }
      if (indexOpen) return
      const step = Math.round(el.clientWidth / 3)
      if (e.key === 'ArrowRight') el.scrollBy({ left: step, behavior: 'smooth' })
      if (e.key === 'ArrowLeft') el.scrollBy({ left: -step, behavior: 'smooth' })
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('scroll', syncProgress, { passive: true })
    window.addEventListener('keydown', onKey)
    syncProgress()

    return () => {
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('scroll', syncProgress)
      window.removeEventListener('keydown', onKey)
    }
  }, [indexOpen, syncProgress])

  const scrollByPanel = (dir) => {
    const el = trackRef.current
    if (!el) return
    const step = Math.max(320, Math.round(el.clientWidth * 0.66))
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  const jumpToProject = (idx) => {
    const el = trackRef.current
    setIndexOpen(false)
    if (!el) return
    const card = el.children[idx]
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
    }
  }

  const onMouseDown = (e) => {
    const el = trackRef.current
    if (!el) return
    drag.current = {
      down: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    }
    setDragging(true)
  }

  const onMouseMove = (e) => {
    const el = trackRef.current
    if (!drag.current.down || !el) return
    const x = e.pageX - el.offsetLeft
    const walk = (x - drag.current.startX) * 1.3
    if (Math.abs(walk) > 6) drag.current.moved = true
    el.scrollLeft = drag.current.scrollLeft - walk
  }

  const endDrag = () => {
    drag.current.down = false
    setDragging(false)
  }

  return (
    <div className="relative min-h-[100svh] w-screen overflow-hidden bg-[#07080C] text-[#F5F5F7]">
      <SiteHeader transparent />

      <h1 className="sr-only">{t.srH1}</h1>

      {/* Signature Apple Optical Cinema Strip with Subtle Interactive Expansion */}
      <main
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        className={`no-scrollbar flex h-[100svh] min-h-[100svh] w-full overflow-x-auto overflow-y-hidden ${
          dragging ? 'cursor-grabbing select-none' : 'cursor-grab'
        }`}
      >
        {featuredProjects.map((project, idx) => {
          const category = (project.category?.[locale] || project.category?.es || '')
            .split('·')[0]
            .trim()

          return (
            <Link
              key={project.id}
              href={`/proyectos/${project.id}`}
              draggable={false}
              onClick={(e) => {
                if (drag.current.moved) {
                  e.preventDefault()
                  drag.current.moved = false
                }
              }}
              className="group relative h-[100svh] min-h-[100svh] w-[86vw] shrink-0 overflow-hidden border-r border-white/[0.08] bg-[#0B0F1C] transition-[width] duration-700 ease-apple sm:w-[50vw] lg:w-[33.3334vw] lg:hover:w-[38vw]"
            >
              <Image
                src={project.cover}
                alt={project.alt?.[locale] || project.title}
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 38vw"
                quality={90}
                priority={idx < 3}
                draggable={false}
                className="object-cover transition-transform duration-1000 ease-apple group-hover:scale-[1.04]"
              />

              {/* Calibrated optical vignette — keeps media bright in center while guaranteeing AA contrast on copy */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07080C]/65 via-transparent to-[#07080C]/92 transition-opacity duration-500 group-hover:from-[#07080C]/45" />

              {/* Top minimal telemetry */}
              <div className="pointer-events-none absolute inset-x-0 top-[68px] flex items-center justify-between px-6 md:px-7">
                <span className="font-mono-num text-[11px] font-bold text-[#EC9731]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="rounded-full border border-white/[0.14] bg-black/50 px-3 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#F5F5F7]/90">
                  {category}
                </span>
              </div>

              {/* Bottom stark Apple typography */}
              <div className="absolute inset-x-0 bottom-0 px-6 pb-[88px] pt-28 md:px-8">
                <p className="font-mono-num text-[11px] font-medium text-white/60">
                  {project.year}
                  {project.location ? ` · ${project.location.split('·')[0].trim()}` : ''}
                </p>
                <h2 className="mt-1.5 text-[clamp(1.6rem,2.25vw,2.35rem)] font-bold leading-[1.06] tracking-[-0.032em] text-[#FFFFFF] transition-transform duration-500 ease-apple group-hover:-translate-y-0.5">
                  {project.title}
                </h2>
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <p className="truncate text-[13px] font-medium text-[#D2D2D7]">
                    {project.client ? `${project.client} · ` : ''}
                    <span className="text-[#EC9731]">{project.role || category}</span>
                  </p>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F5F5F7] px-3 py-1 text-[11px] font-semibold text-[#07080C] opacity-0 transition-all duration-300 group-hover:opacity-100">
                    {t.view}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Link>
          )
        })}
      </main>

      {/* Apple Liquid Glass Control Dock — Live Counter + GPU Progress Scrub + Quick Index */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="liquid-glass fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 rounded-full px-2.5 py-1.5"
      >
        <button
          type="button"
          onClick={() => scrollByPanel(-1)}
          aria-label={t.prev}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.08] text-white hover:bg-[#EC9731] hover:text-black active:scale-[0.93]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-2.5 px-1.5">
          <span className="font-mono-num text-[11px] font-semibold text-[#F5F5F7]">
            {String(activeIndex).padStart(2, '0')}
            <span className="text-white/40"> / {String(featuredProjects.length).padStart(2, '0')}</span>
          </span>
          <div className="relative h-[3px] w-16 overflow-hidden rounded-full bg-white/15 sm:w-24">
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="h-full w-full origin-left rounded-full bg-[#EC9731]"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollByPanel(1)}
          aria-label={t.next}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.08] text-white hover:bg-[#EC9731] hover:text-black active:scale-[0.93]"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </button>

        <div className="h-4 w-px bg-white/15" />

        <button
          type="button"
          onClick={() => setIndexOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1 text-[11px] font-semibold text-[#F5F5F7] hover:bg-white hover:text-black active:scale-[0.96]"
        >
          <LayoutGrid className="h-3 w-3" />
          <span>{t.indexBtn}</span>
        </button>
      </motion.div>

      {/* Interactive Quick-Jump Apple Sheet Drawer */}
      <AnimatePresence>
        {indexOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setIndexOpen(false)}
            className="fixed inset-0 z-[110] flex items-end justify-center bg-black/75 p-4 backdrop-blur-md sm:items-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass max-h-[78svh] w-full max-w-3xl overflow-hidden rounded-3xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="text-[13px] font-bold tracking-[-0.01em] text-[#F5F5F7]">
                    {t.indexBtn} ({featuredProjects.length})
                  </span>
                  <Link
                    href="/works"
                    className="text-[12px] font-semibold text-[#EC9731] hover:underline"
                  >
                    {t.allWorks} →
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={() => setIndexOpen(false)}
                  aria-label={t.closeIndex}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.08] text-white hover:bg-white hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid max-h-[62svh] grid-cols-1 gap-1.5 overflow-y-auto p-4 sm:grid-cols-2">
                {featuredProjects.map((project, idx) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-transparent bg-white/[0.03] px-3.5 py-2.5 hover:border-white/[0.12] hover:bg-white/[0.07]"
                  >
                    <button
                      type="button"
                      onClick={() => jumpToProject(idx)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span className="font-mono-num text-[11px] font-bold text-[#EC9731]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate text-[13px] font-semibold text-[#F5F5F7]">
                        {project.title}
                      </span>
                    </button>
                    <Link
                      href={`/proyectos/${project.id}`}
                      className="shrink-0 rounded-full bg-white/[0.08] p-1.5 text-white/80 hover:bg-[#EC9731] hover:text-black"
                      aria-label={project.title}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
