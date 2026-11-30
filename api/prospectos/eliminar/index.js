import { kv } from '@vercel/kv'
import { guardProspectosRequest } from '../../../lib/auth.js'

export default async function handler(req, res) {
  if (!guardProspectosRequest(req, res, 'DELETE')) return

  try {
    const { id } = req.body || {}

    if (!id) {
      return res.status(400).json({ error: 'ID es requerido' })
    }

    const prospectos = (await kv.get('prospectos')) || []
    const prospectosFiltrados = prospectos.filter((p) => String(p.id) !== String(id))

    await kv.set('prospectos', prospectosFiltrados)
    return res.status(200).json({ success: true, message: 'Prospecto eliminado' })
  } catch (error) {
    console.error('Error al eliminar prospecto:', error)
    return res.status(500).json({ error: 'Error interno del servidor' })
  }
}
