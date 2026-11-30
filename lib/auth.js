/**
 * Verifica si el request cuenta con una sesión válida del panel interno.
 */
export function isAuthenticated(req) {
  const secret = process.env.PERSONAL_SECRET_KEY
  if (!secret) return false

  const parsedCookies = req.cookies?.poltech_session
  if (parsedCookies === secret) return true

  const cookieHeader = req.headers?.cookie
  if (!cookieHeader) return false

  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=')
    if (eqIdx === -1) continue
    const key = part.slice(0, eqIdx).trim()
    const val = decodeURIComponent(part.slice(eqIdx + 1).trim())
    if (key === 'poltech_session') {
      return val === secret
    }
  }

  return false
}

/**
 * Valida sesión activa y variables de Vercel KV antes de operar sobre prospectos.
 */
export function guardProspectosRequest(req, res, expectedMethod) {
  if (expectedMethod && req.method !== expectedMethod) {
    res.status(405).json({ error: 'Método no permitido' })
    return false
  }

  if (!isAuthenticated(req)) {
    res.status(401).json({ error: 'No autorizado' })
    return false
  }

  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    res.status(500).json({ error: 'Faltan configurar KV_REST_API_URL y KV_REST_API_TOKEN en Vercel.' })
    return false
  }

  return true
}
