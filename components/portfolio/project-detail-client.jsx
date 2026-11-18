'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight, Expand } from 'lucide-react'
import PhotoLightbox from './photo-lightbox'
import SiteHeader from './site-header'
import SiteFooter from './site-footer'
import { usePortfolioLocale } from './locale-context'

const COPY = {
  es: {
    client: 'Cliente',
    year: 'Año',
    location: 'Ubicación',
    tools: 'Herramientas',
    gallery: 'Galería',
    galleryHint: 'Haz clic en cualquier imagen para verla a pantalla completa',
    moreProjects: 'Más proyectos',
    viewBehance: 'Ver en Behance',
    videoLabel: 'Pieza',
  },
  en: {
    client: 'Client',
    year: 'Year',
    location: 'Location',
    tools: 'Tools',
    gallery: 'Gallery',
    galleryHint: 'Click any image to view full screen',
    moreProjects: 'More projects',
    viewBehance: 'View on Behance',
    videoLabel: 'Reel',
  },
  ca: {
    client: 'Client',
    year: 'Any',
    location: 'Ubicació',
    tools: 'Eines',
    gallery: 'Galeria',
    galleryHint: 'Fes clic a qualsevol imatge per veure-la a pantalla completa',
    moreProjects: 'Més projectes',
    viewBehance: 'Veure a Behance',
    videoLabel: 'Peça',
  },
}

export default function ProjectDetailClient({ project, relatedProjects = [] }) {
  const [locale] = usePortfolioLocale()
  const [activeVideo, setActiveVideo] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const t = COPY[locale] || COPY.es
  const description = project.description?.[locale] || project.description?.es || ''
  const category = project.category?.[locale] || project.category?.es || ''
  const videoEmbeds = project.videoEmbeds || []

  const galleryImages = useMemo(() => {
    const list = project.gallery?.length ? project.gallery : [project.cover]
    return Array.from(new Set(list.filter(Boolean)))
  }, [project])

  const showEditorialGallery =
    galleryImages.length > 1 || (!videoEmbeds.length && galleryImages.length >= 1)

  return (
    <div className="min-h-screen text-white">
      <SiteHeader />

      {/* Exact Alejandro H. Madrid project page layout in ATLA palette */}
      <main className="mx-auto max-w-[1160px] px-5 pb-20 pt-24 md:px-10 md:pt-28">
        {/* Main Cinema Stage: 16:9 Video OR Full-Bleed Still */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {videoEmbeds.length > 0 ? (
            <div>
              <div className="relative aspect-video w-full overflow-hidden border border-[#314595]/40 bg-black">
                <iframe
                  key={videoEmbeds[activeVideo]}
                  src={videoEmbeds[activeVideo]}
                  title={`${project.title} — ${t.videoLabel} ${activeVideo + 1}`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              {videoEmbeds.length > 1 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {videoEmbeds.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveVideo(idx)}
                      className={`border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                        activeVideo === idx
                          ? 'border-[#EC9731] bg-[#EC9731] text-[#090E21]'
                          : 'border-[#314595]/60 text-white/65 hover:border-white hover:text-white'
                      }`}
                    >
                      {t.videoLabel} {String(idx + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="group relative block aspect-[16/10] w-full overflow-hidden border border-[#314595]/40 bg-[#070B1A] text-left"
              aria-label={`${project.title} — ${t.galleryHint}`}
            >
              <Image
                src={project.cover}
                alt={project.alt?.[locale] || project.title}
                fill
                sizes="(max-width: 1160px) 100vw, 1160px"
                quality={95}
                priority
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 border border-[#314595]/70 bg-[#090E21]/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                <Expand className="h-3 w-3 text-[#EC9731]" />
                Full Screen
              </span>
            </button>
          )}
        </motion.div>

        {/* Title + Amber Credit + Calm Editorial Text */}
        <section className="mt-9">
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="font-editorial text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.08] text-white">
              {project.title}
            </h1>
            {project.behanceUrl && (
              <a
                href={project.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#EC9731] px-3.5 py-1.5 text-[11px] font-bold text-[#090E21] transition-colors hover:bg-[#f6ab4f]"
              >
                {t.viewBehance}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <p className="mt-1.5 text-base font-medium italic text-[#EC9731]">
            {project.role || category}
          </p>

          <p className="mt-6 max-w-[740px] text-[15px] font-light leading-[1.82] text-white/75">
            {description}
          </p>

          {/* Subtle single-row metadata */}
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-[#314595]/40 pt-6 text-xs">
            {project.client && (
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">{t.client}</dt>
                <dd className="mt-1 text-white/90">{project.client}</dd>
              </div>
            )}
            {project.year && (
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">{t.year}</dt>
                <dd className="mt-1 font-mono-num text-white/90">{project.year}</dd>
              </div>
            )}
            {project.location && (
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">{t.location}</dt>
                <dd className="mt-1 text-white/90">{project.location}</dd>
              </div>
            )}
            {project.tools?.length > 0 && (
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">{t.tools}</dt>
                <dd className="mt-1 text-white/90">{project.tools.join(' · ')}</dd>
              </div>
            )}
          </dl>
        </section>

        {/* Editorial Photo Gallery */}
        {showEditorialGallery && (
          <section className="mt-14 border-t border-[#314595]/40 pt-10">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#EC9731]">
                {t.gallery} ({String(galleryImages.length).padStart(2, '0')})
              </h2>
              <span className="text-[11px] text-white/45">{t.galleryHint}</span>
            </div>

            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              {galleryImages.map((src, idx) => {
                const fullSpan = idx % 3 === 0
                return (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className={`group relative block w-full overflow-hidden bg-[#070B1A] text-left ${
                      fullSpan ? 'aspect-[16/10] md:col-span-2' : 'aspect-[4/3]'
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`${project.title} — ${idx + 1}`}
                      fill
                      sizes={fullSpan ? '(max-width: 1160px) 100vw, 1160px' : '(max-width: 768px) 100vw, 575px'}
                      quality={90}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                )
              })}
            </div>
          </section>
        )}

        {/* Exact Alejandro H. Madrid "MORE PROJECTS" 3-column grid */}
        {relatedProjects.length > 0 && (
          <section className="mt-16 border-t border-[#314595]/40 pt-10">
            <h2 className="mb-6 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#EC9731]">
              {t.moreProjects}
            </h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((item) => (
                <Link
                  key={item.id}
                  href={`/proyectos/${item.id}`}
                  className="group relative block aspect-[16/10] overflow-hidden bg-[#070B1A]"
                >
                  <Image
                    src={item.cover}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    quality={85}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B1A]/90 via-[#070B1A]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="font-editorial italic text-lg leading-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-[#EC9731]/85">
                      {item.client} · {item.year}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />

      <PhotoLightbox
        images={galleryImages}
        currentIndex={lightboxIndex}
        projectTitle={project.title}
        onClose={() => setLightboxIndex(-1)}
        onSelect={setLightboxIndex}
      />
    </div>
  )
}
