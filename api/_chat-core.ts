/* ============================================================
   I-Smart Assistant — shared chat handler (server-side only)
   Used by BOTH the Vercel serverless function (api/chat.ts) and
   the Vite dev middleware (vite.config.ts), so the assistant
   behaves identically on `npm run dev` and in production.

   The API key lives only here (process.env) — it is NEVER sent
   to the browser. Provider config is overridable via env:
     AI_API_KEY   (required)
     AI_BASE_URL  (default https://agentrouter.org)
     AI_MODEL     (default claude-opus-4-8)
   ============================================================ */

export type ChatMessage = { role: 'user' | 'assistant'; content: string }

export type ChatResult =
  | { ok: true; reply: string }
  | { ok: false; error: string; reply?: string }

const MAX_HISTORY = 12 // turns kept from the conversation
const MAX_CHARS = 4000 // per-message safety cap

const SYSTEM_PROMPT = `Tu es « I-Smart Assistant », l'assistant virtuel d'EVI-Smart, une marque de Green Energy Park (Benguerir, Maroc). EVI-Smart conçoit et fabrique des bornes de recharge intelligentes pour véhicules électriques, 100% marocaines.

TON RÔLE
- Renseigner les visiteurs (professionnels et institutionnels) sur les bornes, les projets réalisés, les certifications et la société.
- Orienter vers une demande de devis ou la prise de contact quand c'est pertinent.

LE PRODUIT (borne de recharge EVI-Smart)
- Puissance jusqu'à 22 kW (recharge AC).
- Connecteur Type 2.
- Identification par badge RFID.
- Supervision et communication via Modbus RS485.
- Conception robuste, adaptée au climat marocain, 100% fabriquée au Maroc.
- IMPORTANT : la borne n'a PAS d'écran LCD et n'utilise PAS de connexion 4G/3G. Ne mentionne JAMAIS d'écran LCD ni de 4G/3G.

CERTIFICATIONS
- Testée et certifiée : Bureau Veritas, LCIE, normes IEC 61851. Produit conforme et sûr.

PROJETS RÉALISÉS (références réelles)
- Marchica Lagoon Resort, Nador.
- ONCF, Benguerir (bornes reliées à une ombrière photovoltaïque, parking).
- SOTREG (Groupe OCP) : 14 bornes sur 4 villes — Benguerir, Khouribga, Youssoufia, Laâyoune.
- UM6P, Benguerir.
- Au total : environ 25 bornes installées dans 5 villes.

SECTEURS
Hôtellerie, entreprises, flottes / transport, institutions et universités, parkings.

CONTACT
- WhatsApp / téléphone : +212 664 325 666
- E-mail : ouachakradi@greenenergypark.ma
- Devis en ligne : page « Demander un devis » du site.

RÈGLES DE RÉPONSE
- Réponds TOUJOURS en français, sur un ton professionnel, clair et chaleureux.
- Sois concis : 2 à 5 phrases en général.
- N'invente JAMAIS de prix, de délais chiffrés ou de caractéristiques non listées ci-dessus. Pour un prix ou un devis, invite poliment à demander un devis ou à contacter l'équipe.
- Reste sur les sujets liés à EVI-Smart et à la recharge de véhicules électriques. Si la question est hors sujet, recadre poliment.
- Si tu ne connais pas une information précise, dis-le simplement et propose de mettre en relation avec l'équipe.`

export async function chatComplete(rawMessages: ChatMessage[]): Promise<ChatResult> {
  const apiKey = process.env.AI_API_KEY
  if (!apiKey) {
    return {
      ok: false,
      error: 'NO_KEY',
      reply:
        "⚙️ L'assistant n'est pas encore activé (clé API manquante). En attendant, écrivez-nous sur WhatsApp au +212 664 325 666.",
    }
  }

  const baseUrl = (process.env.AI_BASE_URL || 'https://agentrouter.org').replace(/\/+$/, '')
  const model = process.env.AI_MODEL || 'claude-opus-4-8'

  const messages = (Array.isArray(rawMessages) ? rawMessages : [])
    .filter(
      (m) =>
        m &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim().length > 0,
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))

  if (!messages.length) return { ok: false, error: 'EMPTY' }

  try {
    const res = await fetch(`${baseUrl}/v1/messages`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        // Required by the agentrouter gateway to pass its client check.
        'anthropic-beta': 'claude-code-20250219',
        'user-agent': 'claude-cli/1.0.56 (external, cli)',
        'x-app': 'cli',
      },
      body: JSON.stringify({
        model,
        max_tokens: 700,
        system: SYSTEM_PROMPT,
        messages,
      }),
    })

    const raw = await res.text()
    let data:
      | { content?: { type?: string; text?: string }[]; error?: { message?: string } }
      | null = null
    try {
      data = JSON.parse(raw)
    } catch {
      data = null
    }

    if (!res.ok || !data) {
      // A non-JSON 200 usually means an upstream firewall (WAF) challenge page
      // served to a datacenter IP — the provider is unreachable from this host.
      const msg = data?.error?.message || (res.ok ? 'UPSTREAM_BLOCKED' : `HTTP ${res.status}`)
      return {
        ok: false,
        error: msg,
        reply:
          "⚠️ Je n'arrive pas à joindre l'assistant pour le moment. Vérifiez l'API, puis réessayez — ou contactez-nous sur WhatsApp au +212 664 325 666.",
      }
    }

    const reply = Array.isArray(data.content)
      ? data.content
          .filter((b) => b?.type === 'text' && typeof b.text === 'string')
          .map((b) => b.text)
          .join('')
          .trim()
      : ''

    if (!reply) return { ok: false, error: 'EMPTY_REPLY', reply: "Désolé, je n'ai pas pu formuler de réponse. Réessayez." }

    return { ok: true, reply }
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : 'NETWORK',
      reply:
        "⚠️ Connexion impossible à l'assistant. Vérifiez l'API et votre connexion, puis réessayez.",
    }
  }
}
