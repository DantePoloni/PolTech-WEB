export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método no permitido' })
  }

  // 🔍 DEBUG: Ver qué está leyendo el servidor
  console.log("=== DEBUG VARIABLES DE ENTORNO ===")
  console.log("KV_REST_API_URL existe:", !!process.env.KV_REST_API_URL)
  console.log("KV_REST_API_TOKEN existe:", !!process.env.KV_REST_API_TOKEN)
  console.log("==================================")

  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    return res.status(500).json({ 
      error: 'Faltan las variables KV. Revisá que en tu .env NO tengan el prefijo VITE_ y que estés corriendo "vercel dev".' 
    })
  }

  try {
    const { kv } = await import('@vercel/kv')
    const prospectos = await kv.get('prospectos') || []
    res.status(200).json(prospectos)
  } catch (error) {
    console.error('Error al cargar prospectos:', error)
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}