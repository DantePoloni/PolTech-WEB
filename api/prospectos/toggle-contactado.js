import { kv } from '@vercel/kv'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' })
  }

  try {
    const { id } = req.body

    if (!id) {
      return res.status(400).json({ error: 'ID es requerido' })
    }

    const prospectos = await kv.get('prospectos') || []
    const prospecto = prospectos.find(p => p.id === id)

    if (!prospecto) {
      return res.status(404).json({ error: 'Prospecto no encontrado' })
    }

    // Toggle del estado contactado
    prospecto.contactado = !prospecto.contactado
    prospecto.fechaContactado = prospecto.contactado ? new Date().toISOString() : null

    await kv.set('prospectos', prospectos)

    return res.status(200).json({ 
      success: true, 
      contactado: prospecto.contactado 
    })

  } catch (error) {
    console.error('Error al toggle contactado:', error)
    return res.status(500).json({ error: 'Error interno del servidor' })
  }
}