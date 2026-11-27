// lib/scrapers/Compragamer.js
const CATALOGO_URL = 'https://static.compragamer.com/productos'
export const TIENDA = 'CompraGamer'

const ID_CATEGORIAS_EXCLUIDAS = new Set([3])

const PATRONES_CATEGORIA = {
  procesador: /^(PROCESADOR|CPU)\b|\bRYZEN\s?\d|\bCORE\s?I[3579]\b|\bATHLON\b|\bPENTIUM\b|\bCELERON\b/i,
  motherboard: /^(MOTHERBOARD|MOTHER|PLACA MADRE)\b/i,
  ram: /^(MEMORIA RAM|MEMORIA DDR|RAM)\b|DDR[345]-?\s?\d{3,5}\s?MHZ?\b/i,
  almacenamiento: /^(DISCO (R[IÍ]GIDO|S[OÓ]LIDO)|SSD|HDD|UNIDAD (SSD|SOLIDA))\b|\bNVME\b|\bM.2\b/i,
  placaDeVideo: /^(PLACA DE VIDEO|GPU|TARJETA DE VIDEO)\b|\bRTX\s?\d{3,4}|\bGTX\s?\d{3,4}|\bRX\s?\d{3,4}|\bRADEON\b|\bGEFORCE\b/i,
  gabinete: /^(GABINETE|CASE)\b/i,
  fuente: /^(FUENTE( DE ALIMENTACI[OÓ]N| DE PODER)?|PSU)\b/i,
}

let catalogoCacheado = null
let catalogoCacheadoEn = 0
const TTL_CACHE_MS = 5 * 60 * 1000

export async function obtenerCatalogoCompraGamer({ forzarRefresh = false } = {}) {
  const ahora = Date.now()
  if (!forzarRefresh && catalogoCacheado && ahora - catalogoCacheadoEn < TTL_CACHE_MS) {
    return catalogoCacheado
  }
  const res = await fetch(CATALOGO_URL, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
  })
  if (!res.ok) throw new Error(`CompraGamer: no se pudo obtener el catálogo (status ${res.status})`)
  const data = await res.json()
  catalogoCacheado = Array.isArray(data) ? data : []
  catalogoCacheadoEn = ahora
  return catalogoCacheado
}

function estaDisponible(producto) {
  return producto.vendible === 1 && (producto.stock || 0) > 0 && producto.codigo === 'disponible'
}

// ✅ CORREGIDO: Construcción correcta de la URL de la imagen
function extraerImagenCompraGamer(p) {
  const imagenes = p.imagenes
  if (!Array.isArray(imagenes) || imagenes.length === 0) return null
  
  const ordenadas = [...imagenes].sort((a, b) => (a.orden ?? 99) - (b.orden ?? 99))
  const primera = ordenadas[0]
  if (!primera) return null
  
  let urlImagen = null
  
  if (primera && typeof primera === 'object' && primera.nombre) {
    urlImagen = primera.nombre
  } else if (typeof primera === 'string') {
    urlImagen = primera
  } else if (primera && typeof primera === 'object') {
    urlImagen = primera.url || primera.src || primera.path || primera.imagen || null
  }
  
  if (!urlImagen) return null
  if (urlImagen.startsWith('http')) return urlImagen
  
  // ✅ FORMATO CORRECTO:
  // El JSON trae algo como: "28938_Disco_S__lido_SSD..."
  // La URL real es: "compragamer_Imganen_general_28938_Disco_S__lido_SSD...-grn.jpg"
  return `https://imagenes.compragamer.com/productos/compragamer_Imganen_general_${urlImagen}-grn.jpg`
}

export function parsearProductosCompraGamer(catalogoCompleto, categoriaClave) {
  const patron = PATRONES_CATEGORIA[categoriaClave]
  if (!patron) throw new Error(`Categoría desconocida para CompraGamer: ${categoriaClave}`)

  return catalogoCompleto
    .filter((p) => {
      if (ID_CATEGORIAS_EXCLUIDAS.has(p.id_categoria)) return false
      if (!estaDisponible(p)) return false

      // 🚨 FIX: Evitar que procesadores con gráficos integrados (ej: Athlon 3000G + Radeon Vega)
      // aparezcan en la categoría de Placas de Video solo porque dicen "Radeon".
      if (categoriaClave === 'placaDeVideo') {
        const esCPU = /^(PROCESADOR|CPU|MICRO)\b/i.test(p.nombre)
        const esAPU = /\bATHLON\b|\bRYZEN\s+[3579]\s+\d{3,4}G\b/i.test(p.nombre)
        if (esCPU || esAPU) return false
      }

      return patron.test((p.nombre || '').trim())
    })
    .map((p) => {
      const nombreSlug = (p.nombre || '').trim()
        .replace(/ó/g, '_').replace(/é/g, '_').replace(/í/g, '_').replace(/á/g, '_').replace(/ú/g, '_')
        .replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')
      
      const urlProducto = `https://compragamer.com/producto/${nombreSlug}_${p.id_producto}?criterio=${encodeURIComponent(p.nombre)}`
      
      return {
        id: `cg-${p.id_producto}`,
        nombre: p.nombre,
        precio: p.precioEspecial,
        precioLista: p.precioLista,
        imagen: extraerImagenCompraGamer(p),
        url: urlProducto,
        tienda: 'CompraGamer',
      }
    })
}

export async function scrapearCategoriaCompraGamer(categoriaClave) {
  try {
    const catalogo = await obtenerCatalogoCompraGamer()
    return parsearProductosCompraGamer(catalogo, categoriaClave)
  } catch (err) {
    console.error(`CompraGamer: error scrapeando categoría "${categoriaClave}":`, err)
    return []
  }
}