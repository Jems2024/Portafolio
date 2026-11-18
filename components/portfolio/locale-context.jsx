'use client'

import { useEffect, useState } from 'react'

export function usePortfolioLocale() {
  const [locale, setLocaleState] = useState('es')

  useEffect(() => {
    const sync = (event) => {
      const next = event?.detail || window.localStorage.getItem('locale') || 'es'
      if (['es', 'en', 'ca'].includes(next)) {
        setLocaleState(next)
        document.documentElement.lang = next
      }
    }
    sync()
    window.addEventListener('portfolio:locale-change', sync)
    return () => window.removeEventListener('portfolio:locale-change', sync)
  }, [])

  const setLocale = (next) => {
    if (!['es', 'en', 'ca'].includes(next)) return
    setLocaleState(next)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('locale', next)
      document.documentElement.lang = next
      window.dispatchEvent(new CustomEvent('portfolio:locale-change', { detail: next }))
    }
  }

  return [locale, setLocale]
}
