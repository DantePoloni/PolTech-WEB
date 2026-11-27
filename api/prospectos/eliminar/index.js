export default async function handler(req, res) {
  if (req.method !== 'DELETE') {
    return res.status(405).json({ error: 'Método no permitido' })
  }

  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    return res.status(500).json({ error: 'Faltan las variables de entorno de Vercel KV.' })
  }

  try {
    const { kv } = await import('@vercel/kv')
    const { id } = req.body

    if (!id) {
      return res.status(400).json({ error: 'ID es requerido' })
    }

    const prospectos = await kv.get('prospectos') || []
    const prospectosFiltrados = prospectos.filter(p => p.id !== id)

    await kv.set('prospectos', prospectosFiltrados)
    res.status(200).json({ success: true, message: 'Prospecto eliminado' })
  } catch (error) {
    console.error('Error al eliminar prospecto:', error)
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}