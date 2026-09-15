// src/utils/scrapers/index.js
// Punto de entrada único para las tiendas nuevas del comparador/armador.
// Mexx quedó afuera: sus productos figuran todos como "no disponible", así
// que no tiene sentido scrapearla por ahora.

import { scrapearCategoriaVenex, CATEGORIAS_VENEX, TIENDA as TIENDA_VENEX } from './Venex.js'
import { scrapearCategoriaCompraGamer, TIENDA as TIENDA_COMPRAGAMER } from './Compragamer.js'

// Categorías que soporta el armador/comparador. CompraGamer no tiene URLs
// por categoría (es un único JSON con todo), así que sus categorías
// "soportadas" son simplemente todas las que puede reconocer por nombre.
const CATEGORIAS_ARMADOR = [
  'procesador',
  'motherboard',
  'ram',
  'almacenamiento',
  'placaDeVideo',
  'gabinete',
  'fuente',
]

export const TIENDAS_NUEVAS = [
  {
    nombre: TIENDA_VENEX,
    scrapear: scrapearCategoriaVenex,
    categoriasSoportadas: Object.keys(CATEGORIAS_VENEX),
  },
  {
    nombre: TIENDA_COMPRAGAMER,
    scrapear: scrapearCategoriaCompraGamer,
    categoriasSoportadas: CATEGORIAS_ARMADOR,
  },
]

// Trae los productos de UNA categoría en TODAS las tiendas nuevas a la vez.
// Usa Promise.allSettled para que si una tienda falla, las demás igual
// devuelvan resultados (no se cae todo por un problema puntual de una).
export async function scrapearCategoriaEnTiendasNuevas(categoriaClave) {
  const tiendasQueSoportan = TIENDAS_NUEVAS.filter((t) => t.categoriasSoportadas.includes(categoriaClave))

  const resultados = await Promise.allSettled(
    tiendasQueSoportan.map((t) => t.scrapear(categoriaClave))
  )

  const productos = []
  resultados.forEach((r, i) => {
    if (r.status === 'fulfilled') {
      productos.push(...r.value)
    } else {
      console.error(`${tiendasQueSoportan[i].nombre}: fallo scrapeando "${categoriaClave}":`, r.reason)
    }
  })

  return productos
}

// Busca por texto libre (para el Comparador de Precios) en TODAS las tiendas
// nuevas. Antes esto traía SIEMPRE las 7 categorías completas sin importar
// qué se buscara (por eso tardaba 8-16s) — ahora primero detectamos a qué
// categoría(s) pertenece el término buscado y solo traemos esas. Si no
// reconoce ninguna pista, cae a buscar en todas (mejor lento que vacío).
const PISTAS_CATEGORIA = {
  procesador: /procesador|ryzen|\bcore i[3579]\b|\bcpu\b|athlon|pentium|celeron/i,
  motherboard: /motherboard|\bmother\b|placa madre|chipset|\bb550\b|\bb650\b|\bx570\b|\bx670\b/i,
  ram: /\bram\b|ddr3|ddr4|ddr5|memoria/i,
  almacenamiento: /\bssd\b|\bhdd\b|nvme|disco|m\.2|almacenamiento|\brigido\b/i,
  placaDeVideo: /placa de video|\bgpu\b|rtx\s?\d{3,4}|gtx\s?\d{3,4}|rx\s?\d{3,4}|radeon|geforce|tarjeta de video/i,
  gabinete: /gabinete/i,
  fuente: /\bfuente\b|\bpsu\b|80 plus|80plus/i,
}

export async function buscarEnTiendasNuevas(termino) {
  const terminoNorm = (termino || '').trim().toLowerCase()
  if (!terminoNorm) return []

  let categoriasCandidatas = CATEGORIAS_ARMADOR.filter((cat) => PISTAS_CATEGORIA[cat]?.test(terminoNorm))
  if (categoriasCandidatas.length === 0) categoriasCandidatas = CATEGORIAS_ARMADOR

  const resultadosPorCategoria = await Promise.allSettled(
    categoriasCandidatas.map((cat) => scrapearCategoriaEnTiendasNuevas(cat))
  )

  const todos = resultadosPorCategoria
    .filter((r) => r.status === 'fulfilled')
    .flatMap((r) => r.value)

  return todos.filter((p) => (p.nombre || '').toLowerCase().includes(terminoNorm))
}