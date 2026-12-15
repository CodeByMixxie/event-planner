import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { getPlan } from './server/planner.js'
import { handlePayment } from './server/payment.js'

const localApi = (env) => ({
  name: 'local-api',
  configureServer(server) {
    const route = (path, run) =>
      server.middlewares.use(path, async (req, res) => {
        req.setEncoding('utf8')
        let body = ''
        for await (const chunk of req) body += chunk
        res.setHeader('Content-Type', 'application/json')
        try {
          res.end(JSON.stringify(await run(JSON.parse(body))))
        } catch (e) {
          console.error(e)
          res.statusCode = 500
          res.end(JSON.stringify({ error: e.message }))
        }
      })

    route('/api/chat', async (b) => ({ reply: await getPlan(b.messages, env.GEMINI_API_KEY) }))
    route('/api/payment', (b) => handlePayment(b, env))
  },
})

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return { plugins: [react(), tailwindcss(), localApi(env)] }
})