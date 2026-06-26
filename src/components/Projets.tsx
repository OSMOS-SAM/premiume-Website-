import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, type Variants } from 'motion/react'
import {
  MapPin,
  Sun,
  Zap,
  ShieldCheck,
  Truck,
  GraduationCap,
  Hotel,
  Building2,
  ArrowUpRight,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'

/* ============================================================
   EVI-Smart — Projets / Réalisations (#projets, Lumière)
   Real deployments (photos + data from the client). A grid of
   project cards; clicking one expands an in-place detail panel
   — image gallery + specs + a live map that "rises" into frame
   (multi-site projects show every city). Map = lazy chunk.
   ============================================================ */

const ProjetMap = lazy(() => import('./ProjetMap'))

type Spec = { icon: LucideIcon; label: string }
type MarkerData = { position: [number, number]; label: string; sublabel?: string }
type Projet = {
  id: string
  name: string
  client: string
  cityShort: string
  cityFull: string
  tag: string
  cover: string
  images: string[]
  summary: string
  specs: Spec[]
  position?: [number, number]
  markers?: MarkerData[]
}

const PROJETS: Projet[] = [
  {
    id: 'marchica',
    name: 'Marchica Lagoon Resort',
    client: 'Hôtellerie · Resort',
    cityShort: 'Nador',
    cityFull: 'Nador, Maroc',
    tag: '5 bornes',
    cover: '/projets/marchica-1.jpg',
    images: ['/projets/marchica-1.jpg', '/projets/marchica-2.jpg', '/projets/marchica-3.jpg', '/projets/marchica-4.jpg', '/projets/marchica-5.jpg'],
    summary:
      "Un parc de 5 bornes sur pied installé au resort Marchica Lagoon, à Nador — une recharge supervisée mise à la disposition des clients de l’hôtel, face à la lagune.",
    specs: [
      { icon: Hotel, label: 'Resort hôtelier' },
      { icon: Zap, label: '5 bornes sur pied' },
      { icon: ShieldCheck, label: 'Supervision RFID' },
      { icon: MapPin, label: 'Nador' },
    ],
    position: [35.20675, -2.91468],
  },
  {
    id: 'oncf',
    name: 'ONCF',
    client: 'Gare · Transport ferroviaire',
    cityShort: 'Benguerir',
    cityFull: 'Benguerir, Maroc',
    tag: 'Ombrière PV',
    cover: '/projets/oncf-1.jpg',
    images: ['/projets/oncf-1.jpg', '/projets/oncf-2.jpg', '/projets/oncf-3.jpg', '/projets/oncf-4.jpg', '/projets/oncf-5.jpg'],
    summary:
      "Deux bornes EVI-Smart raccordées à une ombrière photovoltaïque sur le parking de l’ONCF à Benguerir — une recharge alimentée à l’énergie solaire.",
    specs: [
      { icon: Sun, label: 'Ombrière photovoltaïque' },
      { icon: Zap, label: '2 bornes' },
      { icon: ShieldCheck, label: 'Supervision RFID' },
      { icon: MapPin, label: 'Benguerir' },
    ],
    position: [32.245131, -7.958456],
  },
  {
    id: 'sotreg',
    name: 'SOTREG · Groupe OCP',
    client: 'Flotte de transport',
    cityShort: '4 villes',
    cityFull: 'Benguerir · Khouribga · Youssoufia · Laâyoune',
    tag: '14 bornes',
    cover: '/projets/sotreg-1.jpg',
    images: ['/projets/sotreg-1.jpg', '/projets/sotreg-2.jpg', '/projets/sotreg-3.jpg', '/projets/sotreg-4.jpg'],
    summary:
      "14 bornes sur pied déployées pour SOTREG (groupe OCP) sur plusieurs sites — Benguerir, Khouribga, Youssoufia et Laâyoune — pour électrifier la flotte de transport du personnel.",
    specs: [
      { icon: Truck, label: 'Flotte OCP' },
      { icon: Zap, label: '14 bornes + support' },
      { icon: MapPin, label: '4 villes' },
      { icon: ShieldCheck, label: 'Supervision RFID' },
    ],
    markers: [
      { position: [32.21346, -7.92215], label: 'SOTREG — Benguerir' },
      { position: [32.88387, -6.8991], label: 'SOTREG — Khouribga' },
      { position: [32.24876, -8.5209], label: 'SOTREG — Youssoufia' },
    ],
  },
  {
    id: 'um6p',
    name: 'UM6P',
    client: 'Campus universitaire',
    cityShort: 'Benguerir',
    cityFull: 'Université Mohammed VI Polytechnique, Benguerir',
    tag: '4 bornes',
    cover: '/projets/um6p-1.jpg',
    images: ['/projets/um6p-1.jpg', '/projets/um6p-2.jpg', '/projets/um6p-3.jpg', '/projets/um6p-4.jpg', '/projets/um6p-5.jpg'],
    summary:
      "Quatre bornes sur pied installées sur le campus de l’UM6P à Benguerir, sous ombrière — une recharge pour la mobilité électrique du campus.",
    specs: [
      { icon: GraduationCap, label: 'Campus UM6P' },
      { icon: Zap, label: '4 bornes + support' },
      { icon: ShieldCheck, label: 'Supervision RFID' },
      { icon: MapPin, label: 'Benguerir' },
    ],
    position: [32.21712, -7.94202],
  },
  {
    id: 'autres',
    name: 'Autres installations',
    client: 'Entreprises · Sièges · Showroom',
    cityShort: 'Maroc',
    cityFull: 'À travers le Maroc',
    tag: 'iSmart',
    cover: '/projets/autres-1.jpg',
    images: ['/projets/autres-1.jpg', '/projets/autres-2.jpg', '/projets/autres-3.jpg', '/projets/autres-4.jpg'],
    summary:
      "Déploiements EVI-Smart en entreprise, en showroom et sur sites tertiaires — la recharge intelligente au quotidien, pour véhicules et flottes professionnelles.",
    specs: [
      { icon: Building2, label: 'Entreprises & sièges' },
      { icon: Zap, label: 'Bornes iSmart' },
      { icon: ShieldCheck, label: 'Supervision RFID' },
    ],
  },
]

const STATS = [
  { v: '25', l: 'bornes installées' },
  { v: '5', l: 'villes' },
  { v: '100%', l: 'marocain' },
]

const gridV: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
}
const cardV: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Projets() {
  const [openId, setOpenId] = useState<string | null>(null)
  const [activeImg, setActiveImg] = useState(0)

  function toggle(id: string) {
    setActiveImg(0)
    setOpenId((cur) => (cur === id ? null : id))
  }

  const open = PROJETS.find((p) => p.id === openId) ?? null

  return (
    <section
      id="projets"
      data-theme="light"
      className="border-t border-line bg-bg px-6 py-24 sm:px-12 sm:py-32 lg:px-[120px]"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted"
        >
          Réalisations
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-4 max-w-2xl font-serif text-4xl leading-[1.1] text-fg sm:text-5xl"
        >
          Déjà <span className="italic text-fg-muted">sur le terrain</span>.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 max-w-xl leading-relaxed text-fg-muted"
        >
          De l’ONCF à l’UM6P, en passant par le groupe OCP et l’hôtellerie — nos bornes
          sont en service partout au Maroc. Cliquez sur un projet pour le découvrir.
        </motion.p>

        {/* proof stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-10 flex flex-wrap gap-x-12 gap-y-4"
        >
          {STATS.map((s) => (
            <div key={s.l}>
              <span className="font-serif text-4xl text-fg">{s.v}</span>
              <span className="ml-2 text-sm text-fg-muted">{s.l}</span>
            </div>
          ))}
        </motion.div>

        {/* ---- Cards grid ---- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={gridV}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PROJETS.map((p) => (
            <motion.button
              key={p.id}
              type="button"
              variants={cardV}
              onClick={() => toggle(p.id)}
              aria-expanded={openId === p.id}
              className="group relative flex h-72 flex-col justify-end overflow-hidden rounded-3xl border border-line text-left transition-all duration-300 hover:-translate-y-1 hover:border-lime hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.18)]"
            >
              <img
                src={p.cover}
                alt={`${p.name} — ${p.cityFull}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                {p.tag}
              </span>
              <div className="relative p-6">
                <p className="flex items-center gap-1.5 text-xs font-medium text-white/85">
                  <MapPin className="h-3.5 w-3.5" />
                  {p.cityShort}
                </p>
                <h3 className="mt-1 font-serif text-2xl leading-tight text-white">{p.name}</h3>
                <p className="mt-0.5 text-xs text-white/65">{p.client}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-lime-bright">
                  {openId === p.id ? 'Masquer le projet' : 'Voir le projet'}
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform duration-300 ${openId === p.id ? 'rotate-90' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'}`}
                  />
                </span>
              </div>
            </motion.button>
          ))}

          {/* CTA card */}
          <motion.div variants={cardV}>
            <Link
              to="/devis"
              className="group flex h-72 flex-col items-center justify-center gap-3 rounded-3xl border border-line bg-ink p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.3)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/20">
                <Sun className="h-6 w-6 text-lime-bright" />
              </span>
              <h3 className="font-serif text-xl text-white">Votre site ?</h3>
              <p className="text-sm text-white/65">Rejoignez nos références — lancez votre projet.</p>
              <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-lime-bright">
                Demander un devis
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </motion.div>
        </motion.div>

        {/* ---- Expanded detail panel ---- */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key={open.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="mt-6 grid grid-cols-1 gap-8 rounded-3xl border border-line bg-bg-soft p-6 sm:p-8 lg:grid-cols-2">
                {/* Gallery */}
                <div>
                  <div className="overflow-hidden rounded-2xl border border-line">
                    <img
                      src={open.images[activeImg]}
                      alt={`${open.name} — vue ${activeImg + 1}`}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 grid grid-cols-5 gap-2 sm:gap-3">
                    {open.images.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setActiveImg(i)}
                        aria-label={`Voir l’image ${i + 1}`}
                        className={`overflow-hidden rounded-xl border-2 transition-colors ${
                          i === activeImg ? 'border-lime' : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={src} alt="" className="aspect-square w-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Info + map */}
                <div className="flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-medium text-fg-muted">
                        <MapPin className="h-3.5 w-3.5" />
                        {open.cityFull}
                      </p>
                      <h3 className="mt-1 font-serif text-3xl text-fg">{open.name}</h3>
                      <p className="mt-0.5 text-sm text-fg-muted">{open.client}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenId(null)}
                      aria-label="Fermer"
                      className="shrink-0 rounded-full border border-line bg-bg p-2 text-fg-muted transition-colors hover:text-fg"
                    >
                      <ArrowUpRight className="h-4 w-4 rotate-45" />
                    </button>
                  </div>

                  <p className="mt-4 leading-relaxed text-fg-muted">{open.summary}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {open.specs.map((s) => {
                      const Icon = s.icon
                      return (
                        <span
                          key={s.label}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 text-xs font-medium text-fg"
                        >
                          <Icon className="h-3.5 w-3.5" style={{ color: 'var(--color-lime)' }} />
                          {s.label}
                        </span>
                      )
                    })}
                  </div>

                  {(open.position || open.markers) && (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25, duration: 0.5, ease: 'easeOut' }}
                      className="evi-map relative mt-6 h-56 w-full overflow-hidden rounded-2xl border border-line sm:h-64"
                    >
                      <Suspense
                        fallback={
                          <div className="flex h-full items-center justify-center bg-bg text-sm text-fg-muted">
                            Chargement de la carte…
                          </div>
                        }
                      >
                        <ProjetMap
                          position={open.position}
                          markers={open.markers}
                          label={`EVI-Smart — ${open.name}`}
                          sublabel={open.cityShort}
                        />
                      </Suspense>
                    </motion.div>
                  )}

                  <Link
                    to="/devis"
                    className="mt-6 inline-flex items-center justify-center gap-1.5 self-start rounded-full bg-ink px-7 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03]"
                  >
                    Réaliser un projet similaire
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
