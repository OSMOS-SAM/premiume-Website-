import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, MonitorSmartphone, Building2, Lightbulb, type LucideIcon } from 'lucide-react'
import Navbar from '../components/Navbar'
import Product3D from '../components/Product3D'
import BorneAnatomy from '../components/BorneAnatomy'
import GuideSecurite from '../components/GuideSecurite'
import Certifications from '../components/Certifications'
import Footer from '../components/Footer'

/* ============================================================
   EVI-Smart — Page Produit (/produit)
   The deep dive: reuses the interactive 3D, adds the full
   technical sheet (datasheet — NO LCD, NO 4G per client), the
   three mounting variants, conformity band and a devis CTA.
   ============================================================ */

type Row = { k: string; v: string }
type SpecGroup = { title: string; rows: Row[] }

const SPEC_GROUPS: SpecGroup[] = [
  {
    title: 'Puissance & charge',
    rows: [
      { k: 'Puissance max', v: '22 kW · 380 VAC / 32 A' },
      { k: 'Auto-adaptable', v: '7 kW · 230 VAC / 32 A' },
      { k: 'Nombre de pôles', v: '3P + N (4P)' },
      { k: 'Connexion véhicule', v: 'Socle Type 2 (mode 3)' },
      { k: 'Points de recharge', v: '1' },
    ],
  },
  {
    title: 'Électrique',
    rows: [
      { k: 'Tension nominale', v: '380…415 V CA · 50/60 Hz' },
      { k: 'Raccordement réseau', v: 'Secteur CA (raccordement permanent)' },
      { k: 'Mise à la terre', v: 'Régime TT' },
      { k: 'Commande', v: '1 bouton Stop / Redémarrage + arrêt d’urgence' },
      { k: 'Classe de protection', v: 'Classe I' },
    ],
  },
  {
    title: 'Pilotage & accès',
    rows: [
      { k: 'Signalisation locale', v: 'LED de statut (selon la couleur)' },
      { k: 'Contrôle d’accès', v: 'Clé de verrouillage' },
      { k: 'Identification badge', v: 'RFID (en option)' },
      { k: 'Supervision', v: 'Modbus RS485' },
    ],
  },
  {
    title: 'Mécanique & environnement',
    rows: [
      { k: 'Dimensions', v: '365 × 365 × 180 mm' },
      { k: 'Poids', v: '7 kg' },
      { k: 'Installation', v: 'Murale ou sur support' },
      { k: 'Conditions d’utilisation', v: 'Intérieur ou extérieur' },
      { k: 'Protection', v: 'IP54 · IK10' },
      { k: 'Température de fonctionnement', v: '−25 … 50 °C' },
      { k: 'Température de stockage', v: '−40 … 85 °C' },
      { k: 'Humidité relative', v: '5 … 95 %' },
      { k: 'Altitude max', v: '2000 m' },
    ],
  },
  {
    title: 'Conformité',
    rows: [
      { k: 'Référence', v: 'ISM-3PM-22-V-F-K' },
      { k: 'Norme', v: 'IEC 61851-1 / -22' },
      { k: 'Certification', v: 'LCIE' },
      { k: 'Attestation', v: 'N° 169514-757285-B' },
      { k: 'Garantie', v: '2 ans' },
    ],
  },
]

// Gamme — les références couvertes par l'attestation de conformité.
type Ref = { ref: string; reseau: string; tension: string; p: string; i: string }
const REFS: Ref[] = [
  { ref: 'ISM-1PM-3.7', reseau: 'Monophasé', tension: '220–240 VAC', p: '3,7 kW', i: '16 A' },
  { ref: 'ISM-1PM-07', reseau: 'Monophasé', tension: '220–240 VAC', p: '7 kW', i: '32 A' },
  { ref: 'ISM-3PM-11', reseau: 'Triphasé', tension: '380–415 VAC', p: '11 kW', i: '16 A' },
  { ref: 'ISM-3PM-22', reseau: 'Triphasé', tension: '380–415 VAC', p: '22 kW', i: '32 A' },
]

type VariantCard = { icon: LucideIcon; name: string; text: string }
const VARIANTS: VariantCard[] = [
  { icon: MonitorSmartphone, name: 'Murale', text: 'Fixée au mur d’un parking ou d’un local — la solution la plus compacte.' },
  { icon: Building2, name: 'Sur pied', text: 'Îlot autonome posé au sol, idéal pour les parkings et stations.' },
  { icon: Lightbulb, name: 'Candélabre', text: 'Intégrée à l’éclairage public, déployable sur la voirie.' },
]

const KEY_CHIPS = ['3,7 – 22 kW', 'Prise Type 2', 'IP54 · IK10', '100% Marocain']

export default function Produit() {
  // Land at the top when arriving on the page.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />

      {/* ---- Header (Lumière) ---- */}
      <section data-theme="light" className="bg-bg px-6 pb-12 pt-32 sm:px-12 sm:pt-40 lg:px-[120px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" />
            Accueil
          </Link>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mt-6 max-w-3xl font-serif text-5xl leading-[1.05] text-fg sm:text-6xl"
          >
            La borne EVI-Smart, <span className="italic text-fg-muted">en détail</span>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="mt-6 max-w-xl leading-relaxed text-fg-muted"
          >
            Une borne de recharge intelligente, conçue et fabriquée au Maroc — pensée
            pour durer, du parking d’entreprise à l’espace public.
          </motion.p>

          <div className="mt-8 flex flex-wrap gap-2">
            {KEY_CHIPS.map((c) => (
              <span key={c} className="rounded-full border border-line bg-bg-soft px-4 py-1.5 text-xs font-medium text-fg">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Interactive 3D (Ombre, reused) ---- */}
      <Product3D />

      {/* ---- Annotated anatomy + LED legend (Lumière) ---- */}
      <BorneAnatomy />

      {/* ---- Full technical sheet (Lumière) ---- */}
      <section data-theme="light" className="border-t border-line bg-bg px-6 py-24 sm:px-12 sm:py-32 lg:px-[120px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted">Fiche technique</p>
          <h2 className="mt-4 font-serif text-4xl leading-[1.1] text-fg sm:text-5xl">
            Caractéristiques <span className="italic text-fg-muted">complètes</span>.
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-2">
            {SPEC_GROUPS.map((g) => (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-lime" style={{ color: 'var(--color-ink)' }}>
                  <span className="border-b-2 border-lime pb-1">{g.title}</span>
                </h3>
                <dl className="mt-5 divide-y divide-line border-t border-line">
                  {g.rows.map((r) => (
                    <div key={r.k} className="flex items-baseline justify-between gap-6 py-3.5">
                      <dt className="text-sm text-fg-muted">{r.k}</dt>
                      <dd className="text-right text-sm font-medium text-fg">{r.v}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            ))}
          </div>

          {/* Gamme — références (attestation de conformité) */}
          <div className="mt-16">
            <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-ink)' }}>
              <span className="border-b-2 border-lime pb-1">Gamme — références</span>
            </h3>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-fg-muted">
                    <th className="py-3 pr-4 font-medium">Référence</th>
                    <th className="py-3 pr-4 font-medium">Réseau</th>
                    <th className="py-3 pr-4 font-medium">Tension</th>
                    <th className="py-3 pr-4 font-medium">Puissance max</th>
                    <th className="py-3 font-medium">Courant max</th>
                  </tr>
                </thead>
                <tbody>
                  {REFS.map((r) => (
                    <tr key={r.ref} className="border-b border-line">
                      <td className="py-3 pr-4 font-semibold text-fg">{r.ref}</td>
                      <td className="py-3 pr-4 text-fg-muted">{r.reseau}</td>
                      <td className="py-3 pr-4 text-fg-muted">{r.tension}</td>
                      <td className="py-3 pr-4 font-medium text-fg">{r.p}</td>
                      <td className="py-3 text-fg-muted">{r.i}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-fg-muted">Socle de prise Type 2 · recharge en mode 3 (courant alternatif).</p>
          </div>
        </div>
      </section>

      {/* ---- Guide d'utilisation + consignes de sécurité (Lumière) ---- */}
      <GuideSecurite />

      {/* ---- Variants (Lumière) ---- */}
      <section data-theme="light" className="border-t border-line bg-bg px-6 py-24 sm:px-12 sm:py-32 lg:px-[120px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted">Montage</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.1] text-fg sm:text-5xl">
            Une borne, <span className="italic text-fg-muted">trois montages</span>.
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {VARIANTS.map((v) => {
              const Icon = v.icon
              return (
                <div key={v.name} className="rounded-3xl border border-line bg-bg p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/15">
                    <Icon className="h-6 w-6" style={{ color: 'var(--color-ink)' }} />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-fg">{v.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{v.text}</p>
                </div>
              )
            })}
          </div>

          {/* CTA row */}
          <div className="mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              to="/devis"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03]"
            >
              Demander un devis
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="/docs/certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-8 py-3.5 text-sm font-semibold text-fg transition-all duration-300 hover:border-lime hover:scale-[1.03]"
            >
              Voir l’attestation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ---- Conformity band (reused) ---- */}
      <Certifications />

      <Footer />
    </>
  )
}
