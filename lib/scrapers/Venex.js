// src/utils/scrapers/venex.js
// Scraper para Venex (venex.com.ar) — el sitio renderiza los productos
// directo en el HTML (no usa AJAX para el listado), así que esto funciona
// con un fetch + cheerio normal, sin navegador headless.
//
// OJO: estos selectores están armados en base a patrones robustos
// (el link del producto siempre termina en .html dentro de la categoría,
// y el precio siempre aparece como "$ 123.456" cerca del link) porque no
// pude inspeccionar el HTML crudo real del sitio (solo vi la versión ya
// convertida a texto). Si algo no matchea bien en la práctica, mandame
// el "Ver código fuente" (Ctrl+U) de una página de categoría real y te
// dejo los selectores exactos.

import * as cheerio from 'cheerio'

const BASE_URL = 'https://www.venex.com.ar'
export const TIENDA = 'Venex'

// Mapeo de categorías del armador -> slugs de categoría en Venex.
// Es un array porque alguna categoría del armador junta más de una
// subcategoría real de Venex (ej: "almacenamiento" = SSD + discos mecánicos).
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
  // "$ 439.999" -> 439999
  const match = texto.match(/\$\s*([\d.]+)/)
  if (!match) return null
  return parseInt(match[1].replace(/\./g, ''), 10)
}

// Extrae los productos de UNA página de categoría ya descargada (HTML crudo)
export function parsearProductosVenex(html, categoriaClave) {
  const $ = cheerio.load(html)
  const productos = []
  const vistos = new Set()

  // Cada producto es un <a> cuyo href termina en .html dentro de la categoría.
  // Subimos al contenedor común (closest a un bloque razonable) para sacar
  // de ahí el nombre y el precio, evitando depender de una clase puntual.
  $('a[href$=".html"]').each((_, el) => {
    const href = $(el).attr('href')
    if (!href || !href.includes('/componentes-de-pc/') && !href.match(/\.html$/)) return

    const url = href.startsWith('http') ? href : `${BASE_URL}${href}`
    if (vistos.has(url)) return

    // Subimos unos niveles buscando el bloque que contenga tanto el nombre
    // como el precio (evita capturar links sueltos de menú/footer)
    const contenedor = $(el).closest('div, li, article')
    const textoContenedor = contenedor.text()

    const precio = parsearPrecio(textoContenedor)
    if (!precio) return // si no hay precio cerca, no es una card de producto

    // El nombre suele venir en el texto del link, o en un <h3>/<h2> dentro del contenedor
    let nombre = $(el).text().trim()
    if (!nombre) {
      nombre = contenedor.find('h1, h2, h3, h4').first().text().trim()
    }
    if (!nombre || nombre.length < 3) return

    // Imagen del producto: Venex usa lazy-loading, así que la URL real
    // suele estar en data-src o data-lazy-src y NO en src (que es un
    // placeholder transparente). Probamos múltiples atributos en orden
    // de prioridad; si la URL resultante parece un placeholder (data-URI
    // o GIF de 1px), la descartamos.
    const imgEl = contenedor.find('img').first()
    const atributosCandidatos = [
      imgEl.attr('data-src'),
      imgEl.attr('data-lazy-src'),
      imgEl.attr('data-lazy'),
      imgEl.attr('data-original'),
      imgEl.attr('data-zoom-image'),
      imgEl.attr('data-original-src'),
      imgEl.attr('data-srcset')?.split(/[,\s]+/)[0], // primer elemento del srcset
      imgEl.attr('src'),
    ]

    let imagen = ''
    for (const candidato of atributosCandidatos) {
      if (!candidato) continue
      // Descartar data-URIs (base64 placeholders) y rutas vacías
      if (candidato.startsWith('data:')) continue
      // Descartar GIFs de 1px (nombre de archivo de placeholder típico)
      if (/(\/|^)(blank|placeholder|loading|lazy|spacer|1x1|pixel|transparent)\.\w{2,4}$/i.test(candidato)) continue
      imagen = candidato
      break
    }

    if (imagen && !imagen.startsWith('http')) {
      imagen = imagen.startsWith('/') ? `${BASE_URL}${imagen}` : `${BASE_URL}/${imagen}`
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

// Descarga TODAS las páginas de UN slug de Venex (sigue la paginación ?page=N)
async function scrapearSlugVenex(slug, categoriaClave, { maxPaginas = 15 } = {}) {
  const productos = []
  let pagina = 1

  while (pagina <= maxPaginas) {
    const url = `${BASE_URL}/${slug}?limit=96&page=${pagina}`
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    })

    if (!res.ok) break

    const html = await res.text()
    const productosPagina = parsearProductosVenex(html, categoriaClave)

    if (productosPagina.length === 0) break // no hay más páginas

    productos.push(...productosPagina)

    // Si esta página trajo menos del límite pedido, es la última
    if (productosPagina.length < 96) break

    pagina += 1
  }

  return productos
}

// Descarga TODOS los slugs que componen una categoría del armador y los junta.
// Nunca tira: si Venex está caído o cambia algo, devuelve [] y loguea el error,
// para que un fallo acá no rompa el resto del comparador.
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