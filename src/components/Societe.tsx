import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useReducedMotion, animate, type Variants } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

/* ============================================================
   EVI-Smart — Société (#societe, Lumière)
   Stats section inspired by the layout the client picked:
   LEFT  = typewriter heading + intro + animated-counter stats
           + company note (conformity now lives in #certifications)
   RIGHT = company video shown THROUGH the "EVI-Smart" wordmark
   Light editorial band — breaks the dark Hero → 3D rhythm.
   Copy/facts sourced from info/info.txt.
   ============================================================ */

/* Landscape company video shown THROUGH the "EVI-Smart" wordmark
   (Hemi Head). A light overlay covers the video everywhere except the
   letters, so the word reads as video-filled type on the light stage. */
function VideoWordmark() {
  const [fontReady, setFontReady] = useState(false)
  useEffect(() => {
    let alive = true
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    fonts?.ready?.then(() => {
      if (alive) setFontReady(true)
    })
    return () => {
      alive = false
    }
  }, [])

  return (
    <div className="relative aspect-video w-full overflow-hidden">
      <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover">
        <source src="/societe.mp4" type="video/mp4" />
      </video>
      {/* light overlay with the wordmark knocked out → video shows in the letters */}
      <svg
        key={fontReady ? 'ready' : 'init'}
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 160 90"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="EVI-Smart"
      >
        <defs>
          <mask id="evi-word-mask">
            <rect width="160" height="90" fill="white" />
            <text
              x="80"
              y="54"
              textAnchor="middle"
              fontFamily="'Hemi Head', 'Instrument Serif', serif"
              fontStyle="italic"
              fontWeight="700"
              fontSize="30"
              fill="black"
            >
              EVI-Smart
            </text>
          </mask>
        </defs>
        <rect width="160" height="90" fill="#fafaf7" mask="url(#evi-word-mask)" />
      </svg>
    </div>
  )
}

/* ---- Count-up on scroll into view (instant when reduced-motion) ---- */
function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
}: {
  value: number
  suffix?: string
  prefix?: string
  decimals?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!inView || !ref.current) return
    const fmt = (v: number) =>
      prefix + (decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString('fr-FR')) + suffix

    if (reduce) {
      ref.current.textContent = fmt(value)
      return
    }
    const controls = animate(0, value, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate(v) {
        if (ref.current) ref.current.textContent = fmt(v)
      },
    })
    return () => controls.stop()
  }, [inView, value, suffix, prefix, decimals, reduce])

  return <span ref={ref}>{prefix}0{suffix}</span>
}

/* ---- Character-by-character reveal on scroll into view ---- */
function Typewriter({
  text,
  delay = 0,
  speed = 0.015,
  className = '',
}: {
  text: string
  delay?: number
  speed?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10px' })
  const reduce = useReducedMotion()

  if (reduce) return <span className={className}>{text}</span>

  return (
    <motion.span
      ref={ref}
      aria-label={text}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 1 },
        visible: { opacity: 1, transition: { staggerChildren: speed, delayChildren: delay } },
      }}
      className={className}
    >
      {text.split('').map((c, i) => (
        <motion.span key={i} aria-hidden variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
          {c}
        </motion.span>
      ))}
    </motion.span>
  )
}

const STATS = [
  { node: <AnimatedCounter value={100} suffix="%" />, label: 'Conçue & fabriquée au Maroc' },
  { node: <AnimatedCounter value={500} />, label: 'Bornes / an' },
  { node: <AnimatedCounter value={2} />, label: 'Ans de garantie' },
  { node: <AnimatedCounter value={22} suffix=" kW" />, label: 'Puissance maximale' },
  { node: <AnimatedCounter value={6} />, label: "Secteurs d’usage" },
]

const containerV: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
}
const itemV: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function Societe() {
  return (
    <section
      id="societe"
      data-theme="light"
      className="w-full overflow-hidden border-t border-line bg-bg-soft px-6 py-24 text-fg sm:px-12 sm:py-32 lg:px-[120px]"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="flex flex-col items-stretch gap-16 lg:flex-row lg:gap-[120px]">
          {/* LEFT — info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerV}
            className="flex flex-1 flex-col justify-start"
          >
            <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted">
              La société
            </p>

            <h2 className="mb-6 max-w-xl text-[clamp(1.6rem,4vw,3.25rem)] font-medium leading-[1.1] tracking-tight">
              <Typewriter text="Conçue, fabriquée et " delay={0} speed={0.012} />
              <span className="font-serif font-normal italic text-fg-muted">
                <Typewriter text="certifiée au Maroc." delay={0.3} speed={0.012} />
              </span>
            </h2>

            <p className="mb-14 max-w-lg text-base font-light leading-relaxed text-fg-muted md:text-lg">
              <Typewriter
                text="EVI-Smart conçoit et fabrique ses bornes de recharge intelligentes pour véhicules électriques — une production locale, pensée pour les parkings, entreprises, stations-service, supermarchés et l’espace public."
                delay={0.1}
                speed={0.008}
              />
            </p>

            {/* stats */}
            <motion.div
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
              }}
              className="grid grid-cols-2 gap-8 md:grid-cols-[max-content_max-content] md:gap-x-16 lg:gap-x-24"
            >
              {STATS.map((s) => (
                <motion.div key={s.label} variants={itemV} className="flex flex-col">
                  <span className="mb-3 font-serif text-4xl tracking-tight md:text-5xl lg:text-[56px]">
                    {s.node}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-fg-muted md:text-xs">
                    {s.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* company note — conformity details now live in #certifications */}
            <motion.div variants={itemV} className="mt-14 max-w-xl border-l-2 border-lime pl-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-fg-muted">
                Une marque de Green Energy Park
              </p>
              <p className="mt-3 text-base font-light leading-relaxed text-fg-muted">
                Née à Benguerir, EVI-Smart porte une ambition simple : rendre la recharge
                électrique accessible, fiable et 100% marocaine. De la conception à la
                fabrication, chaque borne est imaginée et assemblée localement — pour
                accompagner la mobilité électrique du Maroc et de l’Afrique.
              </p>
              <Link
                to="/produit"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-fg-muted"
              >
                Découvrir le produit
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>

          {/* RIGHT — landscape video shown through the "EVI-Smart" wordmark */}
          <div className="flex shrink-0 items-center justify-center lg:w-1/2 lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-full max-w-[560px] lg:max-w-none"
            >
              <VideoWordmark />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
