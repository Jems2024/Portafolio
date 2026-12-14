'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
} from 'lucide-react'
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
    eyebrow: 'Sobre mí · Barcelona',
    headline: 'Cine, marca y precisión.',
    sub: 'Más de 7 años dirigiendo piezas audiovisuales, fotografía comercial y diseño gráfico desde Barcelona para marcas internacionales.',
    leadName: 'Jared Durón',
    p1: 'es un filmmaker, director audiovisual y diseñador gráfico establecido en Barcelona con más de 7 años de experiencia transformando ideas en piezas visuales cinematográficas para marcas, agencias creativas, organizaciones y productoras en España, Europa y Latinoamérica.',
    p2: 'Ha dirigido y producido piezas audiovisuales, documentales, cobertura de ferias internacionales, fotografía comercial y sistemas gráficos para clientes como Pallapupas, John Deere, KNX Association (ISE Barcelona y Light + Building Frankfurt), WWF, BCIE, Miniso, Grupo Roble, Multiplaza y Prósperos Podcast.',
    p3: 'Su método integra dirección de cámara, iluminación, edición, motion graphics y color grading en un flujo único donde narrativa humana y precisión técnica avanzan juntas.',
    manifestoKicker: 'Filosofía de dirección',
    statements: [
      'Cada plano tiene una función narrativa. Nada sobra.',
      'Luz, ritmo y color calibrados para que la marca se recuerde.',
      'Desde Barcelona hacia rodajes en toda Europa y Latinoamérica.',
    ],
    clientsLabel: 'Clientes y colaboraciones reales',
    disciplinesLabel: 'Disciplinas principales',
    disciplines: [
      'Dirección y Cinematografía Digital',
      'Producción Audiovisual y Documental',
      'Edición, Sound Design y Color Grading',
      'Fotografía Comercial y Retrato Editorial',
      'Diseño Gráfico y Motion Graphics',
    ],
    reelBtn: 'Ver Showreel',
    contactBtn: 'Iniciar un proyecto',
  },
  en: {
    eyebrow: 'About · Barcelona',
    headline: 'Cinema, brand and precision.',
    sub: 'Over 7 years directing audiovisual pieces, commercial photography and graphic design from Barcelona for global brands.',
    leadName: 'Jared Durón',
    p1: 'is a filmmaker, audiovisual director and graphic designer based in Barcelona with over 7 years of experience turning ideas into cinematic visual stories for brands, creative agencies, nonprofits and production houses across Spain, Europe and Latin America.',
    p2: 'He has directed and produced commercial video, documentaries, international trade show films, still photography and brand identity for clients including Pallapupas, John Deere, KNX Association (ISE Barcelona & Light + Building Frankfurt), WWF, BCIE, Miniso, Grupo Roble, Multiplaza and Prósperos Podcast.',
    p3: 'His workflow unites camera direction, lighting, editing, motion graphics and color grading so human storytelling and technical precision move as one.',
    manifestoKicker: 'Directing philosophy',
    statements: [
      'Every frame serves a narrative purpose. Nothing is decorative.',
      'Light, pacing and color calibrated so the brand stays memorable.',
      'Based in Barcelona, shooting across Europe and Latin America.',
    ],
    clientsLabel: 'Selected clients & collaborations',
    disciplinesLabel: 'Core disciplines',
    disciplines: [
      'Directing & Digital Cinematography',
      'Audiovisual & Documentary Production',
      'Editing, Sound Design & Color Grading',
      'Commercial & Editorial Photography',
      'Graphic Design & Motion Graphics',
    ],
    reelBtn: 'Watch Showreel',
    contactBtn: 'Start a project',
  },
  ca: {
    eyebrow: 'Sobre mi · Barcelona',
    headline: 'Cinema, marca i precisió.',
    sub: 'Més de 7 anys dirigint peces audiovisuals, fotografia comercial i disseny gràfic des de Barcelona per a marques internacionals.',
    leadName: 'Jared Durón',
    p1: 'és un filmmaker, director audiovisual i dissenyador gràfic establert a Barcelona amb més de 7 anys d’experiència transformant idees en peces visuals cinematogràfiques per a marques, agències creatives, entitats i productores a Espanya, Europa i Llatinoamèrica.',
    p2: 'Ha dirigit i produït peces audiovisuals, documentals, cobertura de fires internacionals, fotografia comercial i identitat per a clients com Pallapupas, John Deere, KNX Association (ISE Barcelona i Light + Building Frankfurt), WWF, BCIE, Miniso, Grupo Roble, Multiplaza i Prósperos Podcast.',
    p3: 'El seu mètode integra direcció de càmera, il·luminació, edició, motion graphics i color grading en un flux únic on narrativa humana i precisió tècnica avancen juntes.',
    manifestoKicker: 'Filosofia de direcció',
    statements: [
      'Cada pla té una funció narrativa. Res és accessori.',
      'Llum, ritme i color calibrats perquè la marca perduri.',
      'Des de Barcelona cap a rodatges a tot Europa i Llatinoamèrica.',
    ],
    clientsLabel: 'Clients i col·laboracions reals',
    disciplinesLabel: 'Disciplines principals',
    disciplines: [
      'Direcció i Cinematografia Digital',
      'Producció Audiovisual i Documental',
      'Edició, Disseny Sonor i Color Grading',
      'Fotografia Comercial i Retrat Editorial',
      'Disseny Gràfic i Motion Graphics',
    ],
    reelBtn: 'Veure Showreel',
    contactBtn: 'Iniciar un projecte',
  },
}

function ScrollIlluminatedLine({ text, reducedMotion }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.88', 'start 0.48'],
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [0.24, 1])

  return (
    <motion.p
      ref={ref}
      style={reducedMotion ? undefined : { opacity }}
      className="text-[clamp(1.75rem,3.8vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.032em] text-[#FFFFFF]"
    >
      {text}
    </motion.p>
  )
}

export default function AboutPage() {
  const [locale] = usePortfolioLocale()
  const [portraitIdx, setPortraitIdx] = useState(0)
  const [playingSlides, setPlayingSlides] = useState(true)
  const [reelOpen, setReelOpen] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!playingSlides) return undefined
    const id = setInterval(() => {
      setPortraitIdx((i) => (i + 1) % PORTRAITS.length)
    }, 5200)
    return () => clearInterval(id)
  }, [playingSlides])

  const prevPortrait = () =>
    setPortraitIdx((i) => (i - 1 + PORTRAITS.length) % PORTRAITS.length)
  const nextPortrait = () =>
    setPortraitIdx((i) => (i + 1) % PORTRAITS.length)

  const t = COPY[locale] || COPY.es

  return (
    <div className="min-h-[100svh] bg-[#07080C] text-[#F5F5F7]">
      <SiteHeader />

      <main>
        {/* Band 1: Asymmetric Editorial Split — Full Uncropped Camera Monitor + Story */}
        <section className="mx-auto max-w-[1200px] px-5 pb-20 pt-28 md:px-10 md:pt-36">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#EC9731]">
              {t.eyebrow}
            </p>
            <h1 className="mt-2 text-[clamp(2.5rem,5.6vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.038em] text-[#FFFFFF]">
              {t.headline}
            </h1>
            <p className="mt-4 max-w-[56ch] text-[16px] leading-[1.6] text-[#86868B] md:text-[18px]">
              {t.sub}
            </p>
          </motion.div>

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
            {/* Left: Interactive Cinema Monitor — 100% Uncropped (aspect-[4/5] + object-contain) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="apple-card mx-auto max-w-[450px] overflow-hidden rounded-3xl">
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-black/50 px-4 py-2.5 font-mono-num text-[10px] text-[#86868B]">
                  <span>
                    FPS <strong className="text-[#F5F5F7]">25.000</strong>
                  </span>
                  <span>
                    IRIS <strong className="text-[#F5F5F7]">T 2.8</strong>
                  </span>
                  <span>
                    WB <strong className="text-[#F5F5F7]">5600 K</strong>
                  </span>
                </div>

                {/* Uncropped portrait frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#060811]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={PORTRAITS[portraitIdx]}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="absolute inset-0 p-2.5"
                    >
                      <div className="relative h-full w-full">
                        <Image
                          src={PORTRAITS[portraitIdx]}
                          alt={`Jared Durón — Filmmaker Barcelona (${portraitIdx + 1}/${PORTRAITS.length})`}
                          fill
                          sizes="(max-width: 540px) 100vw, 450px"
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
                    aria-label="Retrato anterior"
                    className="liquid-glass absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white hover:bg-[#EC9731] hover:text-black active:scale-[0.94]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextPortrait}
                    aria-label="Siguiente retrato"
                    className="liquid-glass absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white hover:bg-[#EC9731] hover:text-black active:scale-[0.94]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Interactive Frame Scrubber Bar */}
                <div className="border-t border-white/[0.08] bg-black/50 px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setPlayingSlides((p) => !p)}
                      aria-label={playingSlides ? 'Pausar rotación' : 'Reanudar rotación'}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.08] text-white/80 hover:bg-[#EC9731] hover:text-black"
                    >
                      {playingSlides ? (
                        <Pause className="h-2.5 w-2.5" />
                      ) : (
                        <Play className="h-2.5 w-2.5 fill-current" />
                      )}
                    </button>

                    <div className="flex items-center gap-1.5" role="tablist" aria-label="Selector de retratos">
                      {PORTRAITS.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          role="tab"
                          aria-selected={portraitIdx === idx}
                          aria-label={`Retrato ${idx + 1}`}
                          onClick={() => setPortraitIdx(idx)}
                          className={`h-1.5 rounded-full transition-all ${
                            portraitIdx === idx
                              ? 'w-5 bg-[#EC9731]'
                              : 'w-1.5 bg-white/25 hover:bg-white/55'
                          }`}
                        />
                      ))}
                    </div>

                    <span className="font-mono-num text-[10px] font-semibold text-[#EC9731]">
                      {String(portraitIdx + 1).padStart(2, '0')} / {String(PORTRAITS.length).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Biography & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <article className="max-w-[60ch] space-y-6 text-[16px] leading-[1.8] text-[#A1A1A6] md:text-[17px]">
                <p>
                  <strong className="font-bold text-[#FFFFFF]">{t.leadName}</strong> {t.p1}
                </p>
                <p>{t.p2}</p>
                <p>{t.p3}</p>
              </article>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setReelOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#EC9731] px-7 py-3.5 text-[13px] font-bold text-black hover:bg-[#f5a74a] active:scale-[0.97]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {t.reelBtn}
                </button>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.05] px-6 py-3.5 text-[13px] font-semibold text-[#F5F5F7] hover:border-white/30 hover:bg-white/[0.1] active:scale-[0.97]"
                >
                  {t.contactBtn}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Band 2: Apple Pro Scroll-Illuminated Manifesto Section */}
        <section className="border-t border-white/[0.07] bg-[#040508] py-24 md:py-32">
          <div className="mx-auto max-w-[1040px] px-5 md:px-10">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#EC9731]">
              {t.manifestoKicker}
            </p>
            <div className="mt-8 space-y-10 md:space-y-14">
              {t.statements.map((line) => (
                <ScrollIlluminatedLine
                  key={line}
                  text={line}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Band 3: High-Contrast Apple Light Section (#F5F5F7) — Asymmetric 5:7 Disciplines & Clients */}
        <section className="bg-[#F5F5F7] py-24 text-[#1D1D1F] md:py-28">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-5 md:px-10 lg:grid-cols-12">
            <div className="rounded-3xl border border-black/[0.05] bg-white p-8 shadow-[0_12px_32px_rgba(0,0,0,0.04)] lg:col-span-5">
              <h2 className="text-[12px] font-bold tracking-[0.06em] text-[#223488]">
                {t.disciplinesLabel}
              </h2>
              <ul className="mt-6 divide-y divide-black/[0.06] text-[16px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                {t.disciplines.map((d, idx) => (
                  <li key={d} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                    <span>{d}</span>
                    <span className="font-mono-num text-[11px] font-bold text-[#EC9731]">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-black/[0.05] bg-white p-8 shadow-[0_12px_32px_rgba(0,0,0,0.04)] lg:col-span-7">
              <h2 className="text-[12px] font-bold tracking-[0.06em] text-[#223488]">
                {t.clientsLabel}
              </h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {REAL_CLIENTS.map((client) => (
                  <span
                    key={client}
                    className="rounded-full border border-black/[0.06] bg-[#F5F5F7] px-4 py-2 text-[12px] font-semibold tracking-[0.03em] text-[#1D1D1F]"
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
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/92 p-4 backdrop-blur-2xl md:p-10"
          >
            <button
              type="button"
              onClick={() => setReelOpen(false)}
              aria-label="Close showreel"
              className="liquid-glass absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-[#EC9731] hover:text-black"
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
                preload="metadata"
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
