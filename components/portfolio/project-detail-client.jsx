'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Expand } from 'lucide-react'
import PhotoLightbox from './photo-lightbox'
import SiteHeader from './site-header'
import SiteFooter from './site-footer'
import { usePortfolioLocale } from './locale-context'

const COPY = {
  es: {
    back: 'Volver a proyectos',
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
    back: 'Back to works',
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
    back: 'Tornar a projectes',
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
    <div className="min-h-[100svh] bg-[#07080C] text-[#F5F5F7]">
      <SiteHeader />

      <main className="mx-auto max-w-[1160px] px-5 pb-24 pt-24 md:px-10 md:pt-28">
        {/* Back pill */}
        <div className="mb-6">
          <Link
            href="/works"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-[12px] font-medium text-white/75 hover:border-white/30 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.back}
          </Link>
        </div>

        {/* Apple Cinema Theater Stage */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {videoEmbeds.length > 0 ? (
            <div>
              <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-white/[0.1] bg-black shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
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
                      className={`rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${
                        activeVideo === idx
                          ? 'bg-[#EC9731] text-black'
                          : 'border border-white/15 bg-white/[0.04] text-white/70 hover:text-white'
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
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0B1022] text-left shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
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
              <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/70 px-4 py-2 text-[11px] font-semibold text-white backdrop-blur-md">
                <Expand className="h-3.5 w-3.5 text-[#EC9731]" />
                Full Screen
              </span>
            </button>
          )}
        </motion.div>

        {/* Stark Apple Typography & Metadata Bento */}
        <section className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[12px] font-semibold text-[#EC9731]">
                {project.role || category}
              </p>
              <h1 className="mt-1.5 text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                {project.title}
              </h1>
            </div>
            {project.behanceUrl && (
              <a
                href={project.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#EC9731] px-5 py-2.5 text-[12px] font-bold text-black hover:bg-[#f6ab4f]"
              >
                {t.viewBehance}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>

          <p className="mt-6 max-w-[780px] text-[16px] leading-[1.8] text-[#A1A1A6] md:text-[17px]">
            {description}
          </p>

          <dl className="apple-card mt-10 grid grid-cols-2 gap-6 rounded-3xl p-6 sm:grid-cols-4 md:p-7">
            {project.client && (
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#86868B]">{t.client}</dt>
                <dd className="mt-1.5 text-[15px] font-bold text-white">{project.client}</dd>
              </div>
            )}
            {project.year && (
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#86868B]">{t.year}</dt>
                <dd className="mt-1.5 font-mono-num text-[15px] font-bold text-white">{project.year}</dd>
              </div>
            )}
            {project.location && (
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#86868B]">{t.location}</dt>
                <dd className="mt-1.5 text-[15px] font-bold text-white">{project.location}</dd>
              </div>
            )}
            {project.tools?.length > 0 && (
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#86868B]">{t.tools}</dt>
                <dd className="mt-1.5 text-[14px] font-semibold text-white">{project.tools.join(' · ')}</dd>
              </div>
            )}
          </dl>
        </section>

        {/* Scroll-revealed Apple Editorial Gallery */}
        {showEditorialGallery && (
          <section className="mt-16 border-t border-white/[0.08] pt-12">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#EC9731]">
                {t.gallery} ({String(galleryImages.length).padStart(2, '0')})
              </h2>
              <span className="text-[12px] text-[#86868B]">{t.galleryHint}</span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {galleryImages.map((src, idx) => {
                const fullSpan = idx % 3 === 0
                return (
                  <motion.button
                    key={`${src}-${idx}`}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5 }}
                    onClick={() => setLightboxIndex(idx)}
                    className={`group relative block w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1022] text-left ${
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
                  </motion.button>
                )
              })}
            </div>
          </section>
        )}

        {/* More Projects — Asymmetric 6:3:3 Apple Editorial Row */}
        {relatedProjects.length > 0 && (
          <section className="mt-20 border-t border-white/[0.08] pt-12">
            <h2 className="mb-7 text-[12px] font-bold uppercase tracking-[0.2em] text-[#EC9731]">
              {t.moreProjects}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
              {relatedProjects.map((item, idx) => (
                <Link
                  key={item.id}
                  href={`/proyectos/${item.id}`}
                  className={`group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1022] ${
                    idx === 0 ? 'sm:col-span-2 lg:col-span-6' : 'lg:col-span-3'
                  }`}
                >
                  <Image
                    src={item.cover}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    quality={85}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-[17px] font-bold leading-tight tracking-[-0.02em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold text-[#EC9731]">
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
