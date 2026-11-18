'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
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

  // Convert vertical wheel into smooth horizontal scroll on desktop (just like Alejandro H. Madrid)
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
      ? 'DRAG TO EXPLORE'
      : locale === 'ca'
        ? 'ARROSSEGA PER EXPLORAR'
        : 'ARRASTRA PARA EXPLORAR'

  return (
    <div className="relative h-[100svh] w-screen overflow-hidden bg-black text-[#F4F4F1]">
      {/* Exact Alejandro H. Madrid transparent fixed header */}
      <SiteHeader transparent />

      {/* SEO h1 (screen-reader accessible, identical pattern to Alejandro H. Madrid) */}
      <h1 className="sr-only">
        Jared Durón — Filmmaker, Fotografía y Diseño Gráfico en Barcelona
      </h1>

      {/* Full-viewport 100svh horizontal 3-column cinema triptych */}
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
            .toUpperCase()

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
              className="group relative h-[100svh] w-[85vw] shrink-0 overflow-hidden border-r border-black/80 bg-[#080808] sm:w-[50vw] lg:w-[33.3334vw]"
            >
              <Image
                src={project.cover}
                alt={project.alt?.[locale] || project.title}
                fill
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 34vw"
                quality={90}
                priority={idx < 3}
                draggable={false}
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
              />

              {/* Subtle top & bottom ATLA midnight gradients */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070B1A]/65 via-transparent to-[#070B1A]/90 transition-opacity duration-500 group-hover:from-[#070B1A]/45" />

              {/* Top column index & category (just below fixed header) */}
              <div className="pointer-events-none absolute inset-x-0 top-[76px] flex items-center justify-between px-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45 md:top-[82px] md:px-7">
                <span className="font-mono-num text-[#EC9731]/85">{String(idx + 1).padStart(2, '0')}</span>
                <span>{category}</span>
              </div>

              {/* Bottom Gotham Bold Italic title + credit line */}
              <div className="absolute inset-x-0 bottom-0 px-6 pb-14 pt-20 md:px-7 md:pb-16">
                <h2 className="font-editorial italic text-[clamp(1.6rem,2.2vw,2.35rem)] leading-[1.08] text-white transition-transform duration-500 group-hover:-translate-y-1">
                  {project.title}
                </h2>
                <p className="mt-2 text-[11px] font-light tracking-[0.04em] text-white/55">
                  <span>{project.client ? `${project.client} · ` : ''}</span>
                  <strong className="font-semibold text-[#EC9731]/90">
                    {project.role || project.year}
                  </strong>
                </p>
              </div>
            </Link>
          )
        })}
      </main>

      {/* Bottom-center subtle cue: DRAG TO EXPLORE */}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center">
        <span className="text-[9px] font-medium uppercase tracking-[0.32em] text-white/40">
          {dragHint}
        </span>
      </div>
    </div>
  )
}
