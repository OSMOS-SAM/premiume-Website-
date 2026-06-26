import { useState } from 'react'
import { motion } from 'motion/react'

/* ============================================================
   EVI-Smart — Anatomie de la borne (Lumière)
   An interactive annotated diagram of the borne's front face,
   built as a clean SVG (faithful to the official manual, fig.
   « Description de la borne », A–G). Hovering a hotspot or a
   legend row highlights both. Followed by the status-LED legend
   (« États de la borne », voyant couleurs).
   ============================================================ */

type Hot = { id: string; n: number; label: string; desc: string; x: number; y: number }

// Coordinates are in the SVG viewBox (0 0 400 460).
const HOTS: Hot[] = [
  { id: 't2', n: 1, label: 'Socle de prise Type 2', desc: 'Recharge du véhicule (mode 3), avec volet de protection.', x: 150, y: 250 },
  { id: 'btn', n: 2, label: 'Bouton Marche / Arrêt', desc: 'Démarre et arrête le cycle de charge.', x: 200, y: 300 },
  { id: 'led', n: 3, label: 'Voyant d’état', desc: 'LED dont la couleur indique l’état de la borne.', x: 200, y: 212 },
  { id: 'p230', n: 4, label: 'Socle de prise 230 V', desc: 'Prise domestique avec volet de protection.', x: 250, y: 250 },
  { id: 'stop', n: 5, label: 'Bouton d’arrêt d’urgence', desc: 'Coupe immédiatement la charge en cas de besoin.', x: 296, y: 120 },
  { id: 'lock', n: 6, label: 'Serrure de verrouillage', desc: 'Contrôle d’accès par clé.', x: 300, y: 322 },
]

type Led = { dot: string; ring: string; pulse: boolean; name: string; meaning: string }
const LEDS: Led[] = [
  { dot: '#9aca3c', ring: '#9aca3c', pulse: true, name: 'Vert clignotant', meaning: 'Borne prête — branchez le câble.' },
  { dot: '#2f7bff', ring: '#2f7bff', pulse: true, name: 'Bleu clignotant', meaning: 'Charge en cours.' },
  { dot: '#2f7bff', ring: '#2f7bff', pulse: false, name: 'Bleu fixe', meaning: 'Batterie chargée — charge terminée.' },
  { dot: '#ff5da2', ring: '#ff5da2', pulse: false, name: 'Rose', meaning: 'Câble déverrouillé — débranchement possible.' },
  { dot: '#9aca3c', ring: '#9aca3c', pulse: false, name: 'Vert fixe', meaning: 'En veille — borne disponible.' },
  { dot: '#e23b3b', ring: '#e23b3b', pulse: true, name: 'Rouge clignotant', meaning: 'Anomalie détectée — voir le guide.' },
]

export default function BorneAnatomy() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <section
      data-theme="light"
      className="border-t border-line bg-bg-soft px-6 py-24 sm:px-12 sm:py-32 lg:px-[120px]"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted">Anatomie</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.1] text-fg sm:text-5xl">
          La borne, <span className="italic text-fg-muted">pièce par pièce</span>.
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-fg-muted">
          Survolez chaque repère pour découvrir les éléments de la façade.
        </p>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* ---- SVG diagram ---- */}
          <div className="relative mx-auto w-full max-w-[420px]">
            <svg viewBox="0 0 400 460" className="w-full" role="img" aria-label="Schéma de la borne EVI-Smart">
              <defs>
                <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#2a2f2c" />
                  <stop offset="1" stopColor="#141815" />
                </linearGradient>
                <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0" stopColor="#9aca3c" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#9aca3c" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="socket" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3a403c" />
                  <stop offset="1" stopColor="#0f1310" />
                </linearGradient>
              </defs>

              {/* soft shadow */}
              <ellipse cx="200" cy="420" rx="120" ry="16" fill="#000" opacity="0.08" />

              {/* body */}
              <rect x="66" y="44" width="268" height="332" rx="44" fill="url(#body)" />
              <rect x="66" y="44" width="268" height="332" rx="44" fill="none" stroke="#3c423e" strokeWidth="1.5" />

              {/* star logo */}
              <path
                d="M200 86 l7 14 15 2 -11 11 3 15 -14 -7 -14 7 3 -15 -11 -11 15 -2 z"
                fill="#9aca3c"
              />
              <text x="200" y="140" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="700" fill="#e8efe0" letterSpacing="1">
                iSmart
              </text>

              {/* emergency button */}
              <circle cx="296" cy="120" r="13" fill="#e23b3b" />
              <circle cx="296" cy="120" r="13" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />

              {/* T2 socket (left) */}
              <circle cx="150" cy="250" r="36" fill="url(#socket)" stroke="#4a514c" strokeWidth="2" />
              <circle cx="150" cy="250" r="22" fill="#0c0f0d" />
              {/* T2 pin hints */}
              <circle cx="150" cy="238" r="3.2" fill="#5a625c" />
              <circle cx="139" cy="252" r="3.2" fill="#5a625c" />
              <circle cx="161" cy="252" r="3.2" fill="#5a625c" />
              <circle cx="144" cy="262" r="3.2" fill="#5a625c" />
              <circle cx="156" cy="262" r="3.2" fill="#5a625c" />

              {/* 230V socket (right) */}
              <circle cx="250" cy="250" r="27" fill="url(#socket)" stroke="#4a514c" strokeWidth="2" />
              <circle cx="250" cy="250" r="15" fill="#0c0f0d" />
              <circle cx="244" cy="250" r="3" fill="#5a625c" />
              <circle cx="256" cy="250" r="3" fill="#5a625c" />

              {/* center button + LED ring */}
              <circle cx="200" cy="212" r="30" fill="url(#glow)" opacity="0.55" />
              <rect x="180" y="192" width="40" height="40" rx="12" fill="#1c211e" stroke="#9aca3c" strokeWidth="2.5" />
              <path
                d="M200 202 v10 M193 205 a10 10 0 1 0 14 0"
                fill="none"
                stroke="#9aca3c"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* lock */}
              <rect x="293" y="312" width="16" height="13" rx="2.5" fill="#4a514c" />
              <path d="M296 312 v-3 a4 4 0 0 1 8 0 v3" fill="none" stroke="#4a514c" strokeWidth="2" />

              {/* ---- hotspots ---- */}
              {HOTS.map((h) => {
                const on = active === h.id
                return (
                  <g
                    key={h.id}
                    onMouseEnter={() => setActive(h.id)}
                    onMouseLeave={() => setActive(null)}
                    style={{ cursor: 'pointer' }}
                  >
                    {/* generous invisible hit area */}
                    <circle cx={h.x} cy={h.y} r="22" fill="transparent" />
                    {on && <circle cx={h.x} cy={h.y} r="16" fill="#9aca3c" opacity="0.18" />}
                    <circle
                      cx={h.x}
                      cy={h.y}
                      r={on ? 11 : 9}
                      fill={on ? '#9aca3c' : '#ffffff'}
                      stroke={on ? '#0c140e' : '#9aca3c'}
                      strokeWidth="2"
                    />
                    <text
                      x={h.x}
                      y={h.y + 3.5}
                      textAnchor="middle"
                      fontFamily="Inter, sans-serif"
                      fontSize="10"
                      fontWeight="700"
                      fill={on ? '#0c140e' : '#0c140e'}
                    >
                      {h.n}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* ---- legend list ---- */}
          <ol className="flex flex-col gap-1">
            {HOTS.map((h) => {
              const on = active === h.id
              return (
                <li
                  key={h.id}
                  onMouseEnter={() => setActive(h.id)}
                  onMouseLeave={() => setActive(null)}
                  className={`flex items-start gap-4 rounded-2xl border p-4 transition-colors duration-200 ${
                    on ? 'border-lime bg-lime/10' : 'border-transparent hover:bg-bg'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      on ? 'bg-lime text-ink' : 'bg-ink text-white'
                    }`}
                  >
                    {h.n}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-fg">{h.label}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-fg-muted">{h.desc}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        {/* ---- Status LED legend ---- */}
        <div className="mt-20">
          <h3 className="font-serif text-2xl text-fg sm:text-3xl">
            Le voyant d’état — <span className="italic text-fg-muted">que disent les couleurs ?</span>
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LEDS.map((l) => (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="flex items-center gap-4 rounded-2xl border border-line bg-bg p-4"
              >
                <span className="relative flex h-7 w-7 shrink-0 items-center justify-center">
                  {l.pulse && (
                    <span
                      className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                      style={{ backgroundColor: l.ring }}
                    />
                  )}
                  <span
                    className="relative inline-flex h-4 w-4 rounded-full"
                    style={{ backgroundColor: l.dot, boxShadow: `0 0 0 4px ${l.ring}33` }}
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-fg">{l.name}</p>
                  <p className="text-sm leading-snug text-fg-muted">{l.meaning}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
