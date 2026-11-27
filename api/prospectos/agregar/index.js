export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' })
  }

  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    return res.status(500).json({ error: 'Faltan las variables de entorno de Vercel KV.' })
  }

  try {
    const { kv } = await import('@vercel/kv')
    const { nombre, rubro, zona, localidad, direccion, googleMaps, potencialWeb } = req.body

    if (!nombre || !rubro) {
      return res.status(400).json({ error: 'Nombre y rubro son obligatorios' })
    }

    const prospectos = await kv.get('prospectos') || []
    const maxId = prospectos.reduce((max, p) => Math.max(max, parseInt(p.id) || 0), 0)
    
    const nuevoProspecto = {
  id: nuevoId.toString(),
  nombre,
  rubro,
  zona: zona || '',
  localidad: localidad || '',
  direccion: direccion || '',
  contacto: contacto || '',
  potencialWeb: potencialWeb || 'Tal vez necesite una',
  contactado: false, // ✅ NUEVO
  fechaContactado: null, // ✅ NUEVO
  fechaAgregado: new Date().toISOString()
}

    prospectos.push(nuevoProspecto)
    await kv.set('prospectos', prospectos)

    res.status(201).json(nuevoProspecto)
  } catch (error) {
    console.error('Error al agregar prospecto:', error)
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}