import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

/**
 * Hero — Ombre (dark cinematic stage).
 * Video plays in the BACKGROUND behind the headline (layout chosen by user:
 * vidéo en fond, 3D séparée plus bas). Manual fade-loop (RAF) from Prompt A:
 * fade in at start, fade out before end, seamless reset — no `loop` attr.
 */
const FADE = 0.5 // seconds

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onTime = () => {
      if (reduce || !v.duration) {
        v.style.opacity = '1'
        return
      }
      const t = v.currentTime
      const d = v.duration
      let o = 1
      if (t < FADE) o = t / FADE
      else if (t > d - FADE) o = Math.max(0, (d - t) / FADE)
      v.style.opacity = String(o)
    }

    const onEnded = () => {
      v.style.opacity = '0'
      window.setTimeout(() => {
        v.currentTime = 0
        v.play().catch(() => {})
      }, 100)
    }

    v.addEventListener('timeupdate', onTime)
    v.addEventListener('ended', onEnded)
    v.play().catch(() => {})
    return () => {
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('ended', onEnded)
    }
  }, [])

  return (
    <section
      id="accueil"
      data-theme="dark"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-d-bg px-6 text-center text-white"
    >
      {/* Background video */}
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        poster=""
        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Lime radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[85vmin] w-[85vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(154,202,60,0.16), transparent 62%)' }}
      />

      {/* Readability gradient over the video */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-d-bg/70 via-d-bg/30 to-d-bg"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/70"
        >
          Conçue et fabriquée au Maroc · 7,4 – 22 kW
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl bg-gradient-to-b from-white via-white/95 to-white/70 bg-clip-text font-serif text-transparent"
          style={{ fontSize: 'clamp(2.75rem, 6.5vw, 6rem)', lineHeight: 1.04, letterSpacing: '-0.01em' }}
        >
          La recharge électrique,
          <br className="hidden sm:block" /> <span className="italic text-lime">100% marocaine</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="mt-7 max-w-xl leading-relaxed text-white/70"
        >
          Bornes de recharge intelligentes — conçues, fabriquées et certifiées au Maroc.
          Murale, sur pied ou intégrée au candélabre.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#contact"
            className="rounded-full bg-lime px-8 py-3.5 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]"
          >
            Demander un devis
          </a>
          <a
            href="#produit"
            className="group flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-white/80 transition-colors duration-300 hover:text-white"
          >
            Voir la borne en 3D
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
