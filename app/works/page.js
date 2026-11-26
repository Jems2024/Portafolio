'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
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
const DOC_IDS = ['pallapupas-videos', 'ayudas-invisibles-bts', 'el-agua-es-lo-que-nos-une', 'guardianes-de-bosque-video']

const LABELS = {
  es: {
    eyebrow: 'Archivo seleccionado',
    heading: 'Proyectos.',
    sub: 'Producción audiovisual, fotografía comercial y diseño gráfico con foco en claridad, ritmo y detalle.',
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
  if (filter === 'filmmaking') return !PHOTOGRAPHY_IDS.includes(project.id) && !DESIGN_IDS.includes(project.id)
  return true
}

function WorksTile({ project, locale, large = false }) {
  const category = (project.category?.[locale] || project.category?.es || '').split('·')[0].trim()

  return (
    <Link
      href={`/proyectos/${project.id}`}
      className={`group relative block w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0B1022] transition-all duration-500 hover:border-[#EC9731]/45 hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] ${
        large ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[480px]' : 'aspect-[16/10] lg:min-h-[234px]'
      }`}
    >
      <Image
        src={project.cover}
        alt={project.alt?.[locale] || project.title}
        fill
        sizes={large ? '(max-width: 1024px) 100vw, 66vw' : '(max-width: 1024px) 100vw, 34vw'}
        quality={90}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/15 to-transparent opacity-80 transition-opacity duration-400 group-hover:opacity-95" />

      <div className="absolute left-5 top-5">
        <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
          {category}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
        <div className="min-w-0">
          <h2 className={`font-bold leading-[1.08] tracking-[-0.025em] text-white ${large ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'}`}>
            {project.title}
          </h2>
          <p className="mt-1 truncate text-[12px] text-white/65">
            {project.client} · <span className="font-semibold text-[#EC9731]">{project.year}</span>
          </p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#EC9731] group-hover:text-black">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  )
}

export default function WorksPage() {
  const [locale] = usePortfolioLocale()
  const [filter, setFilter] = useState('all')
  const t = LABELS[locale] || LABELS.es

  const ordered = useMemo(() => {
    const pinned = ['pallapupas-videos', 'knx-ise', 'cyberpunk-portraits', 'john-deere-expo', 'ayudas-invisibles-bts', 'el-agua-es-lo-que-nos-une']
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

  const tabs = [
    { id: 'all', label: t.all },
    { id: 'filmmaking', label: t.filmmaking },
    { id: 'documentary', label: t.documentary },
    { id: 'events', label: t.events },
    { id: 'photography', label: t.photography },
    { id: 'design', label: t.design },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />

      <main className="mx-auto max-w-[1260px] px-5 pb-24 pt-28 md:px-10 md:pt-32">
        {/* Apple-style stark centered intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EC9731]">
            {t.eyebrow}
          </p>
          <h1 className="mt-3 text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
            {t.heading}
          </h1>
          <p className="mt-4 text-[16px] font-normal leading-relaxed text-[#86868B] md:text-[18px]">
            {t.sub}
          </p>
        </motion.div>

        {/* Apple sliding frosted glass pill filter bar */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-3xl border border-white/[0.1] bg-white/[0.05] p-1.5 backdrop-blur-xl sm:rounded-full">
            {tabs.map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-full px-4 py-2 text-[12px] font-semibold tracking-[-0.01em] transition-colors ${
                    active ? 'text-black' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="appleWorksPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Apple Bento asymmetric mosaic */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 space-y-4"
          >
            {chunks.map((group, idx) => {
              const reversed = idx % 2 === 1

              if (group.length === 3) {
                const [heroItem, sideA, sideB] = group
                return (
                  <div key={`${filter}-${idx}`} className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                    {reversed ? (
                      <>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                          <WorksTile project={sideA} locale={locale} />
                          <WorksTile project={sideB} locale={locale} />
                        </div>
                        <div className="lg:col-span-8">
                          <WorksTile project={heroItem} locale={locale} large />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="lg:col-span-8">
                          <WorksTile project={heroItem} locale={locale} large />
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                          <WorksTile project={sideA} locale={locale} />
                          <WorksTile project={sideB} locale={locale} />
                        </div>
                      </>
                    )}
                  </div>
                )
              }

              if (group.length === 2) {
                return (
                  <div key={`${filter}-${idx}`} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {group.map((item) => (
                      <WorksTile key={item.id} project={item} locale={locale} />
                    ))}
                  </div>
                )
              }

              return (
                <div key={`${filter}-${idx}`}>
                  <WorksTile project={group[0]} locale={locale} large />
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </main>

      <SiteFooter />
    </div>
  )
}
