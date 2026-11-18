'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { REAL_CLIENTS } from '@/lib/projects'
import SiteHeader from '@/components/portfolio/site-header'
import SiteFooter from '@/components/portfolio/site-footer'
import { usePortfolioLocale } from '@/components/portfolio/locale-context'

const PORTRAITS = [
  '/IMG/portrait-main.webp',
  '/IMG/portrait-01.webp',
  '/IMG/portrait-02.webp',
  '/IMG/portrait-03.webp',
  '/IMG/portrait-04.webp',
  '/IMG/portrait-05.webp',
  '/IMG/portrait-06.webp',
  '/IMG/portrait-07.webp',
  '/IMG/portrait-08.webp',
  '/IMG/portrait-09.webp',
  '/IMG/portrait-10.webp',
  '/IMG/portrait-11.webp',
]

const SHOWREEL_VIDEO =
  'https://customer-assets.emergentagent.com/job_filmmaker-barcelona/artifacts/qkv7mv6p_Toma%20Dron%201.mp4'

const COPY = {
  es: {
    leadName: 'Jared Durón',
    p1: 'es un filmmaker, director audiovisual y diseñador gráfico establecido en Barcelona con más de 7 años de experiencia transformando ideas en piezas visuales cinematográficas. Trabaja para marcas, agencias creativas, organizaciones y productoras en España, Europa y Latinoamérica.',
    p2: 'Ha desarrollado proyectos de producción audiovisual, documentales, cobertura de ferias internacionales, fotografía comercial y diseño de identidad para clientes como Pallapupas, John Deere, KNX Association (ISE Barcelona y Light + Building Frankfurt), WWF, BCIE, Miniso, Grupo Roble, Multiplaza y Prósperos Podcast.',
    p3: 'Su enfoque une dirección de cámara, iluminación, edición, motion graphics y color grading en un flujo de trabajo integral. Desde el concepto inicial hasta el máster final, cada proyecto busca equilibrio entre narrativa humana, ritmo visual y precisión técnica.',
    clientsLabel: 'Clientes y colaboraciones seleccionadas',
    disciplinesLabel: 'Disciplinas',
    disciplines: ['Dirección y Cinematografía', 'Producción Audiovisual y Documental', 'Edición y Color Grading', 'Fotografía Comercial y Editorial', 'Diseño Gráfico y Motion'],
    reelBtn: 'Ver Showreel',
  },
  en: {
    leadName: 'Jared Durón',
    p1: 'is a filmmaker, audiovisual director and graphic designer based in Barcelona with over 7 years of experience turning ideas into cinematic visual pieces. He works for brands, creative agencies, organizations and production companies across Spain, Europe and Latin America.',
    p2: 'He has produced commercial video, documentaries, international trade show coverage, commercial photography and brand identity for clients including Pallapupas, John Deere, KNX Association (ISE Barcelona & Light + Building Frankfurt), WWF, BCIE, Miniso, Grupo Roble, Multiplaza and Prósperos Podcast.',
    p3: 'His approach brings together camera direction, lighting, editing, motion graphics and color grading in one cohesive workflow. From initial concept to final master, every piece balances human storytelling, visual rhythm and technical precision.',
    clientsLabel: 'Selected clients & collaborations',
    disciplinesLabel: 'Disciplines',
    disciplines: ['Directing & Cinematography', 'Audiovisual & Documentary Production', 'Editing & Color Grading', 'Commercial & Editorial Photography', 'Graphic Design & Motion'],
    reelBtn: 'Watch Showreel',
  },
  ca: {
    leadName: 'Jared Durón',
    p1: 'és un filmmaker, director audiovisual i dissenyador gràfic establert a Barcelona amb més de 7 anys d’experiència transformant idees en peces visuals cinematogràfiques. Treballa per a marques, agències creatives, entitats i productores a Espanya, Europa i Llatinoamèrica.',
    p2: 'Ha desenvolupat projectes de producció audiovisual, documentals, cobertura de fires internacionals, fotografia comercial i identitat per a clients com Pallapupas, John Deere, KNX Association (ISE Barcelona i Light + Building Frankfurt), WWF, BCIE, Miniso, Grupo Roble, Multiplaza i Prósperos Podcast.',
    p3: 'El seu enfocament uneix direcció de càmera, il·luminació, edició, motion graphics i color grading en un flux de treball integral. Des del concepte inicial fins al màster final, cada projecte busca equilibri entre narrativa humana, ritme visual i precisió tècnica.',
    clientsLabel: 'Clients i col·laboracions seleccionades',
    disciplinesLabel: 'Disciplines',
    disciplines: ['Direcció i Cinematografia', 'Producció Audiovisual i Documental', 'Edició i Color Grading', 'Fotografia Comercial i Editorial', 'Disseny Gràfic i Motion'],
    reelBtn: 'Veure Showreel',
  },
}

export default function AboutPage() {
  const [locale] = usePortfolioLocale()
  const [portraitIdx, setPortraitIdx] = useState(0)
  const [reelOpen, setReelOpen] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setPortraitIdx((i) => (i + 1) % PORTRAITS.length)
    }, 5500)
    return () => clearInterval(id)
  }, [])

  const prevPortrait = () => setPortraitIdx((i) => (i - 1 + PORTRAITS.length) % PORTRAITS.length)
  const nextPortrait = () => setPortraitIdx((i) => (i + 1) % PORTRAITS.length)

  const t = COPY[locale] || COPY.es

  return (
    <div className="min-h-screen text-white">
      <SiteHeader />

      {/* Centered editorial column matching Alejandro H. Madrid /about with full-visibility portrait monitor */}
      <main className="mx-auto max-w-[700px] px-6 pb-24 pt-28 md:pt-32">
        {/* Camera monitor HUD frame sized for FULL portrait visibility (zero head/body cropping) */}
        <div className="mx-auto max-w-[500px] overflow-hidden border border-[#314595]/60 bg-[#070B1A] shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
          {/* Top monitor telemetry bar */}
          <div className="flex items-center justify-between border-b border-[#314595]/40 bg-[#090E21] px-4 py-2 font-mono-num text-[10px] tracking-[0.14em] text-white/60">
            <span>FPS <strong className="font-bold text-white">25.000</strong></span>
            <span className="hidden sm:inline">SHUTTER <strong className="font-bold text-white">180.0</strong></span>
            <span>IRIS <strong className="font-bold text-white">T 2.8</strong></span>
            <span>WB <strong className="font-bold text-white">5600 K</strong></span>
          </div>

          {/* Full-visibility portrait frame (aspect-[4/5] + object-contain so 100% of every photo is visible) */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#060916]">
            <AnimatePresence mode="wait">
              <motion.div
                key={PORTRAITS[portraitIdx]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 p-2"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={PORTRAITS[portraitIdx]}
                    alt={`Jared Durón — Filmmaker en Barcelona (${portraitIdx + 1}/${PORTRAITS.length})`}
                    fill
                    sizes="(max-width: 540px) 100vw, 500px"
                    quality={95}
                    priority
                    className="object-contain object-center"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Subtle corner viewfinder ticks (non-intrusive) */}
            <div className="pointer-events-none absolute inset-3 border border-white/10" />

            {/* Manual prev/next controls */}
            <button
              type="button"
              onClick={prevPortrait}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center border border-[#314595]/60 bg-[#090E21]/80 text-white/75 hover:border-[#EC9731] hover:text-[#EC9731]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextPortrait}
              aria-label="Siguiente foto"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center border border-[#314595]/60 bg-[#090E21]/80 text-white/75 hover:border-[#EC9731] hover:text-[#EC9731]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Bottom monitor telemetry bar */}
          <div className="flex items-center justify-between border-t border-[#314595]/40 bg-[#090E21] px-4 py-2 font-mono-num text-[10px] tracking-[0.14em] text-white/60">
            <span>BCN · ES</span>
            <span className="flex items-center gap-1.5 text-[#EC9731]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EC9731]" />
              {String(portraitIdx + 1).padStart(2, '0')} / {String(PORTRAITS.length).padStart(2, '0')}
            </span>
            <span>EST. 2017</span>
          </div>
        </div>

        {/* Calm editorial bio paragraphs */}
        <article className="mt-12 space-y-6 text-[15px] font-light leading-[1.85] text-white/75 md:text-[16px]">
          <p>
            <strong className="font-bold text-white">{t.leadName}</strong> {t.p1}
          </p>
          <p>{t.p2}</p>
          <p>{t.p3}</p>
        </article>

        {/* Showreel trigger */}
        <div className="mt-10">
          <button
            type="button"
            onClick={() => setReelOpen(true)}
            className="inline-flex items-center gap-3 bg-[#EC9731] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#090E21] transition-colors hover:bg-[#f6ab4f]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {t.reelBtn}
          </button>
        </div>

        {/* Disciplines & Selected Clients */}
        <div className="mt-14 grid gap-10 border-t border-[#314595]/40 pt-10 sm:grid-cols-2">
          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#EC9731]">
              {t.disciplinesLabel}
            </h2>
            <ul className="mt-4 space-y-2 text-[14px] font-normal text-white/80">
              {t.disciplines.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#EC9731]">
              {t.clientsLabel}
            </h2>
            <p className="mt-4 text-[12px] font-medium leading-[2] tracking-[0.12em] text-white/65">
              {REAL_CLIENTS.join(' · ')}
            </p>
          </div>
        </div>
      </main>

      <SiteFooter />

      {/* Showreel modal */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReelOpen(false)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#070B1A]/95 p-4 backdrop-blur-xl md:p-10"
          >
            <button
              type="button"
              onClick={() => setReelOpen(false)}
              aria-label="Close showreel"
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center border border-[#314595] text-white hover:border-[#EC9731] hover:text-[#EC9731]"
            >
              <X className="h-4 w-4" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="aspect-video w-full max-w-5xl overflow-hidden border border-[#314595]/50 bg-black"
            >
              <video
                className="h-full w-full object-cover"
                controls
                autoPlay
                playsInline
                preload="auto"
              >
                <source src={SHOWREEL_VIDEO} type="video/mp4" />
              </video>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
