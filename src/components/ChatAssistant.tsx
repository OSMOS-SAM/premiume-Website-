import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Sparkles, X, ArrowUp } from 'lucide-react'

/* ============================================================
   I-Smart Assistant — premium frosted "liquid glass" chatbot.
   Floating launcher (bottom-right) → glass panel. Talks to the
   server proxy at POST /api/chat (key stays server-side).
   ============================================================ */

type Msg = { id: string; role: 'user' | 'assistant'; content: string }

const SUGGESTIONS = [
  'Quels sont vos produits ?',
  'Où êtes-vous déjà installés ?',
  'Demander un devis',
]

const GREETING =
  "Bonjour 👋 Je suis l'assistant I-Smart. Posez-moi vos questions sur nos bornes de recharge, nos projets, ou demandez un devis."

let _seq = 0
const uid = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `m${++_seq}`

export default function ChatAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const reduce = useReducedMotion()

  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  // Seed the greeting the first time the panel opens.
  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ id: uid(), role: 'assistant', content: GREETING }])
    }
  }, [open, messages.length])

  // Keep the conversation scrolled to the latest message.
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? 'auto' : 'smooth' })
  }, [messages, loading, reduce])

  // Focus the field when opening.
  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  async function send(text: string) {
    const content = text.trim()
    if (!content || loading) return

    const history = [...messages, { id: uid(), role: 'user' as const, content }]
    setMessages(history)
    setInput('')
    if (inputRef.current) inputRef.current.style.height = 'auto'
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.role, content: m.content })),
        }),
      })
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; reply?: string }
        | null
      const reply =
        data?.reply ||
        "⚠️ Je n'arrive pas à joindre l'assistant. Vérifiez l'API, puis réessayez."
      setMessages((m) => [...m, { id: uid(), role: 'assistant', content: reply }])
    } catch {
      setMessages((m) => [
        ...m,
        {
          id: uid(),
          role: 'assistant',
          content: "⚠️ Connexion impossible. Vérifiez l'API et réessayez.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      void send(input)
    }
  }

  function autoGrow(el: HTMLTextAreaElement) {
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }

  const showSuggestions = messages.length <= 1 && !loading

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* ---------- Panel ---------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'bottom right' }}
            role="dialog"
            aria-label="I-Smart Assistant"
            className="chat-glass flex h-[min(72vh,600px)] w-[min(92vw,384px)] flex-col overflow-hidden rounded-[28px]"
          >
            {/* Header */}
            <header className="relative flex items-center justify-between border-b border-white/40 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-lime shadow-sm">
                  <Sparkles className="h-4.5 w-4.5" />
                </span>
                <div className="leading-tight">
                  <p className="font-brand text-lg text-ink">I-Smart Assistant</p>
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-fg-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                    En ligne
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer"
                className="flex h-9 w-9 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-black/5 hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 30 }}
                  className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
                >
                  <div
                    className={
                      m.role === 'user'
                        ? 'max-w-[82%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-sm leading-relaxed text-white'
                        : 'chat-bubble-bot max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-bl-md px-3.5 py-2.5 text-sm leading-relaxed text-ink'
                    }
                  >
                    {m.content}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="flex justify-start">
                  <div className="chat-bubble-bot flex items-center gap-1 rounded-2xl rounded-bl-md px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="chat-dot h-1.5 w-1.5 rounded-full bg-ink/60"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Suggestion chips */}
              {showSuggestions && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => void send(s)}
                      className="rounded-full border border-ink/15 bg-white/50 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-lime hover:bg-lime/15"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Composer */}
            <div className="border-t border-white/40 px-3 py-3">
              <div className="flex items-end gap-2 rounded-2xl border border-ink/10 bg-white/60 px-3 py-2">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value)
                    autoGrow(e.target)
                  }}
                  onKeyDown={onKeyDown}
                  placeholder="Écrivez votre message…"
                  className="max-h-[120px] flex-1 resize-none bg-transparent text-sm text-ink placeholder:text-fg-muted focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => void send(input)}
                  disabled={!input.trim() || loading}
                  aria-label="Envoyer"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime text-ink transition-all duration-200 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                >
                  <ArrowUp className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-fg-muted">
                Propulsé par I-Smart · réponses indicatives
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- Launcher ---------- */}
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Fermer l'assistant" : "Ouvrir l'assistant I-Smart"}
        aria-expanded={open}
        whileTap={{ scale: 0.92 }}
        className={`chat-launch flex h-14 w-14 items-center justify-center rounded-full text-ink ${
          open || reduce ? '' : 'chat-breathe'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="x"
              initial={reduce ? false : { rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span
              key="spark"
              initial={reduce ? false : { rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <Sparkles className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
