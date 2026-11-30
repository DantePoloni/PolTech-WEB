import { kv } from '@vercel/kv'
import { guardProspectosRequest } from '../../../lib/auth.js'

export default async function handler(req, res) {
  if (!guardProspectosRequest(req, res, 'POST')) return

  try {
    const {
      nombre,
      rubro,
      zona,
      localidad,
      direccion,
      contacto,
      googleMaps,
      potencialWeb,
    } = req.body || {}

    if (!nombre || !rubro) {
      return res.status(400).json({ error: 'Nombre y rubro son obligatorios' })
    }

    const prospectos = (await kv.get('prospectos')) || []
    const maxId = prospectos.reduce((max, p) => Math.max(max, parseInt(p.id, 10) || 0), 0)
    const nuevoId = maxId + 1

    const nuevoProspecto = {
      id: String(nuevoId),
      nombre: String(nombre).trim(),
      rubro: String(rubro).trim(),
      zona: String(zona || '').trim(),
      localidad: String(localidad || '').trim(),
      direccion: String(direccion || '').trim(),
      contacto: String(contacto || googleMaps || '').trim(),
      potencialWeb: String(potencialWeb || 'Tal vez necesite una').trim(),
      contactado: false,
      fechaContactado: null,
      fechaAgregado: new Date().toISOString(),
    }

    prospectos.push(nuevoProspecto)
    await kv.set('prospectos', prospectos)

    return res.status(201).json(nuevoProspecto)
  } catch (error) {
    console.error('Error al agregar prospecto:', error)
    return res.status(500).json({ error: 'Error interno del servidor' })
  }
}
