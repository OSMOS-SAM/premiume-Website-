import { motion } from 'motion/react'
import { Zap, BatteryCharging, X } from 'lucide-react'

/* ============================================================
   EVI-Smart — Guide d'utilisation + Consignes de sécurité
   (Lumière). Condensed from the official manual: « Démarrage /
   Fin de la charge » and the DANGER pages (à ne pas faire).
   ============================================================ */

const DEMARRER = [
  'Préparez le véhicule, puis appuyez sur le bouton Marche / Arrêt (il clignote en vert).',
  'Raccordez le câble entre le véhicule et la borne — l’ordre de branchement est indifférent.',
  'La charge démarre : le voyant d’état clignote en bleu.',
]

const ARRETER = [
  'La charge s’arrête automatiquement quand la batterie est pleine (voyant bleu). Appuyez sur le bouton Marche / Arrêt.',
  'Le voyant devient rose : le câble peut alors être débranché.',
  'Débranchez le câble côté véhicule et côté borne.',
  'Le voyant repasse au vert (veille). Rangez le câble, ne le laissez pas au sol.',
]

const NE_PAS = [
  'N’ouvrez pas le capot de la borne — aucune pièce n’est réparable par l’utilisateur.',
  'Ne réparez ni ne modifiez le câble de charge.',
  'Ne branchez jamais le câble sur une multiprise ou une rallonge.',
  'Ne lavez pas le véhicule pendant la charge.',
  'Ne chargez pas en présence d’eau, de corrosion ou de corps étrangers.',
  'Ne nettoyez pas au jet sous pression — chiffon doux et sec uniquement.',
]

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="mt-6 space-y-4">
      {items.map((t, i) => (
        <li key={t} className="flex gap-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime text-xs font-bold text-ink">
            {i + 1}
          </span>
          <p className="pt-0.5 text-sm leading-relaxed text-fg-muted">{t}</p>
        </li>
      ))}
    </ol>
  )
}

export default function GuideSecurite() {
  return (
    <section
      data-theme="light"
      className="border-t border-line bg-bg-soft px-6 py-24 sm:px-12 sm:py-32 lg:px-[120px]"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted">Guide d’utilisation</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.1] text-fg sm:text-5xl">
          Simple à utiliser, <span className="italic text-fg-muted">au quotidien</span>.
        </h2>

        {/* how-to: two cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="rounded-3xl border border-line bg-bg p-7 sm:p-9"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/15">
              <Zap className="h-6 w-6" style={{ color: 'var(--color-ink)' }} />
            </span>
            <h3 className="mt-6 font-serif text-2xl text-fg">Démarrer la charge</h3>
            <Steps items={DEMARRER} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="rounded-3xl border border-line bg-bg p-7 sm:p-9"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/15">
              <BatteryCharging className="h-6 w-6" style={{ color: 'var(--color-ink)' }} />
            </span>
            <h3 className="mt-6 font-serif text-2xl text-fg">Terminer la charge</h3>
            <Steps items={ARRETER} />
          </motion.div>
        </div>

        {/* safety: à ne pas faire */}
        <div className="mt-16">
          <h3 className="font-serif text-2xl text-fg sm:text-3xl">
            Consignes de sécurité — <span className="italic text-fg-muted">à ne pas faire</span>.
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {NE_PAS.map((t) => (
              <div key={t} className="flex items-start gap-3.5 rounded-2xl border border-line bg-bg p-4">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e23b3b]/12">
                  <X className="h-4 w-4 text-[#e23b3b]" />
                </span>
                <p className="text-sm leading-relaxed text-fg">{t}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-fg-muted">
            Installation, réparation et maintenance doivent être réalisées par un personnel qualifié uniquement.
            En cas d’anomalie (voyant rouge clignotant), coupez le disjoncteur dédié et contactez votre installateur.
          </p>
        </div>
      </div>
    </section>
  )
}
