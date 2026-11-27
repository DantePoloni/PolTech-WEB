// lib/scrapers/Fullh4rd.js
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const BASE_URL = "https://fullh4rd.com.ar";
const UA_CHROME = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

export const CATEGORIAS_FULLH4RD = {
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

export async function lanzarBrowserFullH4rd() {
  return puppeteer.launch({
    args: [
      ...chromium.args,
      '--disable-blink-features=AutomationControlled', // Stealth manual nativo
    ],
    defaultViewport: chromium.defaultViewport,
    executablePath: await chromium.executablePath(),
    headless: chromium.headless,
  });
}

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
  
  // 🛡️ STEALTH MANUAL: Reemplaza al plugin pesado y evita el error de Vercel
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
    Object.defineProperty(navigator, 'plugins', { get: () => [1, 2, 3, 4, 5] });
    Object.defineProperty(navigator, 'languages', { get: () => ['es-AR', 'es', 'en-US', 'en'] });
  });

  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const type = req.resourceType();
    if (['stylesheet', 'image', 'font', 'media'].includes(type)) {
      req.abort();
    } else {
      req.continue();
    }
  });
  return page;
}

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
    const atributos = ['data-src', 'data-lazy-src', 'data-lazy', 'data-original', 'src'];
    let imagen = '';
    for (const attr of atributos) {
      const val = imgEl?.getAttribute(attr);
      if (val && !val.startsWith('data:') && val.length > 10) {
        if (val.includes('noimage') || val.includes('placeholder') || val.includes('sin-imagen')) continue;
        imagen = val;
        break;
      }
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
        imagen: imagen || null,
        precioTexto: precioActualTexto,
        precioListaTexto: promoTexto || null,
        url: link.startsWith('http') ? link : `https://fullh4rd.com.ar${link}`,
      });
    }
  });
  return items;
}

function extraerDeBusqueda() {
  const items = [];
  const idsVistos = new Set();
  document.querySelectorAll('article.results-card').forEach((el) => {
    const linkEl = el.querySelector('.results-card__title-link') || el.querySelector('a[href*="/prod/"]');
    const link = linkEl?.getAttribute('href');
    const nombre = el.querySelector('.results-card__title-link')?.innerText?.trim();
    const precioActualTexto = el.querySelector('.results-card__price-current')?.innerText?.trim() || '';
    const precioListaTexto = el.querySelector('.results-card__price-list')?.innerText?.trim() || '';
    
    const imgEl = el.querySelector('.results-card__image, img');
    const atributos = ['data-src', 'data-lazy-src', 'data-lazy', 'data-original', 'src'];
    let imagen = '';
    for (const attr of atributos) {
      const val = imgEl?.getAttribute(attr);
      if (!val) continue;
      if (val.startsWith('data:')) continue;
      if (val.includes('noimage') || val.includes('placeholder') || val.includes('sin-imagen')) continue;
      if (val.length < 10) continue;
      imagen = val;
      break;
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
        imagen: imagen || null,
        precioTexto: precioActualTexto,
        precioListaTexto: precioListaTexto || null,
        url: link.startsWith('http') ? link : `https://fullh4rd.com.ar${link}`,
      });
    }
  });
  return items;
}

async function navegarYExtraer(url, selectorEspera, funcionExtractora, browserExistente = null) {
  let browser = browserExistente;
  let esBrowserPropio = false;
  try {
    if (!browser) {
      browser = await lanzarBrowserFullH4rd();
      esBrowserPropio = true;
    }
    const page = await prepararPagina(browser);
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForSelector(selectorEspera, { timeout: 6000 }).catch(() => null);
    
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
    if (esBrowserPropio && browser) await browser.close();
  }
}

export async function fetchFullH4rdCategoryPage(categoria, page = 1, browser = null) {
  const url = `${BASE_URL}/cat/${categoria.id}/${categoria.slug}/${page}`;
  const productos = await navegarYExtraer(url, 'div.item', extraerDeCategoria, browser);
  return { productos, totalProductos: null };
}

export async function buscarEnFullH4rd(query, browser = null) {
  const url = `${BASE_URL}/buscar?q=${encodeURIComponent(query.trim())}`;
  return navegarYExtraer(url, 'article.results-card', extraerDeBusqueda, browser);
}