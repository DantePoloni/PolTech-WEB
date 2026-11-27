import { kv } from '@vercel/kv'

export default async function handler(req, res) {
  // ⚠️ PROTECCIÓN: Solo permite borrar si enviás una clave secreta en el body
  // Cambiá 'TU_CLAVE_SECRETA' por algo que solo vos sepas
  const { clave } = req.body
  
  if (clave !== 'TU_CLAVE_SECRETA') {
    return res.status(403).json({ error: 'No autorizado' })
  }

  try {
    await kv.set('prospectos', [])
    return res.status(200).json({ success: true, mensaje: 'Base de datos de prospectos limpiada correctamente.' })
  } catch (error) {
    return res.status(500).json({ error: 'Error al limpiar', detalle: error.message })
  }
}