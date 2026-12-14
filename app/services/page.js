'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'
import SiteHeader from '@/components/portfolio/site-header'
import SiteFooter from '@/components/portfolio/site-footer'
import { usePortfolioLocale } from '@/components/portfolio/locale-context'

// Varied asymmetric Bento spans across 12 columns (never 3 equal columns)
const BENTO_SPANS = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-4',
  'lg:col-span-8',
  'lg:col-span-6',
  'lg:col-span-6',
  'lg:col-span-5',
  'lg:col-span-4',
  'lg:col-span-3',
]

const COPY = {
  es: {
    kicker: 'Servicios · Producción integral',
    titleLead: 'De la idea al máster final.',
    titleMuted: 'Dirección, cámara, fotografía y postproducción en un solo estándar.',
    subtitle:
      'Producción audiovisual, fotografía comercial y diseño gráfico desde Barcelona para marcas, agencias y productoras.',
    timelineBadge: 'Entregas habituales: 4 días a 10 semanas según alcance',
    inquireLabel: 'Configurar este servicio',
    items: [
      {
        t: 'Producción Audiovisual',
        tag: 'Flagship · 4K Cinema',
        d: 'Preproducción, rodaje y postproducción integral con dirección cinematográfica, iluminación controlada y sonido directo.',
      },
      {
        t: 'Publicidad & Brand Films',
        tag: 'Campañas',
        d: 'Spots, piezas hero y películas de marca diseñadas para conectar emocionalmente y sostener resultados comerciales.',
      },
      {
        t: 'Contenido para Redes',
        tag: 'Vertical 9:16',
        d: 'Piezas optimizadas para Meta, TikTok y YouTube Shorts con estética cinematográfica real.',
      },
      {
        t: 'Documentales',
        tag: 'Narrativa real',
        d: 'Historias humanas e institucionales rodadas con sensibilidad, rigor documental y ritmo editorial.',
      },
      {
        t: 'Eventos Internacionales',
        tag: 'ISE · Light + Building',
        d: 'Cobertura ágil de congresos, ferias tecnológicas, lanzamientos y activaciones globales con entregas rápidas.',
      },
      {
        t: 'Fotografía Comercial',
        tag: 'Producto & Retrato',
        d: 'Dirección de fotografía fija, iluminación de estudio y retrato editorial para campañas y catálogos.',
      },
      {
        t: 'Vídeo Corporativo',
        tag: 'B2B & Tech',
        d: 'Culture films, presentaciones ejecutivas y piezas de marca empleadora para compañías internacionales.',
      },
      {
        t: 'Color Grading',
        tag: 'DaVinci Resolve',
        d: 'Etalonaje cinematográfico que define atmósfera, textura y coherencia visual en cada entrega.',
      },
      {
        t: 'Motion Graphics',
        tag: '2D & Gráfica',
        d: 'Diseño en movimiento, titulaje y sistemas gráficos que refuerzan la identidad.',
      },
    ],
    processKicker: 'Método de producción',
    processTitle: 'Seis fases. Cero fricción.',
    processSub:
      'Selecciona cada etapa para explorar entregables y tiempos habituales desde el primer brief hasta los másteres finales.',
    deliverablesLabel: 'Entregables clave',
    steps: [
      {
        n: '01',
        t: 'Discovery',
        window: 'Día 1 – 2',
        d: 'Alineamos objetivos de negocio, audiencia, canales de distribución, referencias y KPIs reales.',
        outputs: ['Brief validado', 'Alcance y presupuesto', 'Calendario maestro'],
      },
      {
        n: '02',
        t: 'Concepto',
        window: 'Día 2 – 7',
        d: 'Desarrollamos tratamiento visual, guion técnico, narrativa y dirección estética antes de encender cámara.',
        outputs: ['Tratamiento director', 'Guion / escaleta', 'Moodboard óptico'],
      },
      {
        n: '03',
        t: 'Preproducción',
        window: 'Semana 1 – 3',
        d: 'Cerramos localizaciones, casting, óptica, iluminación, permisos y plan de rodaje minuto a minuto.',
        outputs: ['Plan de rodaje', 'Lista técnica de cámara', 'Logística y permisos'],
      },
      {
        n: '04',
        t: 'Rodaje',
        window: '1 – 5 jornadas',
        d: 'Dirección y captura en set con monitorización calibrada, iluminación coreografiada y sonido limpio.',
        outputs: ['Material RAW / Log 4K', 'Sonido multipista', 'Backup redundante'],
      },
      {
        n: '05',
        t: 'Postproducción',
        window: 'Día 3 – Semana 8',
        d: 'Montaje narrativo, diseño sonoro, motion graphics y color grading cinematográfico con rondas claras de revisión.',
        outputs: ['Corte de edición', 'Color Grading final', 'Mezcla de audio y gráfica'],
      },
      {
        n: '06',
        t: 'Delivery',
        window: '4 días – 10 semanas total',
        d: 'Exportación de másteres principales y adaptaciones 16:9, 9:16 y 4:5 listos para emisión o pauta.',
        outputs: ['Máster 4K ProRes / H.264', 'Adaptaciones sociales', 'Archivo respaldado'],
      },
    ],
    faqKicker: 'Preguntas frecuentes',
    faqTitle: 'Todo claro antes de rodar.',
    faqSide: '¿Tienes un brief concreto? Configúralo en menos de un minuto.',
    faqs: [
      {
        q: '¿Dónde estás basado y viajas para proyectos?',
        a: 'Estoy basado en Barcelona y viajo regularmente por España, Europa y Latinoamérica (como Frankfurt, Madrid o Centroamérica), integrando equipos locales según la escala del rodaje.',
      },
      {
        q: '¿Cuánto cuesta un vídeo corporativo o una campaña?',
        a: 'Cada proyecto se presupuesta a medida según jornadas de rodaje, equipo y postproducción. Las piezas puntuales parten desde 350 € y escalan hasta producciones integrales de campaña.',
      },
      {
        q: '¿Cuál es el plazo de entrega habitual?',
        a: 'Depende de la complejidad del proyecto: desde 4 días para coberturas ágiles y piezas dinámicas hasta 10 semanas en documentales o campañas integrales.',
      },
      {
        q: '¿Colaboras con agencias creativas y productoras?',
        a: 'Sí. Me integro como director, realizador, DOP, editor o diseñador freelance para agencias y productoras nacionales e internacionales.',
      },
    ],
    ctaBtn: 'Configurar presupuesto',
  },
  en: {
    kicker: 'Services · End-to-end production',
    titleLead: 'From concept to final master.',
    titleMuted: 'Directing, camera, photography and post-production under one standard.',
    subtitle:
      'Audiovisual production, commercial photography and graphic design in Barcelona for brands, agencies and production houses.',
    timelineBadge: 'Typical delivery: 4 days to 10 weeks depending on scope',
    inquireLabel: 'Configure this service',
    items: [
      {
        t: 'Audiovisual Production',
        tag: 'Flagship · 4K Cinema',
        d: 'Full pre-production, shoot and post-production with cinematic direction, controlled lighting and clean location sound.',
      },
      {
        t: 'Commercials & Brand Films',
        tag: 'Campaigns',
        d: 'Spots, hero films and brand stories designed for emotional resonance and measurable business impact.',
      },
      {
        t: 'Social Media Content',
        tag: 'Vertical 9:16',
        d: 'Vertical pieces tailored for Meta, TikTok and YouTube Shorts with authentic cinema craft.',
      },
      {
        t: 'Documentaries',
        tag: 'Human stories',
        d: 'Human and institutional stories filmed with sensitivity, documentary rigor and editorial pacing.',
      },
      {
        t: 'International Events',
        tag: 'ISE · Light + Building',
        d: 'Agile coverage for global congresses, tech trade shows, launches and brand activations with fast turnarounds.',
      },
      {
        t: 'Commercial Photography',
        tag: 'Product & Portrait',
        d: 'Still photography, studio lighting and editorial portraiture for campaigns and product launches.',
      },
      {
        t: 'Corporate Video',
        tag: 'B2B & Tech',
        d: 'Culture films, executive keynotes and employer-branding films for modern companies.',
      },
      {
        t: 'Color Grading',
        tag: 'DaVinci Resolve',
        d: 'Cinematic color grading that establishes atmosphere, texture and visual consistency.',
      },
      {
        t: 'Motion Graphics',
        tag: '2D & Systems',
        d: 'Motion design, kinetic typography and graphic packages that sharpen the narrative.',
      },
    ],
    processKicker: 'Production workflow',
    processTitle: 'Six stages. Zero friction.',
    processSub:
      'Select any stage to inspect key deliverables and typical timelines from initial brief to multi-format masters.',
    deliverablesLabel: 'Key deliverables',
    steps: [
      {
        n: '01',
        t: 'Discovery',
        window: 'Day 1 – 2',
        d: 'We align on business goals, audience, distribution channels, visual benchmarks and KPIs.',
        outputs: ['Validated brief', 'Scope & quote', 'Master schedule'],
      },
      {
        n: '02',
        t: 'Concept',
        window: 'Day 2 – 7',
        d: 'Creative treatment, technical script, narrative arc and visual direction before stepping on set.',
        outputs: ['Director treatment', 'Script / rundown', 'Optical moodboard'],
      },
      {
        n: '03',
        t: 'Pre-production',
        window: 'Week 1 – 3',
        d: 'Locations, casting, lens selection, lighting plan, permits and minute-by-minute call sheets.',
        outputs: ['Shooting schedule', 'Camera & lighting list', 'Permits & logistics'],
      },
      {
        n: '04',
        t: 'Production',
        window: '1 – 5 shoot days',
        d: 'On-set direction and capture with calibrated monitoring, choreographed lighting and clean sound.',
        outputs: ['4K RAW / Log footage', 'Multi-track audio', 'Redundant backups'],
      },
      {
        n: '05',
        t: 'Post-production',
        window: 'Day 3 – Week 8',
        d: 'Editorial cut, sound design, motion graphics and cinematic color grading with structured review rounds.',
        outputs: ['Editorial cut', 'Final color grade', 'Audio mix & motion'],
      },
      {
        n: '06',
        t: 'Delivery',
        window: '4 days – 10 weeks total',
        d: 'Primary masters plus 16:9, 9:16 and 4:5 cutdowns ready for broadcast and paid media.',
        outputs: ['4K ProRes / H.264 master', 'Social cutdowns', 'Archived project'],
      },
    ],
    faqKicker: 'FAQ',
    faqTitle: 'Everything clear before we roll.',
    faqSide: 'Have a concrete brief? Configure your project in under a minute.',
    faqs: [
      {
        q: 'Where are you based and do you travel?',
        a: 'I am based in Barcelona and travel regularly across Spain, Europe and Latin America, scaling with trusted local crew as needed.',
      },
      {
        q: 'How much does a corporate video or campaign cost?',
        a: 'Projects are quoted based on shoot days, crew and post-production—starting from €350 for focused pieces up to full multi-deliverable campaigns.',
      },
      {
        q: 'What is the typical delivery timeline?',
        a: 'Depending on complexity and scope, delivery ranges from 4 days for agile event edits up to 10 weeks for documentaries and full campaigns.',
      },
      {
        q: 'Do you collaborate with agencies and production houses?',
        a: 'Yes. I integrate as a freelance director, DOP, editor or motion/graphic designer for national and international agencies and production companies.',
      },
    ],
    ctaBtn: 'Configure a quote',
  },
  ca: {
    kicker: 'Serveis · Producció integral',
    titleLead: 'De la idea al màster final.',
    titleMuted: 'Direcció, càmera, fotografia i postproducció sota un mateix estàndard.',
    subtitle:
      'Producció audiovisual, fotografia comercial i disseny gràfic des de Barcelona per a marques, agències i productores.',
    timelineBadge: 'Entregues habituals: 4 dies a 10 setmanes segons abast',
    inquireLabel: 'Configurar aquest servei',
    items: [
      {
        t: 'Producció Audiovisual',
        tag: 'Flagship · 4K Cinema',
        d: 'Preproducció, rodatge i postproducció integral amb direcció cinematogràfica, il·luminació controlada i so directe.',
      },
      {
        t: 'Publicitat & Brand Films',
        tag: 'Campanyes',
        d: 'Espots, peces hero i pel·lícules de marca dissenyades per connectar emocionalment i generar resultats.',
      },
      {
        t: 'Contingut per a Xarxes',
        tag: 'Vertical 9:16',
        d: 'Peces optimitzades per a Meta, TikTok i YouTube Shorts amb estètica cinematogràfica.',
      },
      {
        t: 'Documentals',
        tag: 'Narrativa real',
        d: 'Històries humanes i institucionals rodades amb sensibilitat, rigor documental i ritme editorial.',
      },
      {
        t: 'Esdeveniments Internacionals',
        tag: 'ISE · Light + Building',
        d: 'Cobertura àgil de congressos, fires tecnològiques i activacions globals amb entregues ràpides.',
      },
      {
        t: 'Fotografia Comercial',
        tag: 'Producte & Retrat',
        d: 'Fotografia fixa, il·luminació d’estudi i retrat editorial per a campanyes i catàlegs.',
      },
      {
        t: 'Vídeo Corporatiu',
        tag: 'B2B & Tech',
        d: 'Culture films, presentacions executives i peces corporatives per a empreses internacionals.',
      },
      {
        t: 'Color Grading',
        tag: 'DaVinci Resolve',
        d: 'Etalonatge cinematogràfic que defineix atmosfera, textura i coherència visual.',
      },
      {
        t: 'Motion Graphics',
        tag: '2D & Gràfica',
        d: 'Disseny en moviment, titulació i sistemes gràfics que reforcen la identitat.',
      },
    ],
    processKicker: 'Mètode de producció',
    processTitle: 'Sis fases. Zero fricció.',
    processSub:
      'Selecciona cada etapa per explorar entregables i terminis habituals des del brief inicial fins als màsters finals.',
    deliverablesLabel: 'Entregables clau',
    steps: [
      {
        n: '01',
        t: 'Discovery',
        window: 'Dia 1 – 2',
        d: 'Alineem objectius, audiència, canals de distribució i KPIs.',
        outputs: ['Brief validat', 'Abast i pressupost', 'Calendari mestre'],
      },
      {
        n: '02',
        t: 'Concepte',
        window: 'Dia 2 – 7',
        d: 'Tractament visual, guió tècnic i direcció estètica abans del rodatge.',
        outputs: ['Tractament creatiu', 'Guió / escaleta', 'Moodboard òptic'],
      },
      {
        n: '03',
        t: 'Preproducció',
        window: 'Setmana 1 – 3',
        d: 'Localitzacions, càsting, òptica, il·luminació, permisos i pla de rodatge.',
        outputs: ['Pla de rodatge', 'Llista tècnica', 'Logística i permisos'],
      },
      {
        n: '04',
        t: 'Rodatge',
        window: '1 – 5 jornades',
        d: 'Direcció i captura a set amb monitoratge calibrat, il·luminació i so net.',
        outputs: ['Material RAW / Log 4K', 'So multipista', 'Còpia redundant'],
      },
      {
        n: '05',
        t: 'Postproducció',
        window: 'Dia 3 – Setmana 8',
        d: 'Muntatge narratiu, disseny sonor, motion graphics i color grading cinematogràfic.',
        outputs: ['Tall d’edició', 'Color Grading final', 'Mescla d’àudio i gràfica'],
      },
      {
        n: '06',
        t: 'Delivery',
        window: '4 dies – 10 setmanes total',
        d: 'Màsters principals i adaptacions 16:9, 9:16 i 4:5 a punt per a emissió.',
        outputs: ['Màster 4K ProRes / H.264', 'Adaptacions socials', 'Arxiu protegit'],
      },
    ],
    faqKicker: 'Preguntes freqüents',
    faqTitle: 'Tot clar abans de rodar.',
    faqSide: 'Tens un brief concret? Configura’l en menys d’un minut.',
    faqs: [
      {
        q: 'On estàs establert i viatges per a projectes?',
        a: 'Estic establert a Barcelona i viatjo regularment per Espanya, Europa i Llatinoamèrica amb equips locals segons el projecte.',
      },
      {
        q: 'Quant costa un vídeo corporatiu o una campanya?',
        a: 'Cada projecte es pressuposta a mida segons jornades de rodatge i postproducció, des de 350 € fins a campanyes integrals.',
      },
      {
        q: 'Quin és el termini habitual d’entrega?',
        a: 'Depèn de la complexitat i l’abast del projecte: entre 4 dies i 10 setmanes.',
      },
      {
        q: 'Col·labores amb agències creatives i productores?',
        a: 'Sí. M’integro com a director, realitzador, DOP, editor o dissenyador freelance per a agències i productores.',
      },
    ],
    ctaBtn: 'Configurar pressupost',
  },
}

export default function ServicesPage() {
  const [locale] = usePortfolioLocale()
  const [activeStep, setActiveStep] = useState(0)
  const [openFaq, setOpenFaq] = useState(0)
  const t = COPY[locale] || COPY.es
  const currentStep = t.steps[activeStep] || t.steps[0]

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#07080C] text-[#F5F5F7]">
      <SiteHeader />

      <main className="flex-1">
        {/* Band 1: Asymmetric Apple Pro Editorial Hero + Asymmetric 12-col Bento */}
        <section className="mx-auto max-w-[1240px] px-5 pb-24 pt-28 md:px-10 md:pt-36">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#EC9731]">
              {t.kicker}
            </p>
            <h1 className="mt-3 text-[clamp(2.4rem,5.4vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.038em] text-[#FFFFFF]">
              {t.titleLead}{' '}
              <span className="text-[#86868B]">{t.titleMuted}</span>
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <p className="max-w-[58ch] text-[16px] leading-[1.6] text-[#A1A1A6] md:text-[18px]">
                {t.subtitle}
              </p>
              <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-1.5 text-[12px] font-medium text-[#F5F5F7]">
                {t.timelineBadge}
              </span>
            </div>
          </motion.div>

          {/* Asymmetric 12-Column Apple Bento Grid */}
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            {t.items.map((item, idx) => {
              const spanClass = BENTO_SPANS[idx] || 'lg:col-span-4'
              const isWide =
                spanClass.includes('col-span-7') || spanClass.includes('col-span-8')

              return (
                <motion.div
                  key={item.t}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.48,
                    delay: (idx % 3) * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`apple-card group flex flex-col justify-between rounded-3xl p-7 md:p-8 ${spanClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-num text-[12px] font-bold text-[#EC9731]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="rounded-full border border-white/[0.09] bg-white/[0.04] px-3 py-0.5 text-[11px] font-medium text-[#86868B]">
                        {item.tag}
                      </span>
                    </div>
                    <h2
                      className={`mt-6 font-bold leading-[1.12] tracking-[-0.025em] text-[#FFFFFF] ${
                        isWide ? 'text-[24px] md:text-[28px]' : 'text-[20px] md:text-[22px]'
                      }`}
                    >
                      {item.t}
                    </h2>
                    <p className="mt-3 max-w-[54ch] text-[14px] leading-[1.68] text-[#A1A1A6] md:text-[15px]">
                      {item.d}
                    </p>
                  </div>

                  <div className="mt-7 pt-2">
                    <Link
                      href={`/contact?type=${encodeURIComponent(item.t)}`}
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#F5F5F7]/75 group-hover:text-[#EC9731]"
                    >
                      <span>{t.inquireLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Band 2: Stark Apple Light Section (#F5F5F7) — Interactive Sticky 6-Stage Explorer */}
        <section className="bg-[#F5F5F7] py-24 text-[#1D1D1F] md:py-32">
          <div className="mx-auto max-w-[1240px] px-5 md:px-10">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              {/* Left Sticky Stage Inspector */}
              <div className="lg:sticky lg:top-24 lg:col-span-5">
                <p className="text-[12px] font-bold tracking-[0.06em] text-[#223488]">
                  {t.processKicker}
                </p>
                <h2 className="mt-2 text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.05] tracking-[-0.032em] text-[#1D1D1F]">
                  {t.processTitle}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#6E6E73]">
                  {t.processSub}
                </p>

                {/* Active Stage Detail Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.n}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-8 rounded-3xl border border-black/[0.06] bg-white p-7 shadow-[0_18px_40px_-15px_rgba(0,0,0,0.07)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num text-[32px] font-bold leading-none tracking-[-0.03em] text-[#223488]">
                        {currentStep.n}
                      </span>
                      <span className="rounded-full bg-[#F5F5F7] px-3 py-1 font-mono-num text-[11px] font-semibold text-[#1D1D1F]">
                        {currentStep.window}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[22px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                      {currentStep.t}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.65] text-[#515154]">
                      {currentStep.d}
                    </p>
                    <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#86868B]">
                      {t.deliverablesLabel}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {currentStep.outputs.map((out) => (
                        <span
                          key={out}
                          className="rounded-full border border-black/[0.08] bg-[#F5F5F7] px-3 py-1 text-[12px] font-semibold text-[#1D1D1F]"
                        >
                          {out}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Interactive Stepper List */}
              <div className="space-y-3 lg:col-span-7">
                {t.steps.map((step, idx) => {
                  const active = activeStep === idx
                  return (
                    <button
                      key={step.n}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      onMouseEnter={() => setActiveStep(idx)}
                      className={`w-full rounded-3xl border p-6 text-left transition-all active:scale-[0.99] md:p-7 ${
                        active
                          ? 'border-[#223488]/30 bg-white shadow-[0_14px_34px_-12px_rgba(34,52,136,0.14)]'
                          : 'border-black/[0.05] bg-white/60 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-mono-num text-[13px] font-bold ${
                              active ? 'text-[#EC9731]' : 'text-[#86868B]'
                            }`}
                          >
                            {step.n}
                          </span>
                          <h3 className="text-[19px] font-bold tracking-[-0.02em] text-[#1D1D1F] md:text-[21px]">
                            {step.t}
                          </h3>
                        </div>
                        <span className="font-mono-num text-[11px] font-semibold text-[#6E6E73]">
                          {step.window}
                        </span>
                      </div>
                      <p className="mt-2 pl-9 text-[14px] leading-[1.6] text-[#6E6E73]">
                        {step.d}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Band 3: Asymmetric Split FAQ & Direct Configurator CTA */}
        <section className="mx-auto max-w-[1240px] px-5 py-24 md:px-10 md:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#EC9731]">
                {t.faqKicker}
              </p>
              <h2 className="mt-2 text-[clamp(2rem,3.8vw,3rem)] font-bold leading-[1.06] tracking-[-0.032em] text-white">
                {t.faqTitle}
              </h2>
              <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-[#86868B]">
                {t.faqSide}
              </p>
              <div className="mt-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#EC9731] px-7 py-3.5 text-[13px] font-bold text-black hover:bg-[#f5a74a] active:scale-[0.97]"
                >
                  {t.ctaBtn}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-white/[0.1] border-y border-white/[0.1] lg:col-span-7">
              {t.faqs.map((faq, i) => {
                const isOpen = openFaq === i
                return (
                  <div key={faq.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="text-[16px] font-semibold tracking-[-0.015em] text-[#F5F5F7] md:text-[18px]">
                        {faq.q}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.07] text-white">
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-[#EC9731]" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden pt-3 text-[15px] leading-[1.7] text-[#A1A1A6]"
                        >
                          {faq.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
