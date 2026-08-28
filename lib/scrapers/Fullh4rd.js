/**
 * Scraper para FullH4rd (fullh4rd.com.ar)
 *
 * IMPORTANTE - Historial de decisiones (24/08/2026):
 * 1. Las URLs de categoría reales son /cat/{ID}/{slug}/{página} (con ID
 *    numérico interno), NO las rutas "bonitas" tipo /microprocesador/amd-am4.
 * 2. Esas rutas /cat/{ID}/... están protegidas contra pedidos simples tipo
 *    axios/fetch (403), pero sí dejan pasar Puppeteer.
 * 3. OJO: /cat/{ID}/{slug}/{página} usa una plantilla HTML DISTINTA a la de
 *    búsqueda (/cat/search/...). Confirmado con HTML real el 24/08/2026:
 *
 *    Categoría (/cat/{id}/{slug}/{página}):
 *    <div class="item product-list">
 *      <a href="/prod/{id}/{slug}">
 *        <div class="info">
 *          <h3>NOMBRE</h3>
 *          <div class="price">$PRECIO ACTUAL <span class="price-promo">$PRECIO LISTA</span></div>
 *        </div>
 *      </a>
 *    </div>
 *
 *    Búsqueda (/cat/search/...):
 *    <article class="results-card">
 *      <a class="results-card__title-link">...
 *      <h2 class="results-card__title">NOMBRE</h2>
 *      <p class="results-card__price-current">$PRECIO</p>
 *      <p class="results-card__price-list">$PRECIO LISTA</p>
 *    </article>
 *
 *    Por eso hay DOS funciones de extracción separadas, una por plantilla.
 *
 * Requiere: npm install puppeteer
 */

import puppeteer from 'puppeteer';

const BASE_URL = "https://fullh4rd.com.ar";
const UA_CHROME =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

// Categorías -> { id, slug } reales de FullH4rd, confirmadas con búsquedas del 24/08/2026.
const CATEGORIAS_FULLH4RD = {
  procesadorAMD4: { id: 192, slug: "amd-am4" },
  procesadorAMD5: { id: 390, slug: "amd-am5" },
  procesadorIntel1700: { id: 384, slug: "intel-1700" },
  motherboardAM4: { id: 198, slug: "mb-amd-am4" },
  motherboardAM5: { id: 389, slug: "mb-amd-am5" },
  memoriasDDR4: { id: 272, slug: "memoria-dim-ddr4-3200-mhz" },
  memoriasDDR5: { id: 386, slug: "memoria-dim-ddr5" },
  discosSSD: { id: 185, slug: "discos-ssd" },
  discosSATA: { id: 19, slug: "discos-sata" },
  placasVideoNvidia: { id: 124, slug: "nvidia" },
  placasVideoRadeon: { id: 115, slug: "radeon" },
  gabinetes: { id: 65, slug: "gabinetes-sin-fuente" },
  fuentes: { id: 211, slug: "fuentes-certificadas" },
};

function parsePrecioARS(texto) {
  if (!texto) return null;
  const limpio = texto.replace(/\$/g, "").trim().replace(/\./g, "").replace(",", ".");
  const num = parseFloat(limpio);
  return isNaN(num) ? null : num;
}

async function lanzarYAbrirPagina(url, waitUntil) {
  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage();
  await page.setUserAgent(UA_CHROME);
  await page.goto(url, { waitUntil, timeout: 20000 });
  return { browser, page };
}

/**
 * Extrae productos de una página de BÚSQUEDA (/cat/search/...),
 * que usa la plantilla "results-card".
 */
async function extraerProductosBusqueda(url) {
  let browser;
  try {
    const abierto = await lanzarYAbrirPagina(url, 'domcontentloaded');
    browser = abierto.browser;
    const page = abierto.page;

    await page.waitForSelector('article.results-card', { timeout: 8000 }).catch(() => null);

    const productos = await page.evaluate(() => {
      const items = [];
      const idsVistos = new Set();

      document.querySelectorAll('article.results-card').forEach((el) => {
        const nombre = el.querySelector('h2.results-card__title')?.innerText?.trim();
        const categoria = el.querySelector('p.results-card__meta')?.innerText?.trim();
        const precioActualTexto = el.querySelector('p.results-card__price-current')?.innerText?.trim();
        const precioListaTexto = el.querySelector('p.results-card__price-list')?.innerText?.trim();
        const link = el.querySelector('a.results-card__title-link')?.getAttribute('href');

        if (nombre && precioActualTexto && link) {
          const idMatch = link.match(/\/prod\/(\d+)\//);
          const id = idMatch ? `fullh4rd-${idMatch[1]}` : `fullh4rd-${Math.random().toString(36).substr(2, 9)}`;

          if (idsVistos.has(id)) return;
          idsVistos.add(id);

          items.push({
            tienda: "FullH4rd",
            id,
            nombre,
            categoria: categoria || null,
            precioTexto: precioActualTexto,
            precioListaTexto: precioListaTexto || null,
            url: link.startsWith('http') ? link : `https://fullh4rd.com.ar${link}`,
          });
        }
      });
      return items;
    });

    return productos.map((p) => ({
      ...p,
      precio: parsePrecioARS(p.precioTexto),
      precioLista: parsePrecioARS(p.precioListaTexto),
      moneda: "ARS",
      precioTexto: undefined,
      precioListaTexto: undefined,
    }));
  } catch (error) {
    console.error(`Error en FullH4rd búsqueda con Puppeteer (${url}):`, error.message);
    return [];
  } finally {
    if (browser) await browser.close();
  }
}

/**
 * Extrae productos de una página de CATEGORÍA (/cat/{id}/{slug}/{página}),
 * que usa la plantilla "item product-list" (distinta a la de búsqueda).
 */
async function extraerProductosCategoria(url) {
  let browser;
  try {
    const abierto = await lanzarYAbrirPagina(url, 'domcontentloaded');
    browser = abierto.browser;
    const page = abierto.page;

    await page.waitForSelector('div.item.product-list', { timeout: 8000 }).catch(() => null);

    const productos = await page.evaluate(() => {
      const items = [];
      const idsVistos = new Set();

      document.querySelectorAll('div.item.product-list').forEach((el) => {
        const link = el.querySelector('a')?.getAttribute('href');
        const nombre = el.querySelector('h3')?.innerText?.trim();
        const priceEl = el.querySelector('.price');
        const promoEl = priceEl?.querySelector('.price-promo');
        const promoTexto = promoEl?.innerText?.trim() || '';
        let precioActualTexto = priceEl?.innerText?.trim() || '';
        if (promoTexto) precioActualTexto = precioActualTexto.replace(promoTexto, '').trim();

        if (nombre && precioActualTexto && link) {
          const idMatch = link.match(/\/prod\/(\d+)\//);
          const id = idMatch ? `fullh4rd-${idMatch[1]}` : `fullh4rd-${Math.random().toString(36).substr(2, 9)}`;

          if (idsVistos.has(id)) return;
          idsVistos.add(id);

          items.push({
            tienda: "FullH4rd",
            id,
            nombre,
            precioTexto: precioActualTexto,
            precioListaTexto: promoTexto || null,
            url: link.startsWith('http') ? link : `https://fullh4rd.com.ar${link}`,
          });
        }
      });
      return items;
    });

    return productos.map((p) => ({
      ...p,
      precio: parsePrecioARS(p.precioTexto),
      precioLista: parsePrecioARS(p.precioListaTexto),
      moneda: "ARS",
      precioTexto: undefined,
      precioListaTexto: undefined,
    }));
  } catch (error) {
    console.error(`Error en FullH4rd categoría con Puppeteer (${url}):`, error.message);
    return [];
  } finally {
    if (browser) await browser.close();
  }
}

/**
 * Trae los productos de UNA categoría (usado por Armado de PC).
 * @param {{id: number, slug: string}} categoria
 * @param {number} [page=1]
 */
async function fetchFullH4rdCategoryPage(categoria, page = 1) {
  const url = `${BASE_URL}/cat/${categoria.id}/${categoria.slug}/${page}`;
  const productos = await extraerProductosCategoria(url);
  return { productos, totalProductos: null };
}

/**
 * Busca un componente por texto libre en FullH4rd (usado por el Comparador de Precios).
 */
async function buscarEnFullh4rd(query) {
  const url = `${BASE_URL}/cat/search/${encodeURIComponent(query.trim())}`;
  return extraerProductosBusqueda(url);
}

/**
 * Recorre varias páginas de una categoría. Tope de 20 páginas para no quedar en loop infinito.
 */
async function scrapearCategoriaCompleta(categoria, maxPaginas = 20) {
  const productos = [];
  let page = 1;

  while (page <= maxPaginas) {
    const { productos: productosPagina } = await fetchFullH4rdCategoryPage(categoria, page);
    if (productosPagina.length === 0) break;
    productos.push(...productosPagina);
    page++;
  }

  return productos;
}

export {
  CATEGORIAS_FULLH4RD,
  fetchFullH4rdCategoryPage,
  buscarEnFullh4rd,
  buscarEnFullh4rd as buscarEnFullH4rd,
  scrapearCategoriaCompleta,
  parsePrecioARS,
};