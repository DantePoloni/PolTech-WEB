import { kv } from '@vercel/kv'
import { guardProspectosRequest } from '../../lib/auth.js'

export default async function handler(req, res) {
  if (!guardProspectosRequest(req, res, 'GET')) return

  try {
    const prospectos = (await kv.get('prospectos')) || []
    return res.status(200).json(prospectos)
  } catch (error) {
    console.error('Error al cargar prospectos:', error)
    return res.status(500).json({ error: 'Error interno del servidor' })
  }
}
