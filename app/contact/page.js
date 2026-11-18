'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SiteHeader from '@/components/portfolio/site-header'
import SiteFooter from '@/components/portfolio/site-footer'
import { usePortfolioLocale } from '@/components/portfolio/locale-context'
import { trackEvent } from '@/lib/analytics'

const COPY = {
  es: {
    section: 'PRODUCCIÓN AUDIOVISUAL · FOTOGRAFÍA · DISEÑO',
    region: 'BARCELONA, ESPAÑA & WORLDWIDE',
    direct: 'CONTACTO DIRECTO',
    formHeading: 'CONSULTA DE PROYECTO',
    name: 'Nombre',
    email: 'Email',
    message: 'Cuéntame sobre tu proyecto',
    send: 'Enviar mensaje',
    sending: 'Enviando...',
    success: 'Mensaje enviado. Te responderé en menos de 24 horas.',
    error: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por email.',
  },
  en: {
    section: 'AUDIOVISUAL PRODUCTION · PHOTOGRAPHY · DESIGN',
    region: 'BARCELONA, SPAIN & WORLDWIDE',
    direct: 'DIRECT CONTACT',
    formHeading: 'PROJECT INQUIRY',
    name: 'Name',
    email: 'Email',
    message: 'Tell me about your project',
    send: 'Send message',
    sending: 'Sending...',
    success: 'Message sent. I will reply within 24 hours.',
    error: 'Could not send message. Please try again or reach out via email.',
  },
  ca: {
    section: 'PRODUCCIÓ AUDIOVISUAL · FOTOGRAFIA · DISSENY',
    region: 'BARCELONA, ESPANYA & WORLDWIDE',
    direct: 'CONTACTE DIRECTE',
    formHeading: 'CONSULTA DE PROJECTE',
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
    <div className="flex min-h-screen flex-col text-white">
      <SiteHeader />

      {/* Centered ultra-minimal directory matching Alejandro H. Madrid /contact in ATLA palette */}
      <main className="mx-auto w-full max-w-[640px] flex-1 px-6 pb-24 pt-32 md:pt-36">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#EC9731]">
          {t.section}
        </p>

        <div className="mt-8 border-b border-[#314595]/45 pb-4">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/50">{t.region}</p>
          <h1 className="mt-2 font-editorial italic text-3xl text-white md:text-4xl">
            Jared Durón Studio
          </h1>
        </div>

        {/* Direct Email & WhatsApp blocks */}
        <div className="divide-y divide-[#314595]/40 border-b border-[#314595]/40">
          <div className="py-6">
            <p className="text-[13px] font-semibold text-white">Jared Durón</p>
            <a
              href="mailto:jaredmisaelduron@gmail.com"
              className="mt-1.5 inline-block font-editorial italic text-xl text-[#EC9731] transition-colors hover:text-white md:text-2xl"
            >
              jaredmisaelduron@gmail.com
            </a>
            <p className="mt-2 font-mono-num text-[12px] text-white/55">+34 637 43 42 35</p>
          </div>

          <div className="py-6">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/45">{t.direct}</p>
            <a
              href="https://wa.me/34637434235?text=Hola%20Jared%2C%20me%20interesa%20trabajar%20contigo"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'contact_page' })}
              className="mt-2 inline-flex items-center gap-2 font-editorial italic text-lg text-[#EC9731] transition-colors hover:text-white"
            >
              WhatsApp · +34 637 43 42 35
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Minimal hairline contact form */}
        <form onSubmit={onSubmit} className="mt-12 space-y-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#EC9731]">
            {t.formHeading}
          </p>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="block text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
                {t.name} *
              </label>
              <input
                id="c-name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full border-b border-[#314595]/65 bg-transparent py-2.5 text-sm text-white outline-none focus:border-[#EC9731]"
              />
            </div>
            <div>
              <label htmlFor="c-email" className="block text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
                {t.email} *
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full border-b border-[#314595]/65 bg-transparent py-2.5 text-sm text-white outline-none focus:border-[#EC9731]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="c-message" className="block text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
              {t.message} *
            </label>
            <textarea
              id="c-message"
              required
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full resize-none border-b border-[#314595]/65 bg-transparent py-2.5 text-sm text-white outline-none focus:border-[#EC9731]"
            />
          </div>

          {status.text && (
            <p className={`text-xs ${status.type === 'success' ? 'text-[#EC9731]' : 'text-red-400'}`}>
              {status.text}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 bg-[#EC9731] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#090E21] transition-colors hover:bg-[#f6ab4f] disabled:opacity-50"
          >
            {loading ? t.sending : t.send}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </form>
      </main>

      <SiteFooter />
    </div>
  )
}
