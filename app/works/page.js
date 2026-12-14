'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from 'framer-motion'
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import { PROJECTS } from '@/lib/projects'
import SiteHeader from '@/components/portfolio/site-header'
import SiteFooter from '@/components/portfolio/site-footer'
import { usePortfolioLocale } from '@/components/portfolio/locale-context'

const PHOTOGRAPHY_IDS = [
  'barcelona-city',
  'cyberpunk-portraits',
  'fotografia-producto',
  'sauvage-dior',
  'fotografias',
]

const DESIGN_IDS = [
  'john-deere-expo',
  'miniso',
  'fotomontaje-epico',
  'de-la-granja',
  'ultra-burger',
  'blass-coffee',
  'mall-multiplaza',
]

const EVENT_IDS = ['knx-ise', 'knx-light-building-video', 'john-deere-expo']
const DOC_IDS = [
  'pallapupas-videos',
  'ayudas-invisibles-bts',
  'el-agua-es-lo-que-nos-une',
  'guardianes-de-bosque-video',
]

const LABELS = {
  es: {
    eyebrow: 'Archivo seleccionado',
    heading: 'Proyectos.',
    sub: 'Producción audiovisual, fotografía comercial y diseño gráfico con foco en claridad, ritmo y detalle.',
    pieces: 'piezas',
    mosaicView: 'Mosaico',
    listView: 'Índice',
    all: 'Todos',
    filmmaking: 'Filmmaking',
    documentary: 'Documental',
    events: 'Eventos',
    photography: 'Fotografía',
    design: 'Diseño Gráfico',
  },
  en: {
    eyebrow: 'Selected archive',
    heading: 'Works.',
    sub: 'Audiovisual production, commercial photography and graphic design crafted with clarity, rhythm and precision.',
    pieces: 'works',
    mosaicView: 'Mosaic',
    listView: 'Index',
    all: 'All',
    filmmaking: 'Filmmaking',
    documentary: 'Documentary',
    events: 'Events',
    photography: 'Photography',
    design: 'Graphic Design',
  },
  ca: {
    eyebrow: 'Arxiu seleccionat',
    heading: 'Projectes.',
    sub: 'Producció audiovisual, fotografia comercial i disseny gràfic amb focus en claredat, ritme i detall.',
    pieces: 'peces',
    mosaicView: 'Mosaic',
    listView: 'Índex',
    all: 'Tots',
    filmmaking: 'Filmmaking',
    documentary: 'Documental',
    events: 'Esdeveniments',
    photography: 'Fotografia',
    design: 'Disseny Gràfic',
  },
}

function matchesFilter(project, filter) {
  if (filter === 'all') return true
  if (filter === 'photography') return PHOTOGRAPHY_IDS.includes(project.id)
  if (filter === 'design') return DESIGN_IDS.includes(project.id)
  if (filter === 'events') return EVENT_IDS.includes(project.id)
  if (filter === 'documentary') return DOC_IDS.includes(project.id)
  if (filter === 'filmmaking') {
    return !PHOTOGRAPHY_IDS.includes(project.id) && !DESIGN_IDS.includes(project.id)
  }
  return true
}

function SpotlightTile({ project, locale, large = false }) {
  const category = (project.category?.[locale] || project.category?.es || '')
    .split('·')[0]
    .trim()

  // GPU pointer tracking via MotionValues (no React state re-renders)
  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(236, 151, 49, 0.22), transparent 80%)`

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <Link
      href={`/proyectos/${project.id}`}
      onPointerMove={handlePointerMove}
      className={`group relative block w-full overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0B1020] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-500 hover:border-[#EC9731]/45 hover:shadow-[0_26px_64px_-20px_rgba(0,0,0,0.9)] active:scale-[0.99] ${
        large
          ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[488px]'
          : 'aspect-[16/10] lg:min-h-[236px]'
      }`}
    >
      <Image
        src={project.cover}
        alt={project.alt?.[locale] || project.title}
        fill
        sizes={large ? '(max-width: 1024px) 100vw, 66vw' : '(max-width: 1024px) 100vw, 34vw'}
        quality={90}
        className="object-cover transition-transform duration-700 ease-apple group-hover:scale-[1.035]"
      />

      {/* Pointer spotlight sheen */}
      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080C]/92 via-[#07080C]/18 to-transparent opacity-85 transition-opacity duration-400 group-hover:opacity-95" />

      <div className="absolute left-5 top-5 flex items-center gap-2">
        <span className="rounded-full border border-white/[0.14] bg-black/55 px-3 py-1 text-[10px] font-semibold tracking-[0.06em] text-[#F5F5F7]/90">
          {category}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
        <div className="min-w-0">
          <h2
            className={`font-bold leading-[1.07] tracking-[-0.028em] text-white ${
              large ? 'text-2xl md:text-[30px]' : 'text-lg md:text-xl'
            }`}
          >
            {project.title}
          </h2>
          <p className="mt-1.5 truncate text-[12px] font-medium text-[#D2D2D7]">
            {project.client} · <span className="font-semibold text-[#EC9731]">{project.year}</span>
          </p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.12] text-white transition-all duration-300 group-hover:bg-[#EC9731] group-hover:text-black">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  )
}

export default function WorksPage() {
  const [locale] = usePortfolioLocale()
  const [filter, setFilter] = useState('all')
  const [viewMode, setViewMode] = useState('mosaic')
  const [hoveredId, setHoveredId] = useState(null)
  const t = LABELS[locale] || LABELS.es

  const ordered = useMemo(() => {
    const pinned = [
      'pallapupas-videos',
      'knx-ise',
      'cyberpunk-portraits',
      'john-deere-expo',
      'ayudas-invisibles-bts',
      'el-agua-es-lo-que-nos-une',
    ]
    const head = pinned.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean)
    const rest = PROJECTS.filter((p) => !pinned.includes(p.id))
    return [...head, ...rest]
  }, [])

  const filtered = useMemo(
    () => ordered.filter((p) => matchesFilter(p, filter)),
    [ordered, filter]
  )

  const chunks = useMemo(() => {
    const out = []
    for (let i = 0; i < filtered.length; i += 3) {
      out.push(filtered.slice(i, i + 3))
    }
    return out
  }, [filtered])

  const previewProject = useMemo(
    () => filtered.find((p) => p.id === hoveredId) || filtered[0],
    [filtered, hoveredId]
  )

  const tabs = [
    { id: 'all', label: t.all },
    { id: 'filmmaking', label: t.filmmaking },
    { id: 'documentary', label: t.documentary },
    { id: 'events', label: t.events },
    { id: 'photography', label: t.photography },
    { id: 'design', label: t.design },
  ]

  return (
    <div className="min-h-[100svh] bg-[#07080C] text-[#F5F5F7]">
      <SiteHeader />

      <main className="mx-auto max-w-[1280px] px-5 pb-24 pt-28 md:px-10 md:pt-36">
        {/* Asymmetric Apple Pro Split Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#EC9731]">
              {t.eyebrow}
            </p>
            <h1 className="mt-2 text-[clamp(2.6rem,5.8vw,4.75rem)] font-bold leading-[1.01] tracking-[-0.038em] text-[#FFFFFF]">
              {t.heading}
            </h1>
            <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.6] text-[#86868B] md:text-[18px]">
              {t.sub}
            </p>
          </div>

          {/* Right side: live count + Apple segmented view toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            <span className="font-mono-num text-[13px] font-semibold text-[#86868B]">
              <strong className="text-[#F5F5F7]">{String(filtered.length).padStart(2, '0')}</strong>{' '}
              {t.pieces}
            </span>

            <div className="liquid-glass inline-flex items-center rounded-full p-1">
              <button
                type="button"
                onClick={() => setViewMode('mosaic')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors active:scale-[0.97] ${
                  viewMode === 'mosaic'
                    ? 'bg-[#F5F5F7] text-[#07080C]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{t.mosaicView}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors active:scale-[0.97] ${
                  viewMode === 'list'
                    ? 'bg-[#F5F5F7] text-[#07080C]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>{t.listView}</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Liquid Glass Category Filter Pill Bar */}
        <div className="mt-7 flex overflow-x-auto pb-2 no-scrollbar">
          <div className="liquid-glass inline-flex items-center gap-1 rounded-full p-1.5">
            {tabs.map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-full px-4 py-1.5 text-[12px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors active:scale-[0.97] ${
                    active ? 'text-[#07080C]' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="appleWorksPill"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#F5F5F7]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* View 1: Asymmetric 8:4 / 4:8 Apple Cinema Mosaic */}
        <AnimatePresence mode="wait">
          {viewMode === 'mosaic' ? (
            <motion.div
              key={`mosaic-${filter}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 space-y-4"
            >
              {chunks.map((group, idx) => {
                const reversed = idx % 2 === 1

                if (group.length === 3) {
                  const [heroItem, sideA, sideB] = group
                  return (
                    <div
                      key={`${filter}-${idx}`}
                      className="grid grid-cols-1 gap-4 lg:grid-cols-12"
                    >
                      {reversed ? (
                        <>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                            <SpotlightTile project={sideA} locale={locale} />
                            <SpotlightTile project={sideB} locale={locale} />
                          </div>
                          <div className="lg:col-span-8">
                            <SpotlightTile project={heroItem} locale={locale} large />
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="lg:col-span-8">
                            <SpotlightTile project={heroItem} locale={locale} large />
                          </div>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                            <SpotlightTile project={sideA} locale={locale} />
                            <SpotlightTile project={sideB} locale={locale} />
                          </div>
                        </>
                      )}
                    </div>
                  )
                }

                if (group.length === 2) {
                  return (
                    <div
                      key={`${filter}-${idx}`}
                      className="grid grid-cols-1 gap-4 lg:grid-cols-12"
                    >
                      <div className="lg:col-span-7">
                        <SpotlightTile project={group[0]} locale={locale} />
                      </div>
                      <div className="lg:col-span-5">
                        <SpotlightTile project={group[1]} locale={locale} />
                      </div>
                    </div>
                  )
                }

                return (
                  <div key={`${filter}-${idx}`}>
                    <SpotlightTile project={group[0]} locale={locale} large />
                  </div>
                )
              })}
            </motion.div>
          ) : (
            /* View 2: Interactive Editorial Index with Sticky Live Cinema Preview */
            <motion.div
              key={`list-${filter}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
            >
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
                {filtered.map((project, idx) => {
                  const category = (project.category?.[locale] || project.category?.es || '')
                    .split('·')[0]
                    .trim()
                  const isActive = previewProject?.id === project.id

                  return (
                    <Link
                      key={project.id}
                      href={`/proyectos/${project.id}`}
                      onMouseEnter={() => setHoveredId(project.id)}
                      onFocus={() => setHoveredId(project.id)}
                      className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-white/[0.02] sm:px-3"
                    >
                      <div className="flex min-w-0 items-baseline gap-4">
                        <span
                          className={`font-mono-num text-[12px] font-bold transition-colors ${
                            isActive ? 'text-[#EC9731]' : 'text-[#86868B]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <h2 className="truncate text-[18px] font-bold tracking-[-0.02em] text-[#F5F5F7] transition-colors group-hover:text-[#EC9731] md:text-[21px]">
                            {project.title}
                          </h2>
                          <p className="mt-0.5 truncate text-[13px] text-[#86868B]">
                            {project.client} · {category}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-4">
                        <span className="hidden font-mono-num text-[12px] text-[#86868B] sm:inline">
                          {project.year}
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] text-white transition-colors group-hover:bg-[#EC9731] group-hover:text-black">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>

              {/* Sticky Optical Preview Monitor on Desktop */}
              {previewProject && (
                <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
                  <Link
                    href={`/proyectos/${previewProject.id}`}
                    className="apple-card block overflow-hidden rounded-3xl"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1020]">
                      <Image
                        key={previewProject.cover}
                        src={previewProject.cover}
                        alt={previewProject.title}
                        fill
                        sizes="420px"
                        quality={90}
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <p className="font-mono-num text-[11px] font-semibold text-[#EC9731]">
                        {previewProject.client} · {previewProject.year}
                      </p>
                      <h3 className="mt-1.5 text-[20px] font-bold tracking-[-0.02em] text-white">
                        {previewProject.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-[#86868B]">
                        {previewProject.description?.[locale] || previewProject.description?.es}
                      </p>
                    </div>
                  </Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter />
    </div>
  )
}
