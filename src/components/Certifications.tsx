import { motion, type Variants } from 'motion/react'
import {
  ShieldCheck,
  Award,
  FileCheck,
  BadgeCheck,
  Factory,
  Building2,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react'

/* ============================================================
   EVI-Smart — Certifications / Conformité (#certifications, Lumière)
   Trust band built from the real attestation (Bureau Veritas /
   LCIE, IEC 61851-1/-22, N° 169514-757285-B). Links to the PDF.
   ============================================================ */

type Cert = { icon: LucideIcon; title: string; sub: string }

const CERTS: Cert[] = [
  { icon: ShieldCheck, title: 'Bureau Veritas', sub: 'Organisme de contrôle' },
  { icon: Award, title: 'LCIE', sub: 'Laboratoire certificateur' },
  { icon: BadgeCheck, title: 'IEC 61851-1 / -22', sub: 'Norme de recharge VE' },
  { icon: FileCheck, title: 'Attestation N° 169514-757285-B', sub: 'Conformité produit' },
  { icon: Factory, title: '100% Marocain', sub: 'Conçue & fabriquée au Maroc' },
  { icon: Building2, title: 'Green Energy Park', sub: 'Benguerir, Maroc' },
]

const gridV: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
}
const cardV: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      data-theme="light"
      className="border-t border-line bg-bg-soft px-6 py-24 sm:px-12 sm:py-32 lg:px-[120px]"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted"
            >
              Conformité
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="mt-4 max-w-2xl font-serif text-4xl leading-[1.1] text-fg sm:text-5xl"
            >
              Certifiée, testée, <span className="italic text-fg-muted">conforme</span>.
            </motion.h2>
          </div>

          <motion.a
            href="/docs/certificate.pdf"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-bg px-6 py-3 text-sm font-semibold text-fg transition-all duration-300 hover:border-lime hover:scale-[1.03]"
          >
            Voir l’attestation
            <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={gridV}
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {CERTS.map((c) => {
            const Icon = c.icon
            return (
              <motion.div
                key={c.title}
                variants={cardV}
                className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-bg p-5 text-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/15">
                  <Icon className="h-6 w-6" style={{ color: 'var(--color-ink)' }} />
                </span>
                <div>
                  <p className="text-xs font-semibold leading-tight text-fg">{c.title}</p>
                  <p className="mt-1 text-[11px] leading-tight text-fg-muted">{c.sub}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
