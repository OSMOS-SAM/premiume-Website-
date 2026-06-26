import { lazy, Suspense, useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { Phone, MessageCircle, Mail, MapPin, Send, CircleCheckBig, type LucideIcon } from 'lucide-react'

/* ============================================================
   EVI-Smart — Contact (#contact, Lumière)
   The missing conversion link: a real form + direct channels +
   a Benguerir map. No backend yet → submit builds a prefilled
   mailto to contact@i-smart.ma and shows a confirmation. Wiring
   a real endpoint is a deploy-time task (see DEPLOY-TODO).
   ============================================================ */

const ProjetMap = lazy(() => import('./ProjetMap'))

const GEP: [number, number] = [32.221, -7.9344] // Green Energy Park, Benguerir (approx.)
const TEL = '+212664325666'
const TEL_DISPLAY = '06 64 32 56 66'
const EMAIL = 'ouachakradi@greenenergypark.ma'
const WHATSAPP = 'https://wa.me/212664325666'

const PROJETS = [
  'Parking',
  'Bureau / entreprise',
  'Flotte de véhicules',
  'Station-service',
  'Supermarché',
  'Espace public',
  'Autre',
]

type Channel = { icon: LucideIcon; label: string; value: string; href: string; external?: boolean }
const CHANNELS: Channel[] = [
  { icon: Phone, label: 'Téléphone', value: TEL_DISPLAY, href: `tel:${TEL}` },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Écrire maintenant', href: WHATSAPP, external: true },
  { icon: Mail, label: 'E-mail', value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MapPin, label: 'Adresse', value: 'Km 2, R206, Benguerir', href: 'https://www.google.com/maps?q=32.221,-7.9344', external: true },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const nom = String(f.get('nom') || '')
    const email = String(f.get('email') || '')
    const tel = String(f.get('tel') || '')
    const ville = String(f.get('ville') || '')
    const projet = String(f.get('projet') || '')
    const message = String(f.get('message') || '')

    const subject = `Demande EVI-Smart — ${projet || 'Projet'} — ${nom}`
    const body = [
      `Nom : ${nom}`,
      `E-mail : ${email}`,
      `Téléphone : ${tel}`,
      `Ville : ${ville}`,
      `Type de projet : ${projet}`,
      '',
      message,
    ].join('\n')

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section
      id="contact"
      data-theme="light"
      className="border-t border-line bg-bg-soft px-6 py-24 sm:px-12 sm:py-32 lg:px-[120px]"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted"
        >
          Contact
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-4 max-w-2xl font-serif text-4xl leading-[1.1] text-fg sm:text-5xl"
        >
          Parlons de <span className="italic text-fg-muted">votre projet</span>.
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* ---- Form ---- */}
          <div>
            {sent ? (
              <div className="flex h-full flex-col items-start justify-center rounded-3xl border border-lime/40 bg-lime/[0.06] p-8">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime/20">
                  <CircleCheckBig className="h-7 w-7" style={{ color: 'var(--color-ink)' }} />
                </span>
                <h3 className="mt-5 font-serif text-2xl text-fg">Merci !</h3>
                <p className="mt-2 max-w-sm leading-relaxed text-fg-muted">
                  Votre messagerie s’est ouverte avec votre demande pré-remplie — envoyez-la et
                  on revient vers vous sous 48 h. Pressé ? Appelez-nous ou écrivez sur WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm font-medium text-fg underline decoration-lime decoration-2 underline-offset-4"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field name="nom" label="Nom complet" required className="sm:col-span-2" />
                <Field name="email" label="E-mail" type="email" required />
                <Field name="tel" label="Téléphone" type="tel" />
                <Field name="ville" label="Ville" />
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-fg">Type de projet</span>
                  <select
                    name="projet"
                    defaultValue=""
                    className="rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition-colors focus:border-lime focus-visible:ring-2 focus-visible:ring-lime"
                  >
                    <option value="" disabled>Choisir…</option>
                    {PROJETS.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
                  <span className="font-medium text-fg">Votre message</span>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Parlez-nous de votre site, du nombre de bornes envisagé…"
                    className="resize-none rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition-colors placeholder:text-fg-muted focus:border-lime focus-visible:ring-2 focus-visible:ring-lime"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.02] sm:col-span-2"
                >
                  Envoyer ma demande
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          {/* ---- Channels + map ---- */}
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4">
              {CHANNELS.map((c) => {
                const Icon = c.icon
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex flex-col gap-2 rounded-2xl border border-line bg-bg p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime/15">
                      <Icon className="h-5 w-5" style={{ color: 'var(--color-ink)' }} />
                    </span>
                    <span className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">{c.label}</span>
                    <span className="break-all text-sm font-medium text-fg group-hover:text-fg">{c.value}</span>
                  </a>
                )
              })}
            </div>

            {/* Benguerir map */}
            <div className="evi-map relative h-56 w-full overflow-hidden rounded-2xl border border-line sm:h-64">
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center bg-bg text-sm text-fg-muted">
                    Chargement de la carte…
                  </div>
                }
              >
                <ProjetMap position={GEP} label="EVI-Smart — Green Energy Park" sublabel="Benguerir, Maroc" />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  name,
  label,
  type = 'text',
  required,
  className = '',
}: {
  name: string
  label: string
  type?: string
  required?: boolean
  className?: string
}) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm ${className}`}>
      <span className="font-medium text-fg">
        {label}
        {required ? <span className="text-lime"> *</span> : null}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition-colors placeholder:text-fg-muted focus:border-lime focus-visible:ring-2 focus-visible:ring-lime"
      />
    </label>
  )
}
