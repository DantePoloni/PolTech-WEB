import { kv } from '@vercel/kv'
import XLSX from 'xlsx'
import { guardProspectosRequest } from '../../lib/auth.js'

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '2mb',
    },
  },
}

export default async function handler(req, res) {
  if (!guardProspectosRequest(req, res, 'POST')) return

  try {
    const { base64File } = req.body || {}
    if (!base64File) return res.status(400).json({ error: 'No se recibió el archivo' })

    const buffer = Buffer.from(base64File.split(',')[1], 'base64')
    const workbook = XLSX.read(buffer, { type: 'buffer' })
    const worksheet = workbook.Sheets[workbook.SheetNames[0]]
    const datos = XLSX.utils.sheet_to_json(worksheet, { header: 1 })

    if (datos.length < 2) {
      return res.status(400).json({ error: 'El archivo está vacío o no tiene datos válidos' })
    }

    const headers = datos[0].map(h => String(h).trim().toLowerCase())
    
    const colIndex = {
      id: headers.findIndex(h => h.includes('#') || h.includes('id')),
      nombre: headers.findIndex(h => h.includes('nombre') && h.includes('negocio')),
      rubro: headers.findIndex(h => h.includes('rubro')),
      localidad: headers.findIndex(h => h.includes('localidad')),
      zona: headers.findIndex(h => h.includes('zona')),
      direccion: headers.findIndex(h => h.includes('dirección') || h.includes('direccion')),
      contacto: headers.findIndex(h => h.includes('link') || h.includes('contacto') || h.includes('maps') || h.includes('whatsapp') || h.includes('teléfono')),
      potencialWeb: headers.findIndex(h => h.includes('potencial web') || h.includes('potencialweb')),
    }

    const prospectosExistentes = await kv.get('prospectos') || []
    const prospectosNuevos = []
    let procesados = 0
    let duplicados = 0
    let errores = 0

    for (let i = 1; i < datos.length; i++) {
      const fila = datos[i]
      if (!fila || fila.length === 0) continue

      try {
        const prospecto = {
  id: colIndex.id >= 0 ? String(fila[colIndex.id] || '').trim() : String(i),
  nombre: colIndex.nombre >= 0 ? String(fila[colIndex.nombre] || '').trim() : '',
  rubro: colIndex.rubro >= 0 ? String(fila[colIndex.rubro] || '').trim() : '',
  localidad: colIndex.localidad >= 0 ? String(fila[colIndex.localidad] || '').trim() : '',
  zona: colIndex.zona >= 0 ? String(fila[colIndex.zona] || '').trim() : '',
  direccion: colIndex.direccion >= 0 ? String(fila[colIndex.direccion] || '').trim() : '',
  contacto: colIndex.contacto >= 0 ? String(fila[colIndex.contacto] || '').trim() : '',
  potencialWeb: colIndex.potencialWeb >= 0 ? String(fila[colIndex.potencialWeb] || 'Tal vez necesite una').trim() : 'Tal vez necesite una',
  contactado: false, // ✅ NUEVO
  fechaContactado: null, // ✅ NUEVO
  fechaAgregado: new Date().toISOString()
}

        if (!prospecto.nombre || !prospecto.rubro) {
          errores++
          continue
        }

        // 🔍 DETECCIÓN INTELIGENTE DE DUPLICADOS:
        // Busca si ya existe por ID, o si no hay ID, busca por Nombre + Rubro (en minúsculas)
        const nombreNorm = prospecto.nombre.toLowerCase().trim()
        const rubroNorm = prospecto.rubro.toLowerCase().trim()
        
        const yaExiste = prospectosExistentes.find(p => 
          (prospecto.id && p.id === prospecto.id) || 
          (p.nombre.toLowerCase().trim() === nombreNorm && p.rubro.toLowerCase().trim() === rubroNorm)
        )

        if (yaExiste) {
          duplicados++
        } else {
          prospectosNuevos.push(prospecto)
          procesados++
        }
      } catch (err) {
        errores++
      }
    }

    if (prospectosNuevos.length === 0) {
      return res.status(400).json({ error: 'No se encontraron prospectos válidos nuevos.' })
    }

    // Guardar: existentes + los nuevos que no estaban
    await kv.set('prospectos', [...prospectosExistentes, ...prospectosNuevos])

    return res.status(200).json({
      success: true,
      mensaje: `Se cargaron ${prospectosNuevos.length} prospectos nuevos`,
      detalles: {
        totalFilas: datos.length - 1,
        procesados: procesados,
        nuevos: prospectosNuevos.length,
        duplicados: duplicados,
        errores: errores
      }
    })

  } catch (error) {
    console.error('Error al procesar Excel:', error)
    return res.status(500).json({ error: 'Error al procesar el archivo', detalle: error.message })
  }
}