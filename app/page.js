'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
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

export default function FeaturedHomePage() {
  const [locale] = usePortfolioLocale()
  const trackRef = useRef(null)
  const drag = useRef({ down: false, startX: 0, scrollLeft: 0, moved: false })
  const [dragging, setDragging] = useState(false)

  const featuredProjects = [
    ...FEATURED_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean),
    ...PROJECTS.filter((p) => !FEATURED_IDS.includes(p.id)),
  ]

  useEffect(() => {
    const el = trackRef.current
    if (!el) return undefined
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()
        el.scrollLeft += e.deltaY
      }
    }
    const onKey = (e) => {
      const step = Math.round(el.clientWidth / 3)
      if (e.key === 'ArrowRight') el.scrollBy({ left: step, behavior: 'smooth' })
      if (e.key === 'ArrowLeft') el.scrollBy({ left: -step, behavior: 'smooth' })
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    return () => {
      el.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const scrollByPanel = (dir) => {
    const el = trackRef.current
    if (!el) return
    const step = Math.max(320, Math.round(el.clientWidth * 0.66))
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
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
    const walk = (x - drag.current.startX) * 1.35
    if (Math.abs(walk) > 6) drag.current.moved = true
    el.scrollLeft = drag.current.scrollLeft - walk
  }

  const endDrag = () => {
    drag.current.down = false
    setDragging(false)
  }

  const dragHint =
    locale === 'en'
      ? 'Drag to explore'
      : locale === 'ca'
        ? 'Arrossega per explorar'
        : 'Arrastra para explorar'

  const viewLabel =
    locale === 'en' ? 'View' : locale === 'ca' ? 'Veure' : 'Ver proyecto'

  return (
    <div className="relative h-[100svh] w-screen overflow-hidden bg-black text-white">
      <SiteHeader transparent />

      <h1 className="sr-only">
        Jared Durón — Filmmaker, Fotografía y Diseño Gráfico en Barcelona
      </h1>

      <main
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        className={`no-scrollbar flex h-[100svh] w-full overflow-x-auto overflow-y-hidden ${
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
              className="group relative h-[100svh] w-[86vw] shrink-0 overflow-hidden border-r border-white/[0.08] bg-[#060914] sm:w-[50vw] lg:w-[33.3334vw]"
            >
              <Image
                src={project.cover}
                alt={project.alt?.[locale] || project.title}
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 34vw"
                quality={90}
                priority={idx < 3}
                draggable={false}
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
              />

              {/* Apple-grade stark readability gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/92 transition-opacity duration-500 group-hover:from-black/45" />

              {/* Top pill metadata */}
              <div className="pointer-events-none absolute inset-x-0 top-[72px] flex items-center justify-between px-6 md:px-7">
                <span className="font-mono-num text-[11px] font-semibold text-[#EC9731]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                  {category}
                </span>
              </div>

              {/* Bottom high-contrast Apple typography */}
              <div className="absolute inset-x-0 bottom-0 px-6 pb-20 pt-24 md:px-7 md:pb-20">
                <h2 className="text-[clamp(1.65rem,2.3vw,2.4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white transition-transform duration-500 group-hover:-translate-y-1">
                  {project.title}
                </h2>
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <p className="truncate text-[12px] font-normal text-white/65">
                    <span>{project.client ? `${project.client} · ` : ''}</span>
                    <span className="font-semibold text-[#EC9731]">{project.role || project.year}</span>
                  </p>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                    {viewLabel}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Link>
          )
        })}
      </main>

      {/* Apple-style floating frosted glass dock at bottom center */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-black/65 px-2.5 py-1.5 backdrop-blur-2xl"
      >
        <button
          type="button"
          onClick={() => scrollByPanel(-1)}
          aria-label="Anterior"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#EC9731] hover:text-black"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
        </button>
        <span className="px-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75 whitespace-nowrap">
          {dragHint}
        </span>
        <button
          type="button"
          onClick={() => scrollByPanel(1)}
          aria-label="Siguiente"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#EC9731] hover:text-black"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </motion.div>
    </div>
  )
}
