import { motion, type Variants } from 'motion/react'
import { PhoneCall, ClipboardCheck, HardHat, Activity, type LucideIcon } from 'lucide-react'

/* ============================================================
   EVI-Smart — Process (#process, Ombre stage)
   Reassures the B2B buyer: from first call to live supervision,
   EVI-Smart handles the whole chain. Dark band that breaks the
   light run between Réalisations and Certifications.
   ============================================================ */

type Step = { icon: LucideIcon; n: string; title: string; text: string }

const STEPS: Step[] = [
  {
    icon: PhoneCall,
    n: '01',
    title: 'Prise de contact',
    text: 'Vous nous parlez de votre site et de vos besoins de recharge. On vous rappelle sous 48 h.',
  },
  {
    icon: ClipboardCheck,
    n: '02',
    title: 'Étude & devis',
    text: 'On dimensionne la solution — puissance, nombre de bornes, montage — et on vous chiffre tout, clair.',
  },
  {
    icon: HardHat,
    n: '03',
    title: 'Installation',
    text: 'Nos équipes posent, raccordent et mettent en service vos bornes, murale, sur pied ou candélabre.',
  },
  {
    icon: Activity,
    n: '04',
    title: 'Supervision & garantie',
    text: 'Suivi à distance via RFID / Modbus, maintenance et garantie 2 ans — votre parc reste opérationnel.',
  },
]

const gridV: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const cardV: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Process() {
  return (
    <section
      id="process"
      data-theme="dark"
      className="relative overflow-hidden bg-ink px-6 py-24 text-white sm:px-12 sm:py-32 lg:px-[120px]"
    >
      {/* lime stage glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[60vmin] w-[60vmin] translate-x-1/4 -translate-y-1/4 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(154,202,60,0.12), transparent 62%)' }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55"
        >
          Comment ça marche
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-4 max-w-2xl font-serif text-4xl leading-[1.1] sm:text-5xl"
        >
          De l’idée à la borne, <span className="italic text-lime">on s’occupe de tout</span>.
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={gridV}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STEPS.map((s) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.n}
                variants={cardV}
                className="liquid-glass relative flex h-full flex-col rounded-3xl p-7"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/15">
                    <Icon className="h-6 w-6 text-lime-bright" />
                  </span>
                  <span className="font-serif text-3xl text-white/15">{s.n}</span>
                </div>
                <h3 className="font-serif text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{s.text}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
