import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, Check, Crown } from 'lucide-react'

/* ============================================================
   EVI-Smart — Devis configurator engine
   Shared by every devis page. Each page passes a `config` that
   tailors the copy, keywords and defaults; the VIP page sets
   `vip` to unlock the sur-mesure / multi-sites fields.

   ⚠️ PRIX = PLACEHOLDERS (MAD) — à remplacer par la grille réelle.
   ⚠️ Envoi = confirmation locale (pas de backend) — à brancher.
   ============================================================ */

export type DevisConfig = {
  label: string
  title: string
  tagline: string
  keywords: string[]
  defaults: { puissance: string; montage: string; installation: string; maintenance?: string }
  vip?: boolean
}

type Opt = { id: string; label: string; desc?: string; price: number }

const PUISSANCES: Opt[] = [
  { id: '7.4', label: '7,4 kW', desc: 'Recharge lente', price: 9900 },
  { id: '11', label: '11 kW', desc: 'Usage mixte', price: 12900 },
  { id: '22', label: '22 kW', desc: 'Recharge accélérée', price: 16900 },
]
const MONTAGES: Opt[] = [
  { id: 'murale', label: 'Murale', desc: 'Borne seule, au mur', price: 0 },
  { id: 'pied', label: 'Sur pied', desc: 'Borne + support', price: 2500 },
  { id: 'candelabre', label: 'Candélabre', desc: 'Intégrée au lampadaire', price: 3500 },
]
const INSTALLATIONS: Opt[] = [
  { id: 'evi', label: 'Par EVI-Smart', desc: 'Pose + mise en service', price: 3500 },
  { id: 'client', label: 'Par mes soins', desc: 'Je gère l’installation', price: 0 },
]
const MAINTENANCES: Opt[] = [
  { id: 'none', label: 'Aucune', desc: 'Garantie 2 ans standard', price: 0 },
  { id: 'annuelle', label: 'Contrat annuel', desc: 'Supervision + interventions', price: 1200 },
]
const OPTIONS: Opt[] = [
  { id: 'couleur', label: 'Couleur personnalisée', price: 800 },
  { id: 'supervision', label: 'Gestion & supervision (RFID)', price: 1500 },
  { id: 'cable', label: 'Câble T2 attaché', price: 600 },
]

// VIP-only choices (informational — affinent le devis sur-mesure)
const PROJETS = ['Site unique', 'Multi-sites', 'Déploiement national']
const VOLUMES = ['1–5', '6–20', '21–50', '50+']
const SUPERVISIONS = ['Basique', 'Avancé', 'Marque blanche']
const DELAIS = ['Flexible', '< 1 mois', '1–3 mois', '> 3 mois']

const fmt = (n: number) => n.toLocaleString('fr-FR')
const find = (arr: Opt[], id: string) => arr.find((x) => x.id === id) ?? arr[0]

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="mt-10">
      <legend className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-muted">{title}</legend>
      {children}
    </fieldset>
  )
}

function Card({
  active,
  onClick,
  label,
  desc,
  priceText,
}: {
  active: boolean
  onClick: () => void
  label: string
  desc?: string
  priceText: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
        active ? 'border-lime bg-lime/[0.06]' : 'border-line hover:border-fg/25'
      }`}
    >
      <span>
        <span className="block text-sm font-medium text-fg">{label}</span>
        {desc && <span className="mt-0.5 block text-xs text-fg-muted">{desc}</span>}
      </span>
      <span className="shrink-0 text-sm font-medium text-fg-muted">{priceText}</span>
    </button>
  )
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
        active ? 'border-lime bg-lime text-ink' : 'border-line text-fg-muted hover:border-fg/25'
      }`}
    >
      {children}
    </button>
  )
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-fg-muted">{label}</dt>
      <dd className="font-medium text-fg">{value}</dd>
    </div>
  )
}

export default function DevisConfigurator({ config }: { config: DevisConfig }) {
  const [puissance, setPuissance] = useState(config.defaults.puissance)
  const [montage, setMontage] = useState(config.defaults.montage)
  const [installation, setInstallation] = useState(config.defaults.installation)
  const [maintenance, setMaintenance] = useState(config.defaults.maintenance ?? 'none')
  const [opts, setOpts] = useState<string[]>([])
  const [qty, setQty] = useState(1)
  const [lead, setLead] = useState({ nom: '', societe: '', email: '', tel: '', message: '' })
  const [vip, setVip] = useState({ projet: 'Multi-sites', sites: 2, volume: '6–20', supervision: 'Avancé', delai: 'Flexible', branding: false, financement: false })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const toggleOpt = (id: string) =>
    setOpts((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))

  const calc = useMemo(() => {
    const unit =
      find(PUISSANCES, puissance).price +
      find(MONTAGES, montage).price +
      find(INSTALLATIONS, installation).price +
      OPTIONS.filter((x) => opts.includes(x.id)).reduce((s, x) => s + x.price, 0)
    return { unit, oneTime: unit * qty, annual: find(MAINTENANCES, maintenance).price * qty }
  }, [puissance, montage, installation, opts, qty, maintenance])

  if (submitted) {
    return (
      <div className="flex min-h-[100svh] flex-col items-center justify-center bg-bg px-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex h-16 w-16 items-center justify-center rounded-full bg-lime">
          <Check className="h-8 w-8 text-ink" />
        </motion.div>
        <h1 className="mt-8 font-serif text-4xl text-fg sm:text-5xl">Demande envoyée.</h1>
        <p className="mt-4 max-w-md text-fg-muted">
          Merci {lead.nom || ''}. Notre équipe vous recontacte sous 48 h avec un devis détaillé
          pour votre projet « {config.label} ».
        </p>
        <p className="mt-2 text-sm text-fg-muted">
          Estimation indicative : <span className="font-medium text-fg">{fmt(calc.oneTime)} MAD</span>
          {calc.annual > 0 && <> + {fmt(calc.annual)} MAD/an</>}
        </p>
        <Link to="/" className="mt-10 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03]">
          Retour à l’accueil
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="EVI-Smart" className="h-7 w-auto" />
            <span className="font-brand text-xl leading-none text-fg">EVI-Smart</span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-fg-muted transition-colors hover:text-fg">
            <ArrowLeft className="h-4 w-4" /> Retour
          </Link>
        </div>
      </header>

      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="mx-auto max-w-[1200px] px-6 pt-14 pb-28 lg:pb-14">
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted">
          {config.vip && <Crown className="h-4 w-4" style={{ color: 'var(--color-lime)' }} />}
          {config.vip ? 'Devis personnalisé' : `Cas d’usage · ${config.label}`}
        </div>
        <h1 className="mt-3 max-w-2xl font-serif text-4xl leading-[1.1] text-fg sm:text-5xl">{config.title}</h1>
        <p className="mt-4 max-w-xl text-fg-muted">{config.tagline}</p>

        {/* tailored keywords */}
        <div className="mt-6 flex flex-wrap gap-2">
          {config.keywords.map((k) => (
            <span key={k} className="inline-flex items-center gap-2 rounded-full bg-fg/[0.05] px-3.5 py-1.5 text-xs font-medium text-fg">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              {k}
            </span>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
          {/* LEFT */}
          <div>
            {config.vip && (
              <>
                <Group title="Votre projet">
                  <div className="flex flex-wrap gap-2">
                    {PROJETS.map((p) => <Chip key={p} active={vip.projet === p} onClick={() => setVip({ ...vip, projet: p })}>{p}</Chip>)}
                  </div>
                </Group>
                <Group title="Volume de bornes">
                  <div className="flex flex-wrap gap-2">
                    {VOLUMES.map((v) => <Chip key={v} active={vip.volume === v} onClick={() => setVip({ ...vip, volume: v })}>{v}</Chip>)}
                  </div>
                </Group>
                <Group title="Niveau de supervision">
                  <div className="flex flex-wrap gap-2">
                    {SUPERVISIONS.map((s) => <Chip key={s} active={vip.supervision === s} onClick={() => setVip({ ...vip, supervision: s })}>{s}</Chip>)}
                  </div>
                </Group>
                <Group title="Délai souhaité">
                  <div className="flex flex-wrap gap-2">
                    {DELAIS.map((d) => <Chip key={d} active={vip.delai === d} onClick={() => setVip({ ...vip, delai: d })}>{d}</Chip>)}
                  </div>
                </Group>
                <Group title="Accompagnement">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <button type="button" onClick={() => setVip({ ...vip, branding: !vip.branding })} className={`flex items-center justify-between rounded-2xl border p-4 text-sm font-medium text-fg transition-all ${vip.branding ? 'border-lime bg-lime/[0.06]' : 'border-line hover:border-fg/25'}`}>
                      Personnalisation & marque blanche <span className="text-fg-muted">{vip.branding ? '✓' : ''}</span>
                    </button>
                    <button type="button" onClick={() => setVip({ ...vip, financement: !vip.financement })} className={`flex items-center justify-between rounded-2xl border p-4 text-sm font-medium text-fg transition-all ${vip.financement ? 'border-lime bg-lime/[0.06]' : 'border-line hover:border-fg/25'}`}>
                      Financement / leasing <span className="text-fg-muted">{vip.financement ? '✓' : ''}</span>
                    </button>
                  </div>
                </Group>
              </>
            )}

            <Group title="Puissance">
              <div className="grid gap-3 sm:grid-cols-3">
                {PUISSANCES.map((o) => <Card key={o.id} active={puissance === o.id} onClick={() => setPuissance(o.id)} label={o.label} desc={o.desc} priceText={`${fmt(o.price)}`} />)}
              </div>
            </Group>

            <Group title="Montage">
              <div className="grid gap-3 sm:grid-cols-3">
                {MONTAGES.map((o) => <Card key={o.id} active={montage === o.id} onClick={() => setMontage(o.id)} label={o.label} desc={o.desc} priceText={o.price > 0 ? `+${fmt(o.price)}` : 'Inclus'} />)}
              </div>
            </Group>

            <Group title="Installation">
              <div className="grid gap-3 sm:grid-cols-2">
                {INSTALLATIONS.map((o) => <Card key={o.id} active={installation === o.id} onClick={() => setInstallation(o.id)} label={o.label} desc={o.desc} priceText={o.price > 0 ? `+${fmt(o.price)}` : 'Inclus'} />)}
              </div>
            </Group>

            <Group title="Maintenance">
              <div className="grid gap-3 sm:grid-cols-2">
                {MAINTENANCES.map((o) => <Card key={o.id} active={maintenance === o.id} onClick={() => setMaintenance(o.id)} label={o.label} desc={o.desc} priceText={o.price > 0 ? `+${fmt(o.price)}/an` : 'Inclus'} />)}
              </div>
            </Group>

            <Group title="Options">
              <div className="grid gap-3 sm:grid-cols-3">
                {OPTIONS.map((o) => {
                  const active = opts.includes(o.id)
                  return (
                    <button key={o.id} type="button" onClick={() => toggleOpt(o.id)} className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${active ? 'border-lime bg-lime/[0.06]' : 'border-line hover:border-fg/25'}`}>
                      <span className="text-sm font-medium text-fg">{o.label}</span>
                      <span className="shrink-0 text-sm font-medium text-fg-muted">+{fmt(o.price)}</span>
                    </button>
                  )
                })}
              </div>
            </Group>

            <Group title="Quantité">
              <div className="inline-flex items-center gap-4 rounded-2xl border border-line p-2">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-11 w-11 rounded-xl bg-fg/[0.06] text-lg text-fg transition-colors hover:bg-fg/10">−</button>
                <span className="w-8 text-center text-lg font-medium text-fg">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(999, q + 1))} className="h-11 w-11 rounded-xl bg-fg/[0.06] text-lg text-fg transition-colors hover:bg-fg/10">+</button>
              </div>
            </Group>

            <Group title="Vos coordonnées">
              <div className="grid gap-3 sm:grid-cols-2">
                <input required value={lead.nom} onChange={(e) => setLead({ ...lead, nom: e.target.value })} placeholder="Nom complet *" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-lime focus-visible:ring-2 focus-visible:ring-lime" />
                <input value={lead.societe} onChange={(e) => setLead({ ...lead, societe: e.target.value })} placeholder="Société" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-lime focus-visible:ring-2 focus-visible:ring-lime" />
                <input required type="email" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} placeholder="E-mail *" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-lime focus-visible:ring-2 focus-visible:ring-lime" />
                <input required type="tel" value={lead.tel} onChange={(e) => setLead({ ...lead, tel: e.target.value })} placeholder="Téléphone *" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-lime focus-visible:ring-2 focus-visible:ring-lime" />
                <textarea value={lead.message} onChange={(e) => setLead({ ...lead, message: e.target.value })} placeholder="Votre projet (optionnel)" rows={3} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-lime focus-visible:ring-2 focus-visible:ring-lime sm:col-span-2" />
              </div>
            </Group>
          </div>

          {/* RIGHT — live estimate */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className={`rounded-3xl border p-7 ${config.vip ? 'border-lime/40 bg-lime/[0.04]' : 'border-line bg-bg-soft'}`}>
              <h2 className="font-serif text-2xl text-fg">{config.vip ? 'Estimation de départ' : 'Votre estimation'}</h2>
              <p className="mt-1 text-xs text-fg-muted">Projet « {config.label} »</p>

              <dl className="mt-6 space-y-2.5 text-sm">
                <Line label={`Borne ${find(PUISSANCES, puissance).label}`} value={`${fmt(find(PUISSANCES, puissance).price)}`} />
                {find(MONTAGES, montage).price > 0 && <Line label={find(MONTAGES, montage).label} value={`+${fmt(find(MONTAGES, montage).price)}`} />}
                {find(INSTALLATIONS, installation).price > 0 && <Line label="Installation EVI-Smart" value={`+${fmt(find(INSTALLATIONS, installation).price)}`} />}
                {OPTIONS.filter((o) => opts.includes(o.id)).map((o) => <Line key={o.id} label={o.label} value={`+${fmt(o.price)}`} />)}
              </dl>

              <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm text-fg-muted">
                <span>Prix unitaire</span>
                <span className="font-medium text-fg">{fmt(calc.unit)} MAD</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm text-fg-muted">
                <span>Quantité</span>
                <span className="font-medium text-fg">× {qty}</span>
              </div>

              <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
                <span className="text-sm font-medium text-fg">Total estimé</span>
                <span className="font-serif text-3xl text-fg">{fmt(calc.oneTime)} MAD</span>
              </div>
              {calc.annual > 0 && (
                <div className="mt-1 flex items-center justify-between text-sm text-fg-muted">
                  <span>Maintenance</span>
                  <span className="font-medium text-fg">{fmt(calc.annual)} MAD/an</span>
                </div>
              )}

              <p className="mt-4 text-[11px] leading-relaxed text-fg-muted/80">
                Estimation indicative, HT — à confirmer par notre équipe selon votre site.
              </p>

              <button type="submit" className="mt-6 w-full rounded-full bg-ink py-4 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.02]">
                {config.vip ? 'Demander mon devis VIP' : 'Envoyer la demande de devis'}
              </button>
            </div>
          </aside>
        </div>

        {/* mobile sticky bar — keeps price + submit reachable on phones/tablets */}
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur lg:hidden">
          <div className="leading-tight">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-fg-muted">Total estimé</div>
            <div className="font-serif text-xl text-fg">{fmt(calc.oneTime)} MAD</div>
          </div>
          <button type="submit" className="shrink-0 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white">
            {config.vip ? 'Devis VIP' : 'Envoyer'}
          </button>
        </div>
      </form>
    </div>
  )
}
