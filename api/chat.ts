/* Vercel serverless function — POST /api/chat
   Thin wrapper around the shared handler in _chat-core.ts. */
import { chatComplete, type ChatMessage } from './_chat-core.js'

type Req = {
  method?: string
  body?: unknown
  on?: (event: string, cb: (chunk?: unknown) => void) => void
}
type Res = {
  statusCode: number
  setHeader: (k: string, v: string) => void
  end: (body?: string) => void
}

function readBody(req: Req): Promise<unknown> {
  // Vercel usually parses JSON into req.body; fall back to the raw stream.
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body)
  if (typeof req.body === 'string') {
    try {
      return Promise.resolve(JSON.parse(req.body))
    } catch {
      return Promise.resolve(null)
    }
  }
  return new Promise((resolve) => {
    if (!req.on) return resolve(null)
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        resolve(null)
      }
    })
    req.on('error', () => resolve(null))
  })
}

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') {
    res.statusCode = 405
    res.setHeader('content-type', 'application/json')
    res.end(JSON.stringify({ ok: false, error: 'METHOD_NOT_ALLOWED' }))
    return
  }

  const body = (await readBody(req)) as { messages?: ChatMessage[] } | null
  const result = await chatComplete(body?.messages ?? [])

  res.statusCode = 200
  res.setHeader('content-type', 'application/json')
  res.end(JSON.stringify(result))
}
