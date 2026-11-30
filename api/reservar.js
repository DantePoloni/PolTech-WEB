// api/reservar.js
//
// Función serverless (Vercel). Recibe los datos del formulario de turnos
// desde el frontend, los valida de nuevo del lado del servidor (nunca hay
// que confiar solo en la validación del navegador) y envía el email con
// Resend (https://resend.com), que a diferencia de Web3Forms sí está
// pensado para llamarse desde un servidor — la Access Key/API Key nunca
// viaja al navegador de quien completa el formulario.
//
// La clave se lee de una variable de entorno (RESEND_API_KEY), configurada
// en el panel de Vercel del proyecto, no en el repositorio.

const isValidEmail = (value) =>
  typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

const isValidArgentinePhone = (value) => {
  if (typeof value !== 'string') return false
  const digits = value.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) return false
  if (digits.length > 10 && !digits.startsWith('54')) return false
  return true
}

// Email donde vos recibís los turnos. Mientras el dominio poltech.ar no
// esté verificado en Resend, el remitente de prueba (onboarding@resend.dev)
// solo puede mandar a esta misma casilla (la que usaste para crear tu
// cuenta de Resend) — que es justo el caso de uso que necesitás.
const DESTINATION_EMAIL = 'poltech1412@gmail.com'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, message: 'Método no permitido' })
    return
  }

  const { email, phone, neighborhood, date, time, description } = req.body || {}

  if (!isValidEmail(email)) {
    res.status(400).json({ success: false, message: 'Email inválido' })
    return
  }

  if (!isValidArgentinePhone(phone)) {
    res.status(400).json({ success: false, message: 'Teléfono inválido' })
    return
  }

  if (!neighborhood || !String(neighborhood).trim()) {
    res.status(400).json({ success: false, message: 'Falta el barrio' })
    return
  }

  if (!date || !time || !description || !String(description).trim()) {
    res.status(400).json({ success: false, message: 'Faltan campos obligatorios' })
    return
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    res.status(500).json({
      success: false,
      message: 'Falta configurar RESEND_API_KEY en las variables de entorno del servidor.',
    })
    return
  }

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

  const html = `
    <h2>Nuevo turno solicitado — PolTech</h2>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Teléfono:</strong> ${escapeHtml(phone)}</p>
    <p><strong>Barrio:</strong> ${escapeHtml(neighborhood)}</p>
    <p><strong>Fecha:</strong> ${escapeHtml(date)}</p>
    <p><strong>Hora:</strong> ${escapeHtml(time)}</p>
    <p><strong>Descripción del problema:</strong><br>${escapeHtml(description).replace(/\n/g, '<br>')}</p>
  `

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'PolTech <onboarding@resend.dev>',
        to: [DESTINATION_EMAIL],
        reply_to: email,
        subject: 'Nuevo turno solicitado — PolTech',
        html,
      }),
    })

    const contentType = resendRes.headers.get('content-type') || ''
    if (!contentType.includes('application/json')) {
      const text = await resendRes.text()
      console.error('Respuesta no JSON de Resend:', resendRes.status, text.slice(0, 500))
      res.status(502).json({
        success: false,
        message: `Respuesta inesperada de Resend (status ${resendRes.status})`,
      })
      return
    }

    const data = await resendRes.json()

    if (!resendRes.ok) {
      console.error('Error de Resend:', data)
      res.status(502).json({ success: false, message: data.message || 'Resend rechazó el envío.' })
      return
    }

    res.status(200).json({ success: true })
  } catch (err) {
    console.error('Error al contactar Resend:', err)
    res.status(500).json({ success: false, message: `Error al contactar Resend: ${err.message}` })
  }
}
