import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'

/* ============================================================
   EVI-Smart — FAQ (#faq, Lumière)
   Handles the recurring B2B objections before the Contact CTA.
   Answers stick to verified facts (datasheet + attestation) —
   no LCD screen, no 4G (per client).
   ============================================================ */

type QA = { q: string; a: string }

const FAQS: QA[] = [
  {
    q: 'Quelles puissances de recharge proposez-vous ?',
    a: 'La borne EVI-Smart existe en 7,4 kW, 11 kW et 22 kW (monophasé 1P+N jusqu’au triphasé 3P+N). On choisit avec vous la puissance adaptée à vos véhicules et à votre installation électrique.',
  },
  {
    q: 'Où peut-on installer la borne ?',
    a: 'Trois montages : murale (au mur d’un parking ou d’un local), sur pied (îlot autonome) ou intégrée à un candélabre pour l’espace public. La même borne s’adapte à chaque environnement.',
  },
  {
    q: 'Quels véhicules sont compatibles ?',
    a: 'Tous les véhicules électriques du marché : socle de prise Type 2 (mode 3), ainsi que Combo et CHAdeMO selon la configuration. Conforme à la norme IEC 61851-1 / -22.',
  },
  {
    q: 'La borne résiste-t-elle à l’extérieur ?',
    a: 'Oui. Indice IP54 (poussière et projections d’eau) et IK10 (anti-chocs), température de fonctionnement de −30 à 50 °C. Pensée pour le climat marocain, du littoral aux zones d’altitude (jusqu’à 2000 m).',
  },
  {
    q: 'Assurez-vous l’installation et la supervision ?',
    a: 'Oui — de l’étude à la mise en service par nos équipes, puis la supervision à distance (identification RFID, communication Modbus RS485) et la maintenance. Vous avez un seul interlocuteur.',
  },
  {
    q: 'Quelle est la garantie ?',
    a: 'La borne est garantie 2 ans. Elle est conçue et fabriquée à 100% au Maroc (Green Energy Park, Benguerir) et certifiée Bureau Veritas / LCIE — attestation N° 169514-757285-B.',
  },
  {
    q: 'Quels sont les délais et le prix ?',
    a: 'Cela dépend de votre projet (nombre de bornes, puissance, montage, installation). Le plus simple : demandez un devis, on revient vers vous avec un chiffrage clair et un délai.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section
      id="faq"
      data-theme="light"
      className="border-t border-line bg-bg px-6 py-24 sm:px-12 sm:py-32 lg:px-[120px]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        {/* heading */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted"
          >
            Questions fréquentes
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 font-serif text-4xl leading-[1.1] text-fg sm:text-5xl"
          >
            Tout ce qu’il faut <span className="italic text-fg-muted">savoir</span>.
          </motion.h2>
          <p className="mt-6 max-w-sm leading-relaxed text-fg-muted">
            Une question qui n’est pas ici ?{' '}
            <Link to="/devis" className="font-medium text-fg underline decoration-lime decoration-2 underline-offset-4">
              Parlons-en
            </Link>
            .
          </p>
        </div>

        {/* accordion */}
        <div className="divide-y divide-line border-y border-line">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className={`text-base font-medium transition-colors sm:text-lg ${isOpen ? 'text-fg' : 'text-fg/80'}`}>
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen ? 'rotate-45 border-lime bg-lime text-ink' : 'border-line text-fg-muted'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 leading-relaxed text-fg-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
