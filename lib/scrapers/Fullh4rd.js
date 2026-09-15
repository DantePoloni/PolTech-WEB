import puppeteerExtra from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';

// FullH4rd tiene protección Cloudflare activa (confirmado: bloquea requests
// que detecta como automatizadas, específicamente en /buscar). El plugin
// stealth disimula las señales típicas que delatan a Puppeteer
// (navigator.webdriver, plugins vacíos, etc.) para poder pasar esa detección.
puppeteerExtra.use(StealthPlugin());

// Exportado para que quien orquesta varias llamadas a FullH4rd (opciones.js,
// buscar.js) pueda abrir UN SOLO browser con stealth y pasárselo a todas,
// en vez de que cada llamada abra el suyo (eso es lo que causaba que se
// abrieran 3+ Chrome en paralelo solo para categorizar "procesador").
async function lanzarBrowserFullH4rd() {
  return puppeteerExtra.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
  });
}

const BASE_URL = "https://fullh4rd.com.ar";
const UA_CHROME =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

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
  const match = texto.match(/[\d.,]+/);
  if (!match) return null;

  let limpio = match[0];
  if (limpio.includes(",") && limpio.includes(".")) {
    limpio = limpio.replace(/\./g, "").replace(",", ".");
  } else if (limpio.includes(".")) {
    limpio = limpio.replace(/\./g, "");
  } else if (limpio.includes(",")) {
    limpio = limpio.replace(",", ".");
  }

  const num = parseFloat(limpio);
  return isNaN(num) ? null : num;
}

async function prepararPagina(browser) {
  const page = await browser.newPage();
  await page.setUserAgent(UA_CHROME);

  // Bloqueamos imágenes/fuentes/media para no descargar archivos pesados,
  // PERO respondemos con un cuerpo vacío (en vez de abortar) para que el
  // JS de la página pueda procesar atributos lazy-load como data-src sin
  // que Chromium cancele la solicitud antes de que el DOM la procese.
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const resourceType = req.resourceType();
    if (['font', 'media'].includes(resourceType)) {
      req.abort();
    } else if (resourceType === 'image') {
      // Responder con imagen vacía: así el JS del sitio no detecta un abort
      // y puede establecer el src/data-src en el DOM normalmente.
      req.respond({ status: 200, body: Buffer.alloc(0), contentType: 'image/png' });
    } else {
      req.continue();
    }
  });

  return page;
}

// Extrae productos de una página de CATEGORÍA (ej: /cat/192/amd-am4/1).
// Estas usan contenedores <div class="item">.
function extraerDeCategoria() {
  const items = [];
  const idsVistos = new Set();

  document.querySelectorAll('div.item').forEach((el) => {
    const link = el.querySelector('a')?.getAttribute('href');
    const nombre = el.querySelector('h3')?.innerText?.trim();
    const priceEl = el.querySelector('.price');
    const promoEl = priceEl?.querySelector('.price-promo');
    const promoTexto = promoEl?.innerText?.trim() || '';
    let precioActualTexto = priceEl?.innerText?.trim() || '';
    if (promoTexto) precioActualTexto = precioActualTexto.replace(promoTexto, '').trim();

    const imgEl = el.querySelector('img');
    // Probar múltiples atributos de lazy-load; descartar data-URIs
    const atributos = ['data-src', 'data-lazy-src', 'data-lazy', 'data-original', 'src'];
    let imagen = '';
    for (const attr of atributos) {
      const val = imgEl?.getAttribute(attr);
      if (val && !val.startsWith('data:') && val.length > 10) { imagen = val; break; }
    }
    if (imagen && !imagen.startsWith('http')) {
      imagen = imagen.startsWith('/') ? `https://fullh4rd.com.ar${imagen}` : `https://fullh4rd.com.ar/${imagen}`;
    }

    if (nombre && precioActualTexto && link) {
      const idMatch = link.match(/\/prod\/(\d+)\//);
      const id = idMatch ? `fullh4rd-${idMatch[1]}` : `fullh4rd-${Math.random().toString(36).substr(2, 9)}`;

      if (idsVistos.has(id)) return;
      idsVistos.add(id);

      items.push({
        tienda: "FullH4rd",
        id,
        nombre,
        imagen,
        precioTexto: precioActualTexto,
        precioListaTexto: promoTexto || null,
        url: link.startsWith('http') ? link : `https://fullh4rd.com.ar${link}`,
      });
    }
  });
  return items;
}

// Extrae productos de una página de BÚSQUEDA (/buscar?q=...).
// Estas usan contenedores <article class="results-card">.
function extraerDeBusqueda() {
  const items = [];
  const idsVistos = new Set();

  document.querySelectorAll('article.results-card').forEach((el) => {
    const linkEl = el.querySelector('.results-card__title-link') || el.querySelector('a[href*="/prod/"]');
    const link = linkEl?.getAttribute('href');
    const nombre = el.querySelector('.results-card__title-link')?.innerText?.trim();

    const precioActualTexto = el.querySelector('.results-card__price-current')?.innerText?.trim() || '';
    const precioListaTexto = el.querySelector('.results-card__price-list')?.innerText?.trim() || '';

    // Buscar imagen con múltiples atributos de lazy-load; descartar data-URIs
    const imgEl = el.querySelector('.results-card__image, img');
    const atributos = ['data-src', 'data-lazy-src', 'data-lazy', 'data-original', 'src'];
    let imagen = '';
    for (const attr of atributos) {
      const val = imgEl?.getAttribute(attr);
      if (val && !val.startsWith('data:') && val.length > 10) { imagen = val; break; }
    }
    if (imagen && !imagen.startsWith('http')) {
      imagen = imagen.startsWith('/') ? `https://fullh4rd.com.ar${imagen}` : `https://fullh4rd.com.ar/${imagen}`;
    }

    if (nombre && precioActualTexto && link) {
      const idMatch = link.match(/\/prod\/(\d+)\//);
      const id = idMatch ? `fullh4rd-${idMatch[1]}` : `fullh4rd-${Math.random().toString(36).substr(2, 9)}`;

      if (idsVistos.has(id)) return;
      idsVistos.add(id);

      items.push({
        tienda: "FullH4rd",
        id,
        nombre,
        imagen,
        precioTexto: precioActualTexto,
        precioListaTexto: precioListaTexto || null,
        url: link.startsWith('http') ? link : `https://fullh4rd.com.ar${link}`,
      });
    }
  });
  return items;
}

async function navegarYExtraer(url, selectorEspera, funcionExtractora, browserExistente = null) {
  // Si nos pasan un browser (con stealth, lanzado por lanzarBrowserFullH4rd),
  // lo reusamos. Si no, abrimos uno propio para esta sola llamada — pero eso
  // es más lento, conviene siempre pasar un browser compartido cuando se
  // hacen varias llamadas seguidas (ver lanzarBrowserFullH4rd más arriba).
  let browser = browserExistente;
  let esBrowserPropio = false;

  try {
    if (!browser) {
      browser = await lanzarBrowserFullH4rd();
      esBrowserPropio = true;
    }

    const page = await prepararPagina(browser);
    // Esperamos a que la red esté más tranquila (no solo domcontentloaded),
    // para darle tiempo al challenge de Cloudflare de resolverse si aparece.
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

    const selectorEncontrado = await page.waitForSelector(selectorEspera, { timeout: 12000 }).catch(() => null);
    if (!selectorEncontrado) {
      console.warn(`FullH4rd: no aparecieron productos (${selectorEspera}) en ${url} — revisar si la URL es correcta, si cambió el HTML, o si hubo bloqueo anti-bot.`);
    }

    const productos = await page.evaluate(funcionExtractora);
    await page.close();

    return productos.map((p) => ({
      ...p,
      precio: parsePrecioARS(p.precioTexto),
      precioLista: parsePrecioARS(p.precioListaTexto),
      moneda: "ARS",
      precioTexto: undefined,
      precioListaTexto: undefined,
    }));
  } catch (error) {
    console.error(`Error en FullH4rd (${url}):`, error.message);
    return [];
  } finally {
    if (esBrowserPropio && browser) {
      await browser.close();
    }
  }
}

async function fetchFullH4rdCategoryPage(categoria, page = 1, browser = null) {
  const url = `${BASE_URL}/cat/${categoria.id}/${categoria.slug}/${page}`;
  const productos = await navegarYExtraer(url, 'div.item', extraerDeCategoria, browser);
  return { productos, totalProductos: null };
}

async function buscarEnFullh4rd(query, browser = null) {
  const url = `${BASE_URL}/buscar?q=${encodeURIComponent(query.trim())}`;
  return navegarYExtraer(url, 'article.results-card', extraerDeBusqueda, browser);
}

export {
  CATEGORIAS_FULLH4RD,
  fetchFullH4rdCategoryPage,
  buscarEnFullh4rd,
  buscarEnFullh4rd as buscarEnFullH4rd,
  lanzarBrowserFullH4rd,
  parsePrecioARS,
};