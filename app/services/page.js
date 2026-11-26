'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'
import SiteHeader from '@/components/portfolio/site-header'
import SiteFooter from '@/components/portfolio/site-footer'
import { usePortfolioLocale } from '@/components/portfolio/locale-context'

const COPY = {
  es: {
    kicker: 'Servicios · Producción integral',
    title: 'De la idea al máster final.',
    subtitle: 'Producción audiovisual, fotografía comercial y diseño gráfico en Barcelona para marcas, agencias y productoras.',
    items: [
      { t: 'Producción Audiovisual', d: 'Preproducción, rodaje y postproducción integral con un equipo cinematográfico de primer nivel.' },
      { t: 'Publicidad & Brand Films', d: 'Spots, campañas y películas de marca que conectan emocionalmente y generan resultados medibles.' },
      { t: 'Contenido para Redes', d: 'Verticales optimizados para Meta, TikTok y YouTube con lenguaje cinematográfico.' },
      { t: 'Documentales', d: 'Historias humanas contadas con sensibilidad, rigor y ritmo cinematográfico.' },
      { t: 'Eventos Internacionales', d: 'Cobertura audiovisual de conferencias, lanzamientos y activaciones de marca.' },
      { t: 'Fotografía Comercial', d: 'Dirección de fotografía y still photography con estética editorial premium.' },
      { t: 'Vídeo Corporativo', d: 'Recruitment films, culture videos y presentaciones ejecutivas para empresas tecnológicas.' },
      { t: 'Color Grading', d: 'Color cinematográfico que define atmósfera, intención y una identidad visual memorable para cada pieza.' },
      { t: 'Motion Graphics', d: 'Diseño de movimiento, títulos y animación 2D para reforzar la narrativa.' },
    ],
    processKicker: 'Proceso de trabajo',
    processTitle: 'Un método probado.',
    processSub: 'Seis fases claras desde el brief inicial hasta la entrega final en todos los formatos.',
    steps: [
      { n: '01', t: 'Discovery', d: 'Entendemos el brief, los objetivos y la audiencia. Definimos KPI y tono.' },
      { n: '02', t: 'Concepto', d: 'Tratamiento creativo, moodboard, guion y referencias cinematográficas.' },
      { n: '03', t: 'Preproducción', d: 'Casting, locations, equipo, permisos, storyboard y plan de rodaje.' },
      { n: '04', t: 'Rodaje', d: 'Dirección y captura con enfoque cinematográfico. Iluminación, sonido y planos coreografiados.' },
      { n: '05', t: 'Postproducción', d: 'Edición, color grading, sound design, mezcla y motion graphics.' },
      { n: '06', t: 'Delivery', d: 'Másteres para todos los formatos y adaptaciones para cada canal.' },
    ],
    faqKicker: 'Preguntas frecuentes',
    faqTitle: 'Todo claro antes de empezar.',
    faqs: [
      { q: '¿Dónde estás basado y viajas para proyectos?', a: 'Estoy basado en Barcelona y viajo regularmente por España, Europa y proyectos internacionales. Trabajo con equipos locales en cada destino.' },
      { q: '¿Cuánto cuesta un vídeo corporativo o una campaña?', a: 'Cada proyecto se cotiza según brief, días de rodaje, equipo y postproducción. Podemos empezar desde 350€ para piezas sencillas y crecer hasta donde la creatividad y el alcance del cliente quieran llegar.' },
      { q: '¿Cuál es el plazo de entrega habitual?', a: 'El plazo de entrega depende de la complejidad y alcance del proyecto, ajustándose habitualmente desde 4 días hasta 10 semanas.' },
      { q: '¿Trabajas con agencias y productoras?', a: 'Sí. Colaboro como director, editor o videografo freelance con agencias creativas y productoras nacionales e internacionales. También asumo dirección creativa y diseño gráfico para campañas integrales.' },
    ],
    ctaTitle: '¿Hablamos de tu próximo proyecto?',
    ctaBtn: 'Solicitar presupuesto',
  },
  en: {
    kicker: 'Services · End-to-end production',
    title: 'From concept to final master.',
    subtitle: 'Audiovisual production, commercial photography and graphic design in Barcelona for brands, agencies and production houses.',
    items: [
      { t: 'Audiovisual Production', d: 'Full pre-production, shoot and post-production with top-tier cinematic equipment.' },
      { t: 'Commercials & Brand Films', d: 'Spots, campaigns and brand films that connect emotionally and drive measurable results.' },
      { t: 'Social Media Content', d: 'Vertical pieces optimized for Meta, TikTok and YouTube with cinematic visual craft.' },
      { t: 'Documentaries', d: 'Human stories told with sensitivity, rigor and cinematic pacing.' },
      { t: 'International Events', d: 'Audiovisual coverage for trade shows, launches and brand activations.' },
      { t: 'Commercial Photography', d: 'Still photography and studio lighting with an editorial aesthetic.' },
      { t: 'Corporate Video', d: 'Recruitment films, culture videos and executive presentations for modern companies.' },
      { t: 'Color Grading', d: 'Cinematic grading that defines atmosphere, intent and a memorable visual identity.' },
      { t: 'Motion Graphics', d: 'Motion design, titles and 2D animation to elevate storytelling.' },
    ],
    processKicker: 'Workflow',
    processTitle: 'A proven method.',
    processSub: 'Six clear stages from initial brief to multi-format final delivery.',
    steps: [
      { n: '01', t: 'Discovery', d: 'We align on the brief, goals, audience, KPIs and creative tone.' },
      { n: '02', t: 'Concept', d: 'Creative treatment, moodboard, script and visual references.' },
      { n: '03', t: 'Pre-production', d: 'Casting, locations, crew, permits, storyboard and shooting schedule.' },
      { n: '04', t: 'Production', d: 'Direction and capture with cinematic lighting, sound and choreographed framing.' },
      { n: '05', t: 'Post-production', d: 'Editing, color grading, sound design, mixing and motion graphics.' },
      { n: '06', t: 'Delivery', d: 'Masters across all formats and aspect ratios tailored to each channel.' },
    ],
    faqKicker: 'FAQ',
    faqTitle: 'Clear answers before we roll.',
    faqs: [
      { q: 'Where are you based and do you travel?', a: 'I am based in Barcelona and travel regularly across Spain, Europe and internationally, working with local crews when needed.' },
      { q: 'How much does a corporate video or campaign cost?', a: 'Every project is quoted based on brief, shoot days, gear and post-production, starting from €350 for focused pieces and scaling to full campaigns.' },
      { q: 'What is the typical delivery timeline?', a: 'Delivery depends on project complexity and scope, typically ranging from 4 days to 10 weeks.' },
      { q: 'Do you collaborate with agencies and production houses?', a: 'Yes. I collaborate as a freelance director, editor or videographer with national and international agencies and production companies.' },
    ],
    ctaTitle: 'Ready to discuss your next project?',
    ctaBtn: 'Request a quote',
  },
  ca: {
    kicker: 'Serveis · Producció integral',
    title: 'De la idea al màster final.',
    subtitle: 'Producció audiovisual, fotografia comercial i disseny gràfic a Barcelona per a marques, agències i productores.',
    items: [
      { t: 'Producció Audiovisual', d: 'Preproducció, rodatge i postproducció integral amb equip cinematogràfic de primer nivell.' },
      { t: 'Publicitat & Brand Films', d: 'Espots, campanyes i pel·lícules de marca que connecten emocionalment i generen resultats.' },
      { t: 'Contingut per a Xarxes', d: 'Peces verticals optimitzades per a Meta, TikTok i YouTube amb llenguatge cinematogràfic.' },
      { t: 'Documentals', d: 'Històries humanes explicades amb sensibilitat, rigor i ritme cinematogràfic.' },
      { t: 'Esdeveniments Internacionals', d: 'Cobertura audiovisual de fires, llançaments i activacions de marca.' },
      { t: 'Fotografia Comercial', d: 'Fotografia de producte, retrat i il·luminació amb estètica editorial.' },
      { t: 'Vídeo Corporatiu', d: 'Recruitment films, culture videos i presentacions executives per a empreses.' },
      { t: 'Color Grading', d: 'Color cinematogràfic que defineix atmosfera, intenció i identitat visual.' },
      { t: 'Motion Graphics', d: 'Disseny de moviment, títols i animació 2D per reforçar la narrativa.' },
    ],
    processKicker: 'Procés de treball',
    processTitle: 'Un mètode provat.',
    processSub: 'Sis fases clares des del brief inicial fins a l’entrega final en tots els formats.',
    steps: [
      { n: '01', t: 'Discovery', d: 'Entenem el brief, els objectius i l’audiència.' },
      { n: '02', t: 'Concepte', d: 'Tractament creatiu, moodboard, guió i referències.' },
      { n: '03', t: 'Preproducció', d: 'Càsting, localitzacions, equip, permisos i pla de rodatge.' },
      { n: '04', t: 'Rodatge', d: 'Direcció i captura cinematogràfica amb il·luminació i so cuidats.' },
      { n: '05', t: 'Postproducció', d: 'Edició, color grading, disseny sonor i motion graphics.' },
      { n: '06', t: 'Delivery', d: 'Màsters per a tots els formats i canals.' },
    ],
    faqKicker: 'Preguntes freqüents',
    faqTitle: 'Tot clar abans de començar.',
    faqs: [
      { q: 'On estàs establert i viatges per a projectes?', a: 'Estic establert a Barcelona i viatjo regularment per Espanya, Europa i projectes internacionals.' },
      { q: 'Quant costa un vídeo corporatiu o una campanya?', a: 'Cada projecte es pressuposta segons brief, dies de rodatge, equip i postproducció, a partir de 350€.' },
      { q: 'Quin és el termini habitual d’entrega?', a: 'Depèn de la complexitat i l’abast del projecte, habitualment entre 4 dies i 10 setmanes.' },
      { q: 'Col·labores amb agències i productores?', a: 'Sí, col·laboro com a director, editor o videògraf freelance amb agències i productores.' },
    ],
    ctaTitle: 'Parlem del teu pròxim projecte?',
    ctaBtn: 'Sol·licitar pressupost',
  },
}

export default function ServicesPage() {
  const [locale] = usePortfolioLocale()
  const [openFaq, setOpenFaq] = useState(0)
  const t = COPY[locale] || COPY.es

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <SiteHeader />

      <main className="flex-1">
        {/* Band 1: Pure Obsidian Hero + Apple Bento Services Grid */}
        <section className="mx-auto max-w-[1200px] px-5 pb-24 pt-28 md:px-10 md:pt-36">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EC9731]">
              {t.kicker}
            </p>
            <h1 className="mt-3 text-[clamp(2.4rem,5.5vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.035em] text-apple-gradient">
              {t.title}
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-[#86868B] md:text-[18px]">
              {t.subtitle}
            </p>
          </motion.div>

          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.items.map((item, idx) => (
              <motion.div
                key={item.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="apple-card flex flex-col justify-between rounded-3xl p-7 hover:-translate-y-1"
              >
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#314595]/40 font-mono-num text-[11px] font-bold text-[#EC9731]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-5 text-[20px] font-bold leading-snug tracking-[-0.02em] text-white">
                    {item.t}
                  </h2>
                  <p className="mt-3 text-[14px] leading-[1.7] text-[#A1A1A6]">
                    {item.d}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Band 2: Apple Signature High-Contrast Light Section (#F5F5F7) for Process */}
        <section className="bg-[#F5F5F7] py-24 text-[#1D1D1F] md:py-28">
          <div className="mx-auto max-w-[1200px] px-5 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="max-w-2xl"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#223488]">
                {t.processKicker}
              </p>
              <h2 className="mt-2 text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F]">
                {t.processTitle}
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#6E6E73]">
                {t.processSub}
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.steps.map((step, idx) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                  className="rounded-3xl bg-white p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="font-mono-num text-[12px] font-bold text-[#EC9731]">{step.n}</span>
                  <h3 className="mt-3 text-[19px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                    {step.t}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#6E6E73]">
                    {step.d}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Band 3: Pure Black FAQ + Apple Pill CTA */}
        <section className="mx-auto max-w-[920px] px-5 py-24 md:px-10 md:py-28">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EC9731]">
              {t.faqKicker}
            </p>
            <h2 className="mt-2 text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold tracking-[-0.03em] text-white">
              {t.faqTitle}
            </h2>
          </div>

          <div className="mt-12 divide-y divide-white/[0.1] border-y border-white/[0.1]">
            {t.faqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[16px] font-semibold tracking-[-0.01em] text-white md:text-[17px]">
                      {faq.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-white">
                      {isOpen ? <Minus className="h-4 w-4 text-[#EC9731]" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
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

          {/* Apple-style centered CTA card */}
          <div className="apple-card mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl p-8 text-center sm:flex-row sm:text-left md:p-10">
            <p className="text-[22px] font-bold tracking-[-0.02em] text-white md:text-[26px]">
              {t.ctaTitle}
            </p>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#EC9731] px-7 py-3.5 text-[13px] font-bold text-black hover:bg-[#f6ab4f]"
            >
              {t.ctaBtn}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
