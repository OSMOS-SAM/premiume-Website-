import { defineConfig, loadEnv } from 'vite'
import type { Plugin, Connect } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { chatComplete, type ChatMessage } from './api/_chat-core'

/** Reads and parses a JSON request body from a Node IncomingMessage. */
function readJson(req: Connect.IncomingMessage): Promise<{ messages?: ChatMessage[] } | null> {
  return new Promise((resolve) => {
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

/** Dev-only: serves POST /api/chat with the same handler used by the
 *  Vercel serverless function, so the assistant works on `npm run dev`. */
function chatApiPlugin(): Plugin {
  return {
    name: 'evi-chat-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method Not Allowed')
          return
        }
        const body = await readJson(req)
        const result = await chatComplete(body?.messages ?? [])
        res.statusCode = 200
        res.setHeader('content-type', 'application/json')
        res.end(JSON.stringify(result))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Expose AI_* from .env / .env.local to the dev middleware (process.env).
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['AI_API_KEY', 'AI_BASE_URL', 'AI_MODEL']) {
    if (env[key]) process.env[key] = env[key]
  }

  return { plugins: [react(), tailwindcss(), chatApiPlugin()] }
})
