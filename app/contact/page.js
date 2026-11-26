'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MessageCircle, MapPin } from 'lucide-react'
import SiteHeader from '@/components/portfolio/site-header'
import SiteFooter from '@/components/portfolio/site-footer'
import { usePortfolioLocale } from '@/components/portfolio/locale-context'
import { trackEvent } from '@/lib/analytics'

const COPY = {
  es: {
    section: 'Contacto',
    title: 'Hablemos de tu proyecto.',
    sub: 'Disponible para producciones audiovisuales, fotografía comercial y diseño en Barcelona, España y proyectos internacionales.',
    locationLabel: 'Ubicación',
    locationVal: 'Barcelona, España · Worldwide',
    formHeading: 'Envía un mensaje directo',
    name: 'Nombre',
    email: 'Email',
    message: 'Cuéntame sobre tu proyecto',
    send: 'Enviar mensaje',
    sending: 'Enviando...',
    success: 'Mensaje enviado. Te responderé en menos de 24 horas.',
    error: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por email.',
  },
  en: {
    section: 'Contact',
    title: "Let's talk about your project.",
    sub: 'Available for audiovisual production, commercial photography and design in Barcelona, Spain and worldwide.',
    locationLabel: 'Location',
    locationVal: 'Barcelona, Spain · Worldwide',
    formHeading: 'Send a direct message',
    name: 'Name',
    email: 'Email',
    message: 'Tell me about your project',
    send: 'Send message',
    sending: 'Sending...',
    success: 'Message sent. I will reply within 24 hours.',
    error: 'Could not send message. Please try again or reach out via email.',
  },
  ca: {
    section: 'Contacte',
    title: 'Parlem del teu projecte.',
    sub: 'Disponible per a produccions audiovisuals, fotografia comercial i disseny a Barcelona, Espanya i projectes internacionals.',
    locationLabel: 'Ubicació',
    locationVal: 'Barcelona, Espanya · Worldwide',
    formHeading: 'Envia un missatge directe',
    name: 'Nom',
    email: 'Email',
    message: 'Explica’m el teu projecte',
    send: 'Enviar missatge',
    sending: 'Enviant...',
    success: 'Missatge enviat. Et respondré en menys de 24 hores.',
    error: 'No s’ha pogut enviar el missatge. Torna-ho a intentar o escriu-me per email.',
  },
}

export default function ContactPage() {
  const [locale] = usePortfolioLocale()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: null, text: '' })
  const [loading, setLoading] = useState(false)

  const t = COPY[locale] || COPY.es

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: null, text: '' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, locale }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.detail || data.error || t.error)
      trackEvent('contact_submit', { status: 'success' })
      setStatus({ type: 'success', text: t.success })
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      trackEvent('contact_submit', { status: 'error' })
      setStatus({ type: 'error', text: err.message || t.error })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1040px] flex-1 px-5 pb-24 pt-28 md:px-10 md:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EC9731]">
            {t.section}
          </p>
          <h1 className="mt-3 text-[clamp(2.4rem,5.5vw,4.2rem)] font-bold leading-[1.04] tracking-[-0.035em] text-apple-gradient">
            {t.title}
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[#86868B] md:text-[18px]">
            {t.sub}
          </p>
        </motion.div>

        {/* 3 Apple Bento Contact Cards */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          <a
            href="mailto:jaredmisaelduron@gmail.com"
            className="apple-card group rounded-3xl p-7 hover:-translate-y-1"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#314595]/40 text-[#EC9731]">
              <Mail className="h-5 w-5" />
            </span>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#86868B]">Email</p>
            <p className="mt-1.5 break-all text-[15px] font-bold text-white group-hover:text-[#EC9731]">
              jaredmisaelduron@gmail.com
            </p>
          </a>

          <a
            href="https://wa.me/34637434235?text=Hola%20Jared%2C%20me%20interesa%20trabajar%20contigo"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'contact_page' })}
            className="apple-card group rounded-3xl p-7 hover:-translate-y-1"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#314595]/40 text-[#EC9731]">
              <MessageCircle className="h-5 w-5" />
            </span>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#86868B]">WhatsApp</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[15px] font-bold text-white group-hover:text-[#EC9731]">
              +34 637 43 42 35
              <ArrowUpRight className="h-4 w-4" />
            </p>
          </a>

          <div className="apple-card rounded-3xl p-7">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#314595]/40 text-[#EC9731]">
              <MapPin className="h-5 w-5" />
            </span>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#86868B]">
              {t.locationLabel}
            </p>
            <p className="mt-1.5 text-[15px] font-bold text-white">
              {t.locationVal}
            </p>
          </div>
        </div>

        {/* Clean Apple-style Form Card */}
        <form onSubmit={onSubmit} className="apple-card mt-8 rounded-3xl p-7 md:p-10">
          <h2 className="text-[20px] font-bold tracking-[-0.02em] text-white">
            {t.formHeading}
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="block text-[12px] font-semibold text-white/70">
                {t.name} *
              </label>
              <input
                id="c-name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-white/[0.12] bg-black/50 px-4 py-3 text-[15px] text-white outline-none focus:border-[#EC9731]"
              />
            </div>
            <div>
              <label htmlFor="c-email" className="block text-[12px] font-semibold text-white/70">
                {t.email} *
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-white/[0.12] bg-black/50 px-4 py-3 text-[15px] text-white outline-none focus:border-[#EC9731]"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="c-message" className="block text-[12px] font-semibold text-white/70">
              {t.message} *
            </label>
            <textarea
              id="c-message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-2 w-full resize-none rounded-2xl border border-white/[0.12] bg-black/50 px-4 py-3 text-[15px] text-white outline-none focus:border-[#EC9731]"
            />
          </div>

          {status.text && (
            <p className={`mt-4 text-sm font-medium ${status.type === 'success' ? 'text-[#EC9731]' : 'text-red-400'}`}>
              {status.text}
            </p>
          )}

          <div className="mt-7 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full bg-[#EC9731] px-7 py-3.5 text-[13px] font-bold text-black hover:bg-[#f6ab4f] disabled:opacity-50"
            >
              {loading ? t.sending : t.send}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </main>

      <SiteFooter />
    </div>
  )
}
