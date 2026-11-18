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
    <footer className="border-t border-[#314595]/35 bg-[#070B1A]/90 px-6 py-8 md:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 text-[10px] font-medium uppercase tracking-[0.22em] text-white/50 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="me noopener noreferrer"
              className="transition-colors hover:text-[#EC9731]"
            >
              {social.name}
            </a>
          ))}
          <Link href="/contact" className="transition-colors hover:text-[#EC9731]">
            {contactLabel}
          </Link>
          <button
            type="button"
            onClick={openConsentPreferences}
            className="uppercase transition-colors hover:text-[#EC9731]"
          >
            {privacyLabel}
          </button>
        </div>
        <div className="text-white/40">FILMMAKER · BARCELONA · SPAIN</div>
      </div>
    </footer>
  )
}
