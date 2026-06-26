import { Link } from 'react-router-dom'
import { motion, type Variants } from 'motion/react'
import {
  SquareParking,
  Building2,
  Truck,
  Fuel,
  ShoppingCart,
  Lightbulb,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'

/* ============================================================
   EVI-Smart — Cas d’usage (#usages, Lumière)
   Light editorial section right after the 3D: lets a B2B visitor
   self-qualify ("is this for me?") by segment, ties each to an
   install variant, and opens the devis path per card.
   (Council pick — converts curiosity into a quote request.)
   ============================================================ */

type Segment = {
  icon: LucideIcon
  name: string
  slug: string
  benefit: string
  variant: string
}

const SEGMENTS: Segment[] = [
  { icon: SquareParking, name: 'Parking', slug: 'parking', benefit: 'Équipez chaque place : recharge supervisée et accès par badge RFID.', variant: 'Sur pied' },
  { icon: Building2, name: 'Bureau', slug: 'bureau', benefit: 'Offrez la recharge à vos collaborateurs — gérée et facturée.', variant: 'Murale' },
  { icon: Truck, name: 'Entreprise', slug: 'entreprise', benefit: 'Votre flotte démarre chargée, chaque matin.', variant: 'Sur pied' },
  { icon: Fuel, name: 'Station-service', slug: 'station-service', benefit: 'Ajoutez une offre de recharge VE, sans gros travaux.', variant: 'Sur pied' },
  { icon: ShoppingCart, name: 'Supermarché', slug: 'supermarche', benefit: 'Vos clients chargent pendant qu’ils font leurs courses.', variant: 'Sur pied' },
  { icon: Lightbulb, name: 'Espace public', slug: 'public', benefit: 'Intégrée au candélabre, déployable sur la voirie.', variant: 'Candélabre' },
]

const gridV: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
}
const cardV: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function CasUsage() {
  return (
    <section id="usages" data-theme="light" className="border-t border-line bg-bg px-6 py-24 sm:px-12 sm:py-32 lg:px-[120px]">
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted"
        >
          Cas d’usage
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-4 max-w-2xl font-serif text-4xl leading-[1.1] text-fg sm:text-5xl"
        >
          Une borne pour <span className="italic text-fg-muted">chaque lieu</span>.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 max-w-xl leading-relaxed text-fg-muted"
        >
          Murale, sur pied ou intégrée au candélabre — EVI-Smart s’adapte à chaque
          environnement, du parking d’entreprise à l’espace public.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={gridV}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SEGMENTS.map((s) => {
            const Icon = s.icon
            return (
              <motion.div key={s.name} variants={cardV} className="h-full">
                <Link
                  to={`/devis/${s.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-line bg-bg-soft p-7 transition-all duration-300 hover:-translate-y-1 hover:border-lime hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/15 transition-colors group-hover:bg-lime/25">
                      <Icon className="h-6 w-6" style={{ color: 'var(--color-ink)' }} />
                    </span>
                    <span className="rounded-full bg-fg/[0.06] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-fg-muted">
                      {s.variant}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-fg">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{s.benefit}</p>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors group-hover:text-lime">
                    Demander un devis
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>

        {/* closing CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-serif text-2xl text-fg sm:text-3xl">
            Un autre besoin ? <span className="italic text-fg-muted">Parlons-en.</span>
          </p>
          <Link
            to="/devis"
            className="shrink-0 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03]"
          >
            Demander un devis personnalisé
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
