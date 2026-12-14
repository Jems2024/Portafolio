'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  RotateCcw,
} from 'lucide-react'
import SiteHeader from '@/components/portfolio/site-header'
import SiteFooter from '@/components/portfolio/site-footer'
import { usePortfolioLocale } from '@/components/portfolio/locale-context'
import { trackEvent } from '@/lib/analytics'

const COPY = {
  es: {
    section: 'Contacto · Barcelona & Worldwide',
    titleLead: 'Hablemos de tu proyecto.',
    titleMuted: 'Respuesta directa en menos de 24 horas.',
    sub: 'Configura los parámetros clave de tu producción o escríbeme directamente por correo o WhatsApp.',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado',
    locationLabel: 'Base operativa',
    locationVal: 'Barcelona, España · Disponible para viajar',
    step1: '01 · Tipo de proyecto',
    types: [
      'Producción Audiovisual',
      'Publicidad & Brand Films',
      'Documentales',
      'Eventos Internacionales',
      'Fotografía Comercial',
      'Diseño / Motion Graphics',
    ],
    step2: '02 · Presupuesto orientativo',
    budgets: ['Desde 350 €', '1.000 € – 3.000 €', '3.000 € – 8.000 €', '+8.000 €', 'A definir'],
    step3: '03 · Plazo estimado',
    timelines: ['4 – 10 días', '2 – 4 semanas', '1 – 2 meses', 'Flexible'],
    step4: '04 · Tus datos y brief',
    name: 'Nombre completo',
    email: 'Correo electrónico',
    company: 'Empresa o agencia (opcional)',
    phone: 'Teléfono / WhatsApp (opcional)',
    message: 'Cuéntame objetivo, fechas o referencias del proyecto',
    send: 'Enviar consulta',
    sending: 'Enviando a Jared...',
    successTitle: 'Consulta recibida correctamente.',
    successBody:
      'Tu brief ha sido enviado directamente a jaredmisaelduron@gmail.com. Revisaré los detalles y te responderé personalmente en menos de 24 horas.',
    resetBtn: 'Enviar otra consulta',
    error: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente por email.',
  },
  en: {
    section: 'Contact · Barcelona & Worldwide',
    titleLead: "Let's build your project.",
    titleMuted: 'Direct reply within 24 hours.',
    sub: 'Configure the core parameters of your production or reach out directly via email or WhatsApp.',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    locationLabel: 'Base of operations',
    locationVal: 'Barcelona, Spain · Available worldwide',
    step1: '01 · Project type',
    types: [
      'Audiovisual Production',
      'Commercials & Brand Films',
      'Documentaries',
      'International Events',
      'Commercial Photography',
      'Design / Motion Graphics',
    ],
    step2: '02 · Estimated budget',
    budgets: ['From €350', '€1,000 – €3,000', '€3,000 – €8,000', '€8,000+', 'To be defined'],
    step3: '03 · Target timeline',
    timelines: ['4 – 10 days', '2 – 4 weeks', '1 – 2 months', 'Flexible'],
    step4: '04 · Contact & brief',
    name: 'Full name',
    email: 'Email address',
    company: 'Company or agency (optional)',
    phone: 'Phone / WhatsApp (optional)',
    message: 'Share goals, shoot dates or visual references',
    send: 'Send inquiry',
    sending: 'Sending to Jared...',
    successTitle: 'Inquiry delivered.',
    successBody:
      'Your brief was sent directly to jaredmisaelduron@gmail.com. I will review the details and reply personally within 24 hours.',
    resetBtn: 'Send another inquiry',
    error: 'Could not send message. Please try again or reach out directly via email.',
  },
  ca: {
    section: 'Contacte · Barcelona & Worldwide',
    titleLead: 'Parlem del teu projecte.',
    titleMuted: 'Resposta directa en menys de 24 hores.',
    sub: 'Configura els paràmetres clau de la teva producció o escriu-me directament per correu o WhatsApp.',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiat',
    locationLabel: 'Base operativa',
    locationVal: 'Barcelona, Espanya · Disponible per viatjar',
    step1: '01 · Tipus de projecte',
    types: [
      'Producció Audiovisual',
      'Publicitat & Brand Films',
      'Documentals',
      'Esdeveniments Internacionals',
      'Fotografia Comercial',
      'Disseny / Motion Graphics',
    ],
    step2: '02 · Pressupost orientatiu',
    budgets: ['Des de 350 €', '1.000 € – 3.000 €', '3.000 € – 8.000 €', '+8.000 €', 'A definir'],
    step3: '03 · Termini estimat',
    timelines: ['4 – 10 dies', '2 – 4 setmanes', '1 – 2 mesos', 'Flexible'],
    step4: '04 · Dades i brief',
    name: 'Nom complet',
    email: 'Correu electrònic',
    company: 'Empresa o agència (opcional)',
    phone: 'Telèfon / WhatsApp (opcional)',
    message: 'Explica’m objectiu, dates o referències del projecte',
    send: 'Enviar consulta',
    sending: 'Enviant a Jared...',
    successTitle: 'Consulta rebuda correctament.',
    successBody:
      'El teu brief s’ha enviat directament a jaredmisaelduron@gmail.com. Revisaré els detalls i et respondré personalment en menys de 24 hores.',
    resetBtn: 'Enviar una altra consulta',
    error: 'No s’ha pogut enviar el missatge. Torna-ho a intentar o escriu-me per email.',
  },
}

const INITIAL_FORM = {
  name: '',
  email: '',
  company: '',
  phone: '',
  projectType: '',
  budget: '',
  timeline: '',
  message: '',
  _honey: '',
}

export default function ContactPage() {
  const [locale] = usePortfolioLocale()
  const [form, setForm] = useState(INITIAL_FORM)
  const [status, setStatus] = useState({ type: null, text: '' })
  const [submittedSnap, setSubmittedSnap] = useState(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const t = COPY[locale] || COPY.es

  // Read optional ?type=... preselection from /services without breaking SSG
  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const preselected = params.get('type')
    if (preselected) {
      setForm((prev) => ({ ...prev, projectType: preselected }))
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('jaredmisaelduron@gmail.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback noop
    }
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: null, text: '' })
    try {
      const payload = {
        ...form,
        projectType: form.projectType || t.types[0],
        locale,
      }
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.detail || data.error || t.error)
      trackEvent('contact_submit', {
        status: 'success',
        transport: data.transport || 'api',
      })
      setSubmittedSnap(payload)
      setStatus({ type: 'success', text: t.successTitle })
      setForm(INITIAL_FORM)
    } catch (err) {
      trackEvent('contact_submit', { status: 'error' })
      setStatus({ type: 'error', text: err.message || t.error })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#07080C] text-[#F5F5F7]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1240px] flex-1 px-5 pb-24 pt-28 md:px-10 md:pt-36">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column (5 cols): Editorial Headline + Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-24 lg:col-span-5"
          >
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#EC9731]">
              {t.section}
            </p>
            <h1 className="mt-2.5 text-[clamp(2.35rem,4.8vw,3.9rem)] font-bold leading-[1.03] tracking-[-0.038em] text-[#FFFFFF]">
              {t.titleLead}{' '}
              <span className="block text-[#86868B]">{t.titleMuted}</span>
            </h1>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.65] text-[#A1A1A6] md:text-[16px]">
              {t.sub}
            </p>

            {/* Stacked Asymmetric Direct Channel Cards */}
            <div className="mt-9 space-y-3.5">
              <div className="apple-card flex items-center justify-between gap-3 rounded-3xl p-5">
                <a
                  href="mailto:jaredmisaelduron@gmail.com"
                  className="flex min-w-0 items-center gap-3.5 group"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#314595]/35 text-[#EC9731]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#86868B]">
                      Email
                    </p>
                    <p className="truncate text-[14px] font-bold text-[#F5F5F7] group-hover:text-[#EC9731]">
                      jaredmisaelduron@gmail.com
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.05] px-3 py-1.5 text-[11px] font-semibold text-[#F5F5F7] hover:border-[#EC9731]/50 hover:text-[#EC9731] active:scale-[0.96]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#EC9731]" />
                      <span>{t.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>{t.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href="https://wa.me/34637434235?text=Hola%20Jared%2C%20me%20interesa%20trabajar%20contigo"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'contact_page' })}
                className="apple-card group flex items-center justify-between gap-4 rounded-3xl p-5 active:scale-[0.99]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#314595]/35 text-[#EC9731]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#86868B]">
                      WhatsApp Directo
                    </p>
                    <p className="font-mono-num text-[14px] font-bold text-[#F5F5F7] group-hover:text-[#EC9731]">
                      +34 637 43 42 35
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#86868B] group-hover:text-[#EC9731]" />
              </a>

              <div className="apple-card flex items-center gap-3.5 rounded-3xl p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#314595]/35 text-[#EC9731]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#86868B]">
                    {t.locationLabel}
                  </p>
                  <p className="text-[14px] font-semibold text-[#F5F5F7]">{t.locationVal}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (7 cols): Apple Project Configurator Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              {status.type === 'success' && submittedSnap ? (
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="apple-card rounded-3xl p-8 md:p-11"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EC9731] text-black">
                    <Check className="h-6 w-6 stroke-[2.5]" />
                  </span>
                  <h2 className="mt-6 text-[26px] font-bold tracking-[-0.025em] text-white">
                    {t.successTitle}
                  </h2>
                  <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.68] text-[#A1A1A6]">
                    {t.successBody}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-white/[0.08] bg-black/40 p-5 text-[13px] sm:grid-cols-3">
                    <div>
                      <p className="text-[11px] text-[#86868B]">Proyecto</p>
                      <p className="mt-0.5 font-semibold text-[#F5F5F7]">
                        {submittedSnap.projectType}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#86868B]">Presupuesto</p>
                      <p className="mt-0.5 font-semibold text-[#F5F5F7]">
                        {submittedSnap.budget || 'A definir'}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#86868B]">Plazo</p>
                      <p className="mt-0.5 font-semibold text-[#F5F5F7]">
                        {submittedSnap.timeline || 'A definir'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setStatus({ type: null, text: '' })
                      setSubmittedSnap(null)
                    }}
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-[13px] font-semibold text-white hover:bg-white hover:text-black active:scale-[0.97]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t.resetBtn}</span>
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  className="apple-card rounded-3xl p-7 md:p-10"
                >
                  {/* Hidden anti-spam honeypot */}
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form._honey}
                    onChange={(e) => setForm({ ...form, _honey: e.target.value })}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* 01 Project Type Pills */}
                  <div>
                    <p className="text-[12px] font-bold tracking-[0.04em] text-[#F5F5F7]">
                      {t.step1}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {t.types.map((type) => {
                        const selected =
                          form.projectType === type ||
                          (!form.projectType && type === t.types[0])
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setForm({ ...form, projectType: type })}
                            className={`rounded-full border px-4 py-2 text-[12px] font-semibold transition-all active:scale-[0.97] ${
                              selected
                                ? 'border-[#F5F5F7] bg-[#F5F5F7] text-[#07080C]'
                                : 'border-white/[0.11] bg-white/[0.03] text-[#D2D2D7] hover:border-white/30 hover:text-white'
                            }`}
                          >
                            {type}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* 02 Estimated Budget Pills */}
                  <div className="mt-7">
                    <p className="text-[12px] font-bold tracking-[0.04em] text-[#F5F5F7]">
                      {t.step2}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {t.budgets.map((b) => {
                        const selected = form.budget === b
                        return (
                          <button
                            key={b}
                            type="button"
                            onClick={() =>
                              setForm({ ...form, budget: selected ? '' : b })
                            }
                            className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-all active:scale-[0.97] ${
                              selected
                                ? 'border-[#EC9731] bg-[#EC9731] text-black'
                                : 'border-white/[0.11] bg-white/[0.03] text-[#A1A1A6] hover:border-white/30 hover:text-white'
                            }`}
                          >
                            {b}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* 03 Timeline Pills */}
                  <div className="mt-7">
                    <p className="text-[12px] font-bold tracking-[0.04em] text-[#F5F5F7]">
                      {t.step3}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {t.timelines.map((tl) => {
                        const selected = form.timeline === tl
                        return (
                          <button
                            key={tl}
                            type="button"
                            onClick={() =>
                              setForm({ ...form, timeline: selected ? '' : tl })
                            }
                            className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-all active:scale-[0.97] ${
                              selected
                                ? 'border-[#EC9731] bg-[#EC9731] text-black'
                                : 'border-white/[0.11] bg-white/[0.03] text-[#A1A1A6] hover:border-white/30 hover:text-white'
                            }`}
                          >
                            {tl}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* 04 Inputs */}
                  <div className="mt-8 border-t border-white/[0.08] pt-7">
                    <p className="text-[12px] font-bold tracking-[0.04em] text-[#F5F5F7]">
                      {t.step4}
                    </p>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div className="apple-field-group rounded-2xl border border-white/[0.11] bg-[#060810] px-4 py-2.5 transition-all">
                        <label
                          htmlFor="c-name"
                          className="block text-[11px] font-semibold text-[#86868B]"
                        >
                          {t.name} *
                        </label>
                        <input
                          id="c-name"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="mt-1 w-full bg-transparent text-[15px] text-white outline-none"
                        />
                      </div>

                      <div className="apple-field-group rounded-2xl border border-white/[0.11] bg-[#060810] px-4 py-2.5 transition-all">
                        <label
                          htmlFor="c-email"
                          className="block text-[11px] font-semibold text-[#86868B]"
                        >
                          {t.email} *
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="mt-1 w-full bg-transparent text-[15px] text-white outline-none"
                        />
                      </div>

                      <div className="apple-field-group rounded-2xl border border-white/[0.11] bg-[#060810] px-4 py-2.5 transition-all">
                        <label
                          htmlFor="c-company"
                          className="block text-[11px] font-semibold text-[#86868B]"
                        >
                          {t.company}
                        </label>
                        <input
                          id="c-company"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className="mt-1 w-full bg-transparent text-[15px] text-white outline-none"
                        />
                      </div>

                      <div className="apple-field-group rounded-2xl border border-white/[0.11] bg-[#060810] px-4 py-2.5 transition-all">
                        <label
                          htmlFor="c-phone"
                          className="block text-[11px] font-semibold text-[#86868B]"
                        >
                          {t.phone}
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="mt-1 w-full bg-transparent text-[15px] text-white outline-none"
                        />
                      </div>
                    </div>

                    <div className="apple-field-group mt-4 rounded-2xl border border-white/[0.11] bg-[#060810] px-4 py-3 transition-all">
                      <label
                        htmlFor="c-message"
                        className="block text-[11px] font-semibold text-[#86868B]"
                      >
                        {t.message} *
                      </label>
                      <textarea
                        id="c-message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="mt-1.5 w-full resize-none bg-transparent text-[15px] leading-relaxed text-white outline-none"
                      />
                    </div>
                  </div>

                  {status.type === 'error' && status.text && (
                    <div
                      role="alert"
                      className="mt-4 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[13px] font-medium text-red-300"
                    >
                      {status.text}
                    </div>
                  )}

                  <div className="mt-7 flex items-center justify-end">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-2 rounded-full bg-[#EC9731] px-8 py-3.5 text-[13px] font-bold text-black hover:bg-[#f5a74a] active:scale-[0.97] disabled:opacity-55"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>{t.sending}</span>
                        </>
                      ) : (
                        <>
                          <span>{t.send}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
