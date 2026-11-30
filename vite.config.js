import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function parseCookies(cookieHeader = '') {
  const cookies = {}
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const val = part.slice(idx + 1).trim()
    if (key) {
      try {
        cookies[key] = decodeURIComponent(val)
      } catch {
        cookies[key] = val
      }
    }
  }
  return cookies
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => {
      if (chunks.length === 0) return resolve({})
      const raw = Buffer.concat(chunks).toString('utf8')
      if (!raw.trim()) return resolve({})
      try {
        resolve(JSON.parse(raw))
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

/**
 * Ejecuta las funciones de /api/* directamente en `npm run dev`
 * usando las variables de .env/.env.local sin depender de `vercel dev`.
 */
function localVercelApiPlugin(mode) {
  return {
    name: 'local-vercel-api',
    configureServer(server) {
      const env = loadEnv(mode, process.cwd(), '')
      for (const [k, v] of Object.entries(env)) {
        if (process.env[k] === undefined) process.env[k] = v
      }

      const apiRoot = path.resolve(process.cwd(), 'api')

      server.middlewares.use('/api', async (req, res, next) => {
        try {
          const urlObj = new URL(req.url || '/', 'http://localhost')
          const cleanPath = urlObj.pathname.replace(/^\/+|\/+$/g, '')
          const directFile = path.resolve(apiRoot, `${cleanPath}.js`)
          const indexFile = path.resolve(apiRoot, cleanPath, 'index.js')

          let targetFile = null
          if (directFile.startsWith(apiRoot + path.sep) && fs.existsSync(directFile)) {
            targetFile = directFile
          } else if (indexFile.startsWith(apiRoot + path.sep) && fs.existsSync(indexFile)) {
            targetFile = indexFile
          }

          if (!targetFile) return next()

          req.query = Object.fromEntries(urlObj.searchParams.entries())
          req.cookies = parseCookies(req.headers.cookie || '')

          if (req.method !== 'GET' && req.method !== 'HEAD') {
            try {
              req.body = await readJsonBody(req)
            } catch {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json; charset=utf-8')
              res.end(JSON.stringify({ error: 'JSON inválido en el cuerpo de la petición' }))
              return
            }
          }

          res.status = (code) => {
            res.statusCode = code
            return res
          }
          res.json = (data) => {
            if (!res.headersSent) {
              res.setHeader('Content-Type', 'application/json; charset=utf-8')
            }
            res.end(JSON.stringify(data))
            return res
          }

          const mod = await import(pathToFileURL(targetFile).href)
          await mod.default(req, res)
        } catch (err) {
          console.error('[local-vercel-api]', err)
          if (!res.headersSent) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: 'Error interno en API local', detalle: err.message }))
          }
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), localVercelApiPlugin(mode)],
}))
