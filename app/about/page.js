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
    eyebrow: 'Sobre mí',
    headline: 'Cine, marca y precisión.',
    sub: 'Más de 7 años dirigiendo piezas audiovisuales, fotografía comercial y diseño gráfico desde Barcelona para el mundo.',
    leadName: 'Jared Durón',
    p1: 'es un filmmaker, director audiovisual y diseñador gráfico establecido en Barcelona con más de 7 años de experiencia transformando ideas en piezas visuales cinematográficas. Trabaja para marcas, agencias creativas, organizaciones y productoras en España, Europa y Latinoamérica.',
    p2: 'Ha desarrollado proyectos de producción audiovisual, documentales, cobertura de ferias internacionales, fotografía comercial y diseño de identidad para clientes como Pallapupas, John Deere, KNX Association (ISE Barcelona y Light + Building Frankfurt), WWF, BCIE, Miniso, Grupo Roble, Multiplaza y Prósperos Podcast.',
    p3: 'Su enfoque une dirección de cámara, iluminación, edición, motion graphics y color grading en un flujo de trabajo integral. Desde el concepto inicial hasta el máster final, cada proyecto busca equilibrio entre narrativa humana, ritmo visual y precisión técnica.',
    clientsLabel: 'Clientes y colaboraciones',
    disciplinesLabel: 'Disciplinas clave',
    disciplines: ['Dirección y Cinematografía', 'Producción Audiovisual y Documental', 'Edición y Color Grading', 'Fotografía Comercial y Editorial', 'Diseño Gráfico y Motion'],
    reelBtn: 'Ver Showreel',
  },
  en: {
    eyebrow: 'About',
    headline: 'Cinema, brand and precision.',
    sub: 'Over 7 years directing audiovisual pieces, commercial photography and graphic design from Barcelona worldwide.',
    leadName: 'Jared Durón',
    p1: 'is a filmmaker, audiovisual director and graphic designer based in Barcelona with over 7 years of experience turning ideas into cinematic visual pieces. He works for brands, creative agencies, organizations and production companies across Spain, Europe and Latin America.',
    p2: 'He has produced commercial video, documentaries, international trade show coverage, commercial photography and brand identity for clients including Pallapupas, John Deere, KNX Association (ISE Barcelona & Light + Building Frankfurt), WWF, BCIE, Miniso, Grupo Roble, Multiplaza and Prósperos Podcast.',
    p3: 'His approach brings together camera direction, lighting, editing, motion graphics and color grading in one cohesive workflow. From initial concept to final master, every piece balances human storytelling, visual rhythm and technical precision.',
    clientsLabel: 'Selected clients & collaborations',
    disciplinesLabel: 'Core disciplines',
    disciplines: ['Directing & Cinematography', 'Audiovisual & Documentary Production', 'Editing & Color Grading', 'Commercial & Editorial Photography', 'Graphic Design & Motion'],
    reelBtn: 'Watch Showreel',
  },
  ca: {
    eyebrow: 'Sobre mi',
    headline: 'Cinema, marca i precisió.',
    sub: 'Més de 7 anys dirigint peces audiovisuals, fotografia comercial i disseny gràfic des de Barcelona per al món.',
    leadName: 'Jared Durón',
    p1: 'és un filmmaker, director audiovisual i dissenyador gràfic establert a Barcelona amb més de 7 anys d’experiència transformant idees en peces visuals cinematogràfiques. Treballa per a marques, agències creatives, entitats i productores a Espanya, Europa i Llatinoamèrica.',
    p2: 'Ha desenvolupat projectes de producció audiovisual, documentals, cobertura de fires internacionals, fotografia comercial i identitat per a clients com Pallapupas, John Deere, KNX Association (ISE Barcelona i Light + Building Frankfurt), WWF, BCIE, Miniso, Grupo Roble, Multiplaza i Prósperos Podcast.',
    p3: 'El seu enfocament uneix direcció de càmera, il·luminació, edició, motion graphics i color grading en un flux de treball integral. Des del concepte inicial fins al màster final, cada projecte busca equilibri entre narrativa humana, ritme visual i precisió tècnica.',
    clientsLabel: 'Clients i col·laboracions',
    disciplinesLabel: 'Disciplines clau',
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
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />

      <main>
        {/* Band 1: Pure Black Apple Hero + Full-Visibility Portrait Monitor + Story */}
        <section className="mx-auto max-w-[1040px] px-5 pb-24 pt-28 md:px-10 md:pt-36">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EC9731]">
              {t.eyebrow}
            </p>
            <h1 className="mt-3 text-[clamp(2.4rem,5.5vw,4.4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-apple-gradient">
              {t.headline}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-[#86868B] md:text-[18px]">
              {t.sub}
            </p>
          </motion.div>

          {/* Split Apple Showcase: Left full-visibility portrait monitor, Right high-contrast story */}
          <div className="mt-16 grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="mx-auto max-w-[440px] overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0B1022] shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
                {/* Clean camera telemetry header */}
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-black/60 px-4 py-2.5 font-mono-num text-[10px] text-white/55">
                  <span>FPS <strong className="text-white">25.000</strong></span>
                  <span>IRIS <strong className="text-white">T 2.8</strong></span>
                  <span>WB <strong className="text-white">5600 K</strong></span>
                </div>

                {/* 100% uncropped portrait container (aspect-[4/5] + object-contain) */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#060914]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={PORTRAITS[portraitIdx]}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55 }}
                      className="absolute inset-0 p-2"
                    >
                      <div className="relative h-full w-full">
                        <Image
                          src={PORTRAITS[portraitIdx]}
                          alt={`Jared Durón — Filmmaker en Barcelona (${portraitIdx + 1}/${PORTRAITS.length})`}
                          fill
                          sizes="(max-width: 540px) 100vw, 440px"
                          quality={95}
                          priority
                          className="object-contain object-center"
                        />
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={prevPortrait}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md hover:bg-[#EC9731] hover:text-black"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextPortrait}
                    aria-label="Siguiente foto"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md hover:bg-[#EC9731] hover:text-black"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.08] bg-black/60 px-4 py-2.5 font-mono-num text-[10px] text-white/55">
                  <span>BCN · ES</span>
                  <span className="rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[#EC9731]">
                    {String(portraitIdx + 1).padStart(2, '0')} / {String(PORTRAITS.length).padStart(2, '0')}
                  </span>
                  <span>EST. 2017</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <article className="space-y-6 text-[16px] leading-[1.8] text-[#A1A1A6] md:text-[17px]">
                <p>
                  <strong className="font-bold text-white">{t.leadName}</strong> {t.p1}
                </p>
                <p>{t.p2}</p>
                <p>{t.p3}</p>
              </article>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => setReelOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#EC9731] px-7 py-3.5 text-[13px] font-bold text-black hover:bg-[#f6ab4f]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  {t.reelBtn}
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Band 2: Apple High-Contrast Light Section (#F5F5F7) for Disciplines & Clients */}
        <section className="bg-[#F5F5F7] py-24 text-[#1D1D1F]">
          <div className="mx-auto grid max-w-[1040px] gap-6 px-5 md:grid-cols-2 md:px-10">
            <div className="rounded-3xl bg-white p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#223488]">
                {t.disciplinesLabel}
              </h2>
              <ul className="mt-5 space-y-3 text-[16px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
                {t.disciplines.map((d) => (
                  <li key={d} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#EC9731]" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#223488]">
                {t.clientsLabel}
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {REAL_CLIENTS.map((client) => (
                  <span
                    key={client}
                    className="rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#1D1D1F]"
                  >
                    {client}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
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
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-4 backdrop-blur-2xl md:p-10"
          >
            <button
              type="button"
              onClick={() => setReelOpen(false)}
              aria-label="Close showreel"
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-[#EC9731] hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="aspect-video w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl"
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
