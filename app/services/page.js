'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'
import SiteHeader from '@/components/portfolio/site-header'
import SiteFooter from '@/components/portfolio/site-footer'
import { usePortfolioLocale } from '@/components/portfolio/locale-context'

const COPY = {
  es: {
    kicker: 'SERVICIOS · PRODUCCIÓN INTEGRAL',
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
    processKicker: 'PROCESO DE TRABAJO',
    processTitle: 'Un método probado.',
    steps: [
      { n: '01', t: 'Discovery', d: 'Entendemos el brief, los objetivos y la audiencia. Definimos KPI y tono.' },
      { n: '02', t: 'Concepto', d: 'Tratamiento creativo, moodboard, guion y referencias cinematográficas.' },
      { n: '03', t: 'Preproducción', d: 'Casting, locations, equipo, permisos, storyboard y plan de rodaje.' },
      { n: '04', t: 'Rodaje', d: 'Dirección y captura con enfoque cinematográfico. Iluminación, sonido y planos coreografiados.' },
      { n: '05', t: 'Postproducción', d: 'Edición, color grading, sound design, mezcla y motion graphics.' },
      { n: '06', t: 'Delivery', d: 'Másteres para todos los formatos y adaptaciones para cada canal.' },
    ],
    faqKicker: 'PREGUNTAS FRECUENTES',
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
    kicker: 'SERVICES · END-TO-END PRODUCTION',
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
    processKicker: 'WORKFLOW',
    processTitle: 'A proven method.',
    steps: [
      { n: '01', t: 'Discovery', d: 'We align on the brief, goals, audience, KPIs and creative tone.' },
      { n: '02', t: 'Concept', d: 'Creative treatment, moodboard, script and visual references.' },
      { n: '03', t: 'Pre-production', d: 'Casting, locations, crew, permits, storyboard and shooting schedule.' },
      { n: '04', t: 'Production', d: 'Direction and capture with cinematic lighting, sound and choreographed framing.' },
      { n: '05', t: 'Post-production', d: 'Editing, color grading, sound design, mixing and motion graphics.' },
      { n: '06', t: 'Delivery', d: 'Masters across all formats and aspect ratios tailored to each channel.' },
    ],
    faqKicker: 'FAQ',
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
    kicker: 'SERVEIS · PRODUCCIÓ INTEGRAL',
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
    processKicker: 'PROCÉS DE TREBALL',
    processTitle: 'Un mètode provat.',
    steps: [
      { n: '01', t: 'Discovery', d: 'Entenem el brief, els objectius i l’audiència.' },
      { n: '02', t: 'Concepte', d: 'Tractament creatiu, moodboard, guió i referències.' },
      { n: '03', t: 'Preproducció', d: 'Càsting, localitzacions, equip, permisos i pla de rodatge.' },
      { n: '04', t: 'Rodatge', d: 'Direcció i captura cinematogràfica amb il·luminació i so cuidats.' },
      { n: '05', t: 'Postproducció', d: 'Edició, color grading, disseny sonor i motion graphics.' },
      { n: '06', t: 'Delivery', d: 'Màsters per a tots els formats i canals.' },
    ],
    faqKicker: 'PREGUNTES FREQÜENTS',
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
    <div className="flex min-h-screen flex-col text-white">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[920px] flex-1 px-6 pb-24 pt-28 md:pt-36">
        {/* Header */}
        <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#EC9731]">
          {t.kicker}
        </p>
        <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
          {t.title}
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] font-light leading-relaxed text-white/65">
          {t.subtitle}
        </p>

        {/* Services list — minimal hairline rows */}
        <section className="mt-14 divide-y divide-[#314595]/40 border-y border-[#314595]/40">
          {t.items.map((item, idx) => (
            <div
              key={item.t}
              className="group grid grid-cols-1 gap-2 py-6 transition-colors hover:bg-[#223488]/20 md:grid-cols-12 md:items-baseline md:gap-6 md:px-4"
            >
              <span className="font-mono-num text-[11px] font-semibold text-[#EC9731] md:col-span-1">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="text-lg font-bold tracking-tight text-white md:col-span-5">
                {item.t}
              </h2>
              <p className="text-[14px] font-light leading-relaxed text-white/65 md:col-span-6">
                {item.d}
              </p>
            </div>
          ))}
        </section>

        {/* Process */}
        <section className="mt-20">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#EC9731]">
            {t.processKicker}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
            {t.processTitle}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-px bg-[#314595]/35 border border-[#314595]/35 sm:grid-cols-2 lg:grid-cols-3">
            {t.steps.map((step) => (
              <div key={step.n} className="bg-[#0B122B]/90 p-6">
                <span className="font-mono-num text-[11px] font-bold text-[#EC9731]">{step.n}</span>
                <h3 className="mt-2 text-base font-bold text-white">{step.t}</h3>
                <p className="mt-2 text-[13px] font-light leading-relaxed text-white/65">{step.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-20">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#EC9731]">
            {t.faqKicker}
          </p>
          <div className="mt-6 divide-y divide-[#314595]/40 border-y border-[#314595]/40">
            {t.faqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[15px] font-semibold text-white">{faq.q}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#EC9731]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-white/50" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-3 max-w-2xl text-[14px] font-light leading-relaxed text-white/65">
                      {faq.a}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#314595]/40 pt-10">
          <p className="text-xl font-bold text-white md:text-2xl">{t.ctaTitle}</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#EC9731] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#090E21] hover:bg-[#f6ab4f]"
          >
            {t.ctaBtn}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
