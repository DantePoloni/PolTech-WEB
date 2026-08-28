import puppeteer from 'puppeteer';

const UA_CHROME =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

// Categorías que vimos en el menú de Maximus. Completar cuando falten (procesador, mother, RAM, etc.)
const CATEGORIAS_MAXIMUS = {
  computadoras: 68,
  notebooks: 56,
  monitores: 59,
  gabinetes: 1,
  placasDeVideo: 48,
  accesorios: 5,
};

/**
 * Motor compartido: abre una URL de Maximus con Puppeteer, espera a que
 * carguen las tarjetas de producto (son AJAX, no vienen en el HTML inicial)
 * y extrae nombre/precio/link con los selectores confirmados el 24/08/2026.
 */
async function extraerProductosDeUrl(url) {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: "new",
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();
    await page.setUserAgent(UA_CHROME);
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 25000 });
    await page.waitForSelector('article.mxCardProduct', { timeout: 8000 }).catch(() => null);

    const resultados = await page.evaluate(() => {
      const items = [];
      const idsVistos = new Set();
      const cards = document.querySelectorAll('article.mxCardProduct');

      cards.forEach((el) => {
        const nombre = el.querySelector('h3.mxCardProduct__title')?.innerText?.trim();
        const precioTexto = el.querySelector('div.mxCardProduct__price')?.innerText?.trim();
        const link = el.querySelector('a.mxCardProduct__link')?.getAttribute('href');

        if (nombre && precioTexto) {
          const precioLimpio =
            parseFloat(precioTexto.replace(/\$/g, '').trim().replace(/\./g, '').replace(',', '.')) || 0;

          const idMatch = link?.match(/ITEM=(\d+)/);
          const id = idMatch ? `maximus-${idMatch[1]}` : `maximus-${Math.random().toString(36).substr(2, 9)}`;

          // La página a veces repite el mismo producto en más de una sección
          // (ej: "destacados" + listado principal). Nos quedamos con la primera aparición.
          if (idsVistos.has(id)) return;
          idsVistos.add(id);

          items.push({
            tienda: "Maximus",
            id,
            nombre,
            precio: precioLimpio,
            moneda: "ARS",
            sinStock: document.body.innerText.includes("Sin Stock"),
            url: link || '',
          });
        }
      });
      return items;
    });

    return resultados;
  } catch (error) {
    console.error(`Error en Maximus con Puppeteer (${url}):`, error.message);
    return [];
  } finally {
    if (browser) await browser.close();
  }
}

/**
 * Busca un componente por texto libre en Maximus (usado por el Comparador de Precios).
 */
async function buscarEnMaximus(query) {
  const url = `https://www.maximus.com.ar/Productos/maximus.aspx?/CAT=-1/SCAT=-1/M=-1/BUS=${encodeURIComponent(
    query.trim()
  )}/OR=1/PAGE=1/`;
  return extraerProductosDeUrl(url);
}

/**
 * Trae los productos de UNA categoría puntual (usado por Armado de PC).
 * @param {number} catId - ver CATEGORIAS_MAXIMUS
 * @param {number} [page=1]
 */
async function obtenerCategoriaMaximus(catId, page = 1) {
  const url = `https://www.maximus.com.ar/Productos/maximus.aspx?/CAT=${catId}/SCAT=-1/M=-1/OR=1/PAGE=${page}/`;
  return extraerProductosDeUrl(url);
}

export { buscarEnMaximus, obtenerCategoriaMaximus, CATEGORIAS_MAXIMUS };