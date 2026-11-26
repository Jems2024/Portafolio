'use client'

import Link from 'next/link'
import { SOCIAL_LINKS } from '@/lib/social-links'
import { openConsentPreferences } from '@/lib/consent'
import { usePortfolioLocale } from './locale-context'

export default function SiteFooter() {
  const [locale] = usePortfolioLocale()
  const contactLabel = locale === 'en' ? 'Contact' : locale === 'ca' ? 'Contacte' : 'Contacto'
  const privacyLabel = locale === 'en' ? 'Privacy' : locale === 'ca' ? 'Privacitat' : 'Privacidad'

  return (
    <footer className="border-t border-white/[0.08] bg-[#000000] px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 text-[12px] text-[#86868B] sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="me noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              {social.name}
            </a>
          ))}
          <Link href="/contact" className="transition-colors hover:text-white">
            {contactLabel}
          </Link>
          <button
            type="button"
            onClick={openConsentPreferences}
            className="transition-colors hover:text-white"
          >
            {privacyLabel}
          </button>
        </div>
        <div className="text-[11px] tracking-[0.04em] text-[#86868B]">
          © {new Date().getFullYear()} Jared Durón · Barcelona
        </div>
      </div>
    </footer>
  )
}
