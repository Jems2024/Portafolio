'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function PhotoLightbox({
  images = [],
  currentIndex = -1,
  projectTitle = '',
  onClose,
  onSelect,
}) {
  const isOpen = currentIndex >= 0 && currentIndex < images.length
  const currentImage = isOpen ? images[currentIndex] : null

  const onPrev = () => {
    if (!images.length) return
    onSelect((currentIndex - 1 + images.length) % images.length)
  }

  const onNext = () => {
    if (!images.length) return
    onSelect((currentIndex + 1) % images.length)
  }

  useEffect(() => {
    if (!isOpen) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  })

  return (
    <AnimatePresence>
      {isOpen && currentImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[130] flex flex-col bg-[#040404]/97 backdrop-blur-2xl"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} — ${currentIndex + 1} / ${images.length}`}
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4 md:px-10"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="font-mono-num text-[11px] uppercase tracking-[0.22em] text-white/50">
                {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
              <span className="truncate font-editorial italic text-lg text-white/90 md:text-xl">
                {projectTitle}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar galería"
              className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/75 hover:border-white/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Stage */}
          <div className="relative flex flex-1 items-center justify-center px-4 py-6 md:px-16">
            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onPrev()
                }}
                aria-label="Imagen anterior"
                className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center border border-white/15 bg-black/60 text-white/80 hover:border-[#F5C518]/60 hover:text-[#F5C518] md:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={currentImage}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[66vh] w-full max-w-6xl md:h-[72vh]"
            >
              <Image
                src={currentImage}
                alt={`${projectTitle} — ${currentIndex + 1}`}
                fill
                sizes="100vw"
                quality={95}
                priority
                className="object-contain"
              />
            </motion.div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onNext()
                }}
                aria-label="Siguiente imagen"
                className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center border border-white/15 bg-black/60 text-white/80 hover:border-[#F5C518]/60 hover:text-[#F5C518] md:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="border-t border-white/[0.08] px-5 py-3.5 md:px-10"
            >
              <div className="no-scrollbar mx-auto flex max-w-4xl items-center justify-start gap-2 overflow-x-auto md:justify-center">
                {images.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => onSelect(idx)}
                    aria-label={`Ver imagen ${idx + 1}`}
                    className={`relative h-12 w-16 shrink-0 overflow-hidden border transition-all ${
                      idx === currentIndex
                        ? 'border-[#F5C518] opacity-100'
                        : 'border-white/10 opacity-40 hover:opacity-80'
                    }`}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="80px"
                      quality={75}
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
