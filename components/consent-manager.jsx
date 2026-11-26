'use client'

import { useEffect, useState } from 'react'
import Script from 'next/script'
import { CONSENT_OPEN_EVENT } from '@/lib/consent'
import { useConsent } from '@/hooks/use-consent'

const COPY = {
  es: {
    short: 'Usamos cookies esenciales y opcionales para analítica y contenido externo.',
    configure: 'Configurar',
    hide: 'Ocultar',
    necessary: 'Necesarias',
    analytics: 'Analítica (GA4)',
    external: 'Contenido externo',
    reject: 'Solo esenciales',
    save: 'Guardar',
    accept: 'Aceptar',
  },
  en: {
    short: 'We use essential cookies and optional analytics / external content.',
    configure: 'Settings',
    hide: 'Hide',
    necessary: 'Necessary',
    analytics: 'Analytics (GA4)',
    external: 'External content',
    reject: 'Essential only',
    save: 'Save',
    accept: 'Accept',
  },
  ca: {
    short: 'Fem servir cookies essencials i opcionals per a analítica i contingut extern.',
    configure: 'Configurar',
    hide: 'Amagar',
    necessary: 'Necessàries',
    analytics: 'Analítica (GA4)',
    external: 'Contingut extern',
    reject: 'Només essencials',
    save: 'Desar',
    accept: 'Acceptar',
  },
}

function GoogleAnalytics({ enabled }) {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  if (!enabled || !measurementId) return null

  const safeId = JSON.stringify(measurementId)
  return (
    <>
      <Script
        id="google-analytics"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-config" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config',${safeId},{anonymize_ip:true});`}
      </Script>
    </>
  )
}

export default function ConsentManager() {
  const { consent, ready, save } = useConsent()
  const [locale, setLocale] = useState('es')
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [draft, setDraft] = useState({ analytics: false, external: false })

  useEffect(() => {
    const updateLocale = (event) => {
      const nextLocale = event?.detail || window.localStorage.getItem('locale') || 'es'
      setLocale(COPY[nextLocale] ? nextLocale : 'es')
    }
    updateLocale()
    window.addEventListener('portfolio:locale-change', updateLocale)
    return () => window.removeEventListener('portfolio:locale-change', updateLocale)
  }, [])

  useEffect(() => {
    if (!ready) return
    setDraft({ analytics: consent?.analytics === true, external: consent?.external === true })
    if (!consent) setOpen(true)
  }, [consent, ready])

  useEffect(() => {
    const showPreferences = () => {
      setDraft({ analytics: consent?.analytics === true, external: consent?.external === true })
      setExpanded(true)
      setOpen(true)
    }
    window.addEventListener(CONSENT_OPEN_EVENT, showPreferences)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, showPreferences)
  }, [consent])

  const choose = (value) => {
    save({ necessary: true, ...value })
    setOpen(false)
    setExpanded(false)
  }

  const copy = COPY[locale]
  return (
    <>
      <GoogleAnalytics enabled={consent?.analytics === true} />
      {ready && open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Privacy preferences"
          className="fixed bottom-4 left-1/2 z-[110] w-[calc(100%-24px)] max-w-2xl -translate-x-1/2 rounded-2xl border border-white/15 bg-[#0B1022]/95 px-5 py-3 text-white shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] leading-snug text-white/75">{copy.short}</p>

            <div className="flex shrink-0 flex-wrap items-center gap-2 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="px-2 py-1 text-white/55 hover:text-white"
              >
                {expanded ? copy.hide : copy.configure}
              </button>
              <button
                type="button"
                onClick={() => choose({ analytics: false, external: false })}
                className="rounded-full border border-white/15 px-3.5 py-1.5 text-white/80 hover:border-white/40 hover:text-white"
              >
                {copy.reject}
              </button>
              {expanded ? (
                <button
                  type="button"
                  onClick={() => choose(draft)}
                  className="rounded-full bg-[#EC9731] px-4 py-1.5 text-black hover:bg-[#f6ab4f]"
                >
                  {copy.save}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => choose({ analytics: true, external: true })}
                  className="rounded-full bg-white px-4 py-1.5 text-black hover:bg-[#EC9731]"
                >
                  {copy.accept}
                </button>
              )}
            </div>
          </div>

          {expanded && (
            <div className="mt-3 grid gap-2 border-t border-white/10 pt-3 text-[12px] sm:grid-cols-3">
              <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-white/50">
                <span>{copy.necessary}</span>
                <input type="checkbox" checked disabled className="accent-[#EC9731]" />
              </label>
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-white/85 hover:border-white/25">
                <span>{copy.analytics}</span>
                <input
                  type="checkbox"
                  checked={draft.analytics}
                  onChange={(e) => setDraft({ ...draft, analytics: e.target.checked })}
                  className="accent-[#EC9731]"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-white/85 hover:border-white/25">
                <span>{copy.external}</span>
                <input
                  type="checkbox"
                  checked={draft.external}
                  onChange={(e) => setDraft({ ...draft, external: e.target.checked })}
                  className="accent-[#EC9731]"
                />
              </label>
            </div>
          )}
        </div>
      )}
    </>
  )
}
