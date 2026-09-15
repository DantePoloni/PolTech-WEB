// lib/scrapers/Maximus.js
// Scraper para Maximus (maximus.com.ar).
//
// Maximus renderiza con Vue.js del lado del cliente, por lo que necesitamos
// Puppeteer (un browser headless real que ejecute JS) para obtener los
// productos renderizados.
//
// OPTIMIZACIÓN: en vez de lanzar su propio Chrome, acepta un browser
// ya existente como parámetro. buscar.js y opciones.js le pasan el mismo
// browser que ya lanzaron para FullH4rd — así solo hay UN Chrome corriendo
// para los dos scrapers, no dos. Esto ahorra 3-5s de overhead.

import puppeteer from 'puppeteer'

const BASE_URL = 'https://www.maximus.com.ar'
const UA_CHROME =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'

export const CATEGORIAS_MAXIMUS = {
  computadoras: 68,
  notebooks: 56,
  monitores: 59,
  gabinetes: 1,
  placasDeVideo: 48,
  accesorios: 5,
  procesadores: 52,
  motherboards: 47,
  memorias: 50,
  almacenamiento: 53,
  fuentes: 7,
}

async function prepararPaginaMaximus(browser) {
  const page = await browser.newPage()
  await page.setUserAgent(UA_CHROME)
  await page.setRequestInterception(true)

  page.on('request', (req) => {
    const resourceType = req.resourceType()
    // Bloqueamos fuentes y media; para imágenes respondemos vacío para
    // que Vue pueda establecer los atributos sin que el browser descargue.
    if (['font', 'media'].includes(resourceType)) {
      req.abort()
    } else if (resourceType === 'image') {
      req.respond({ status: 200, body: Buffer.alloc(0), contentType: 'image/png' })
    } else {
      req.continue()
    }
  })

  return page
}

async function extraerProductosDeUrl(url, browserExistente = null) {
  let browser = browserExistente
  let esBrowserPropio = false

  try {
    if (!browser) {
      browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
      })
      esBrowserPropio = true
    }

    const page = await prepararPaginaMaximus(browser)
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 })
    await page.waitForSelector('article.mxCardProduct', { timeout: 8000 }).catch(() => null)

    const resultados = await page.evaluate(() => {
      const items = []
      const idsVistos = new Set()
      const cards = document.querySelectorAll('article.mxCardProduct')

      cards.forEach((el) => {
        const nombre = el.querySelector('h3.mxCardProduct__title')?.innerText?.trim()
        const precioTexto = el.querySelector('div.mxCardProduct__price')?.innerText?.trim()
        const link = el.querySelector('a.mxCardProduct__link')?.getAttribute('href')

        // Imagen: probar múltiples atributos de lazy-load; descartar data-URIs
        const imgEl = el.querySelector('img')
        const atributos = ['data-src', 'data-lazy-src', 'data-lazy', 'data-original', 'src']
        let imagen = ''
        for (const attr of atributos) {
          const val = imgEl?.getAttribute(attr)
          if (val && !val.startsWith('data:') && val.length > 10) { imagen = val; break }
        }
        if (imagen && !imagen.startsWith('http')) {
          imagen = imagen.startsWith('/') ? `https://www.maximus.com.ar${imagen}` : `https://www.maximus.com.ar/${imagen}`
        }

        if (nombre && precioTexto) {
          const precioLimpio =
            parseFloat(precioTexto.replace(/\$/g, '').trim().replace(/\./g, '').replace(',', '.')) || 0

          const idMatch = link?.match(/ITEM=(\d+)/)
          const id = idMatch ? `maximus-${idMatch[1]}` : `maximus-${Math.random().toString(36).substr(2, 9)}`

          if (idsVistos.has(id)) return
          idsVistos.add(id)

          items.push({
            tienda: 'Maximus',
            id,
            nombre,
            precio: precioLimpio,
            moneda: 'ARS',
            imagen: imagen || null,
            url: link ? (link.startsWith('http') ? link : `https://www.maximus.com.ar/${link.replace(/^\//, '')}`) : '',
          })
        }
      })
      return items
    })

    await page.close()
    return resultados
  } catch (error) {
    console.error(`Error en Maximus (${url}):`, error.message)
    return []
  } finally {
    if (esBrowserPropio && browser) {
      await browser.close()
    }
  }
}

// Busca por texto libre — el browser puede ser compartido con FullH4rd
async function buscarEnMaximus(query, browser = null) {
  const url = `${BASE_URL}/Productos/maximus.aspx?/CAT=-1/SCAT=-1/M=-1/BUS=${encodeURIComponent(query.trim())}/OR=1/PAGE=1/`
  return extraerProductosDeUrl(url, browser)
}

// Trae productos por categoría (para el armador) — el browser puede ser compartido
async function obtenerCategoriaMaximus(catId, page = 1, browser = null) {
  const url = `${BASE_URL}/Productos/maximus.aspx?/CAT=${catId}/SCAT=-1/M=-1/OR=1/PAGE=${page}/`
  return extraerProductosDeUrl(url, browser)
}

export { buscarEnMaximus, obtenerCategoriaMaximus }