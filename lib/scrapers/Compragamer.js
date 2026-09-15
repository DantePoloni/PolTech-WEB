// src/utils/scrapers/compragamer.js
// CompraGamer expone TODO su catálogo en un único JSON estático (no hace
// falta paginar por categoría como en otras tiendas):
//   GET https://static.compragamer.com/productos
//
// Cada producto trae, entre otros campos:
//   - nombre               -> nombre del producto
//   - precioEspecial       -> precio final de venta (el que hay que mostrar)
//   - precioLista          -> precio de lista sin descuento
//   - stock, codigo        -> "disponible" + stock > 0 = comprable
//   - vendible             -> 1 = se puede vender
//   - id_categoria / id_subcategoria -> categorización interna de CompraGamer
//
// OJO: no pude confirmar los nombres reales de productos de CPU/Motherboard/GPU
// (el JSON es enorme y solo alcancé a ver accesorios y servicios en la parte
// que revisé). Los patrones de categoría de abajo asumen la convención típica
// de nombrado argentina ("Procesador ...", "Placa de Video ...", "Motherboard
// ...", etc.). Si al probar ves que alguna categoría viene vacía o con cosas
// que no corresponden, pasame 2-3 nombres reales de esa categoría tal como
// aparecen en el JSON y ajusto el patrón.

const CATALOGO_URL = 'https://static.compragamer.com/productos'
export const TIENDA = 'CompraGamer'

// id_categoria que sabemos que NO son componentes de PC (ej: 3 = servicios
// como "armado de PC", "instalación", etc. — se ve en los ejemplos reales)
const ID_CATEGORIAS_EXCLUIDAS = new Set([3])

// Patrones ampliados: además del prefijo típico ("Procesador...", "Placa de
// Video..."), agregamos nombres de familias de chips conocidas (RTX, RYZEN,
// CORE I, etc.) porque CompraGamer separa por marca y no todos los nombres
// arrancan con la palabra de la categoría (ej: "XFX Radeon RX 9070 XT...").
const PATRONES_CATEGORIA = {
  procesador: /^(PROCESADOR|CPU)\b|\bRYZEN\s?\d|\bCORE\s?I[3579]\b|\bATHLON\b|\bPENTIUM\b|\bCELERON\b/i,
  motherboard: /^(MOTHERBOARD|MOTHER|PLACA MADRE)\b/i,
  ram: /^(MEMORIA RAM|MEMORIA DDR|RAM)\b|DDR[345]-?\s?\d{3,5}\s?MHZ?\b/i,
  almacenamiento: /^(DISCO (R[IÍ]GIDO|S[OÓ]LIDO)|SSD|HDD|UNIDAD (SSD|SOLIDA))\b|\bNVME\b|\bM\.2\b/i,
  placaDeVideo: /^(PLACA DE VIDEO|GPU|TARJETA DE VIDEO)\b|\bRTX\s?\d{3,4}|\bGTX\s?\d{3,4}|\bRX\s?\d{3,4}|\bRADEON\b|\bGEFORCE\b/i,
  gabinete: /^(GABINETE|CASE)\b/i,
  fuente: /^(FUENTE( DE ALIMENTACI[OÓ]N| DE PODER)?|PSU)\b/i,
}

// Simple caché en memoria para no volver a bajar el JSON completo (puede
// pesar varios MB) en cada categoría dentro de la misma ejecución/proceso.
let catalogoCacheado = null
let catalogoCacheadoEn = 0
const TTL_CACHE_MS = 5 * 60 * 1000 // 5 minutos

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

// El JSON de CompraGamer trae "imagenes" como un array de objetos con la
// forma: { nombre: "<id>_<slug>_<hash>", id_producto_imagen: N, orden: N }
// La URL real de la imagen es: https://compragamer.com/imagenes/<nombre>.jpg
// (static.compragamer.com devuelve 403 para imágenes, compragamer.com/imagenes/ devuelve 200)
function extraerImagenCompraGamer(p) {
  const imagenes = p.imagenes
  if (!Array.isArray(imagenes) || imagenes.length === 0) return null

  // Ordenar por campo 'orden' para tomar siempre la imagen principal
  const ordenadas = [...imagenes].sort((a, b) => (a.orden ?? 99) - (b.orden ?? 99))
  const primera = ordenadas[0]
  if (!primera) return null

  // Caso 1: objeto con campo 'nombre' (formato actual del JSON)
  if (primera && typeof primera === 'object' && primera.nombre) {
    return `https://compragamer.com/imagenes/${primera.nombre}.jpg`
  }

  // Caso 2 (fallback): string directo con la URL o slug
  if (typeof primera === 'string') {
    return primera.startsWith('http') ? primera : `https://compragamer.com/imagenes/${primera}.jpg`
  }

  // Caso 3 (fallback): objeto con campo url/src/path explícito
  if (primera && typeof primera === 'object') {
    const url = primera.url || primera.src || primera.path || primera.imagen || null
    if (!url) return null
    return url.startsWith('http') ? url : `https://compragamer.com/imagenes/${url}.jpg`
  }

  return null
}

export function parsearProductosCompraGamer(catalogoCompleto, categoriaClave) {
  const patron = PATRONES_CATEGORIA[categoriaClave]
  if (!patron) throw new Error(`Categoría desconocida para CompraGamer: ${categoriaClave}`)

  return catalogoCompleto
    .filter((p) => {
      if (ID_CATEGORIAS_EXCLUIDAS.has(p.id_categoria)) return false
      if (!estaDisponible(p)) return false
      return patron.test((p.nombre || '').trim())
    })
    .map((p) => ({
      id: `cg-${p.id_producto}`,
      nombre: p.nombre,
      precio: p.precioEspecial,
      precioLista: p.precioLista,
      imagen: extraerImagenCompraGamer(p),
      url: null, // CompraGamer no expone slug/URL del producto en este JSON
      tienda: 'CompraGamer',
    }))
}

// Descarga (o reusa la caché) y devuelve los productos de UNA categoría.
// Nunca tira: si CompraGamer está caído o el JSON cambia de forma, devuelve []
// y loguea el error, para no romper el resto del comparador.
export async function scrapearCategoriaCompraGamer(categoriaClave) {
  try {
    const catalogo = await obtenerCatalogoCompraGamer()
    return parsearProductosCompraGamer(catalogo, categoriaClave)
  } catch (err) {
    console.error(`CompraGamer: error scrapeando categoría "${categoriaClave}":`, err)
    return []
  }
}