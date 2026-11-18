'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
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
    works: 'PROYECTOS',
    all: 'TODOS',
    filmmaking: 'FILMMAKING',
    documentary: 'DOCUMENTAL',
    events: 'EVENTOS',
    photography: 'FOTOGRAFÍA',
    design: 'DISEÑO GRÁFICO',
  },
  en: {
    works: 'WORKS',
    all: 'ALL',
    filmmaking: 'FILMMAKING',
    documentary: 'DOCUMENTARY',
    events: 'EVENTS',
    photography: 'PHOTOGRAPHY',
    design: 'GRAPHIC DESIGN',
  },
  ca: {
    works: 'PROJECTES',
    all: 'TOTS',
    filmmaking: 'FILMMAKING',
    documentary: 'DOCUMENTAL',
    events: 'ESDEVENIMENTS',
    photography: 'FOTOGRAFIA',
    design: 'DISSENY GRÀFIC',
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
  return (
    <Link
      href={`/proyectos/${project.id}`}
      className={`group relative block w-full overflow-hidden bg-[#0A0A0A] ${
        large ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[470px]' : 'aspect-[16/10] lg:min-h-[234px]'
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

      {/* Clean image by default (exact Alejandro H. Madrid /works); title reveals gracefully on hover */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100 translate-y-1.5 md:p-6">
        <h2 className={`font-editorial italic leading-[1.05] text-white ${large ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'}`}>
          {project.title}
        </h2>
        <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/60">
          {project.client} · {project.year}
        </p>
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
    <div className="min-h-screen text-white">
      <SiteHeader />

      <main className="mx-auto max-w-[1260px] px-4 pb-20 pt-24 md:px-10 md:pt-28">
        {/* Exact Alejandro H. Madrid minimal underlined category bar in ATLA palette */}
        <div className="mb-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[10px] font-semibold uppercase tracking-[0.22em]">
          <span className="text-white/40">{t.works}</span>
          {tabs.map((tab) => {
            const active = filter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`pb-1 transition-colors ${
                  active
                    ? 'border-b-2 border-[#EC9731] text-white'
                    : 'border-b-2 border-transparent text-white/45 hover:text-white/85'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Exact Alejandro H. Madrid zero-radius alternating asymmetric cinema mosaic */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="space-y-[2px]"
          >
            {chunks.map((group, idx) => {
              const reversed = idx % 2 === 1

              if (group.length === 3) {
                const [heroItem, sideA, sideB] = group
                return (
                  <div key={`${filter}-${idx}`} className="grid grid-cols-1 gap-[2px] lg:grid-cols-12">
                    {reversed ? (
                      <>
                        <div className="grid grid-cols-1 gap-[2px] sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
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
                        <div className="grid grid-cols-1 gap-[2px] sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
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
                  <div key={`${filter}-${idx}`} className="grid grid-cols-1 gap-[2px] md:grid-cols-2">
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
