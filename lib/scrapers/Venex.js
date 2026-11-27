// lib/scrapers/Venex.js
import * as cheerio from 'cheerio'

const BASE_URL = 'https://www.venex.com.ar'
export const TIENDA = 'Venex'

export const CATEGORIAS_VENEX = {
  procesador: ['componentes-de-pc/microprocesadores'],
  motherboard: ['componentes-de-pc/motherboards'],
  ram: ['componentes-de-pc/memorias-ram'],
  almacenamiento: ['componentes-de-pc/discos-solidos-ssd', 'componentes-de-pc/discos-duros-mecanicos'],
  placaDeVideo: ['componentes-de-pc/placas-de-video'],
  gabinete: ['componentes-de-pc/gabinetes'],
  fuente: ['componentes-de-pc/fuentes'],
}

function parsearPrecio(texto = '') {
  const match = texto.match(/\$\s*([\d.]+)/)
  if (!match) return null
  return parseInt(match[1].replace(/\./g, ''), 10)
}

export function parsearProductosVenex(html, categoriaClave) {
  const $ = cheerio.load(html)
  const productos = []
  const vistos = new Set()

  $('a[href$=".html"]').each((_, el) => {
    const href = $(el).attr('href')
    if (!href || (!href.includes('/componentes-de-pc/') && !href.match(/\.html$/))) return
    
    const url = href.startsWith('http') ? href : `${BASE_URL}${href}`
    if (vistos.has(url)) return

    // ✅ CORREGIDO: Búsqueda robusta del contenedor que tenga la imagen
    let card = $(el).closest('.product-box, .product-item, .item, .col-md-3, .col-sm-4, .col-xs-6, .col-lg-3')
    
    // Si el contenedor por clase no tiene imagen, subimos en el DOM hasta encontrar el primer ancestro que sí la tenga
    if (card.find('img').length === 0) {
      card = $(el).parents().filter((i, parent) => $(parent).find('img').length > 0).first()
    }

    const textoContenedor = card.text()
    const precio = parsearPrecio(textoContenedor)
    if (!precio) return

    let nombre = $(el).text().trim()
    if (!nombre) {
      nombre = card.find('h1, h2, h3, h4, .product-name, .product-title').first().text().trim()
    }
    if (!nombre || nombre.length < 3) return

    // Extraer la imagen del card encontrado
    const imgEl = card.find('img').first()
    const atributosCandidatos = [
      imgEl.attr('data-src'),
      imgEl.attr('data-lazy-src'),
      imgEl.attr('data-lazy'),
      imgEl.attr('data-original'),
      imgEl.attr('data-zoom-image'),
      imgEl.attr('data-original-src'),
      imgEl.attr('data-srcset')?.split(/[,\s]+/)[0],
      imgEl.attr('src'),
    ]

    let imagen = ''
    for (const candidato of atributosCandidatos) {
      if (!candidato) continue
      if (candidato.startsWith('data:')) continue
      if (/(\/|^)(blank|placeholder|loading|lazy|spacer|1x1|pixel|transparent)\.\w{2,4}$/i.test(candidato)) continue
      if (candidato.length < 10) continue
      
      imagen = candidato
      break
    }

    if (imagen && !imagen.startsWith('http')) {
      imagen = imagen.startsWith('/') ? `${BASE_URL}${imagen}` : `${BASE_URL}/${imagen}`
    }

    // Debug temporal (puedes borrar estas 2 líneas cuando funcione)
    if (!imagen && nombre) {
      console.warn(`[Venex] Sin imagen para: ${nombre}`)
    }

    vistos.add(url)
    productos.push({
      id: url.split('/').pop().replace('.html', ''),
      nombre,
      precio,
      imagen: imagen || null,
      url,
      tienda: 'Venex',
    })
  })
  return productos
}

async function scrapearSlugVenex(slug, categoriaClave, { maxPaginas = 15 } = {}) {
  const productos = []
  let pagina = 1
  while (pagina <= maxPaginas) {
    const url = `${BASE_URL}/${slug}?limit=96&page=${pagina}`
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
    })
    if (!res.ok) break
    const html = await res.text()
    const productosPagina = parsearProductosVenex(html, categoriaClave)
    if (productosPagina.length === 0) break
    productos.push(...productosPagina)
    if (productosPagina.length < 96) break
    pagina += 1
  }
  return productos
}

export async function scrapearCategoriaVenex(categoriaClave, opciones = {}) {
  const slugs = CATEGORIAS_VENEX[categoriaClave]
  if (!slugs) {
    console.error(`Venex: categoría desconocida "${categoriaClave}"`)
    return []
  }
  try {
    const resultadosPorSlug = await Promise.all(
      slugs.map((slug) => scrapearSlugVenex(slug, categoriaClave, opciones))
    )
    return resultadosPorSlug.flat()
  } catch (err) {
    console.error(`Venex: error scrapeando categoría "${categoriaClave}":`, err)
    return []
  }
}