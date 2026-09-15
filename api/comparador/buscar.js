import puppeteer from 'puppeteer';
import { buscarEnFullH4rd, lanzarBrowserFullH4rd } from "../../lib/scrapers/Fullh4rd.js";
import { buscarEnMaximus } from "../../lib/scrapers/Maximus.js";
import { buscarEnTiendasNuevas } from "../../lib/scrapers/Index.js";

const RESULTADOS_POR_PAGINA = 12;

// Caché simple en memoria para local/servidor (duración: 30 minutos)
const cacheBusquedas = new Map();
const TTL_CACHE_MS = 30 * 60 * 1000;

// Tiempo máximo que esperamos por cada scraper antes de descartarlo y
// continuar con los que ya terminaron. Así el usuario siempre recibe
// respuesta en <= TIMEOUT_MS + overhead de red (~8 segundos en total).
const TIMEOUT_SCRAPER_MS = 7000;

/**
 * Wrappea una promesa con un timeout. Si la promesa no resuelve a tiempo,
 * devuelve el valor por defecto en lugar de rechazar, para que Promise.all
 * pueda continuar con los scrapers que sí terminaron.
 */
function conTimeout(promesa, ms, valorPorDefecto, label) {
  let timer;
  const timeoutPromesa = new Promise((resolve) => {
    timer = setTimeout(() => {
      console.warn(`[buscar] Timeout (${ms}ms) alcanzado para: ${label}`);
      resolve(valorPorDefecto);
    }, ms);
  });
  return Promise.race([promesa, timeoutPromesa]).finally(() => clearTimeout(timer));
}

/**
 * Descarta computadoras completas, combos o notebooks si el usuario
 * estaba buscando un componente específico (ej: "SSD", "RTX 3060", "AM4").
 */
function esResultadoRelevante(nombreProducto, query) {
  const queryLower = query.toLowerCase();
  const nombreLower = nombreProducto.toLowerCase();

  // Si el usuario buscó explícitamente "pc", "gamer", "notebook", etc., no filtramos.
  const buscaEquipoCompleto = /\b(pc|gamer|armada|equipo|notebook|laptop|combo)\b/i.test(queryLower);

  if (!buscaEquipoCompleto) {
    // Si no buscó equipos completos, descartamos armados
    const esEquipoCompleto = /\b(pc gamer|pc armada|equipo|combo|notebook)\b/i.test(nombreLower);
    if (esEquipoCompleto) {
      return false;
    }
  }

  return true;
}

export default async function handler(req, res) {
  const { q, page = "1", order = "asc" } = req.query;

  if (!q || !q.trim()) {
    return res.status(400).json({ error: "Falta el parámetro de búsqueda (q)" });
  }

  const queryLimpia = q.trim().toLowerCase();
  const paginaActual = Math.max(1, parseInt(page, 10) || 1);
  const cacheKey = `${queryLimpia}`;

  // 1. Verificar si tenemos el resultado en Caché
  const cacheGuardado = cacheBusquedas.get(cacheKey);
  let resultadosBase = [];
  let errores = {};

  if (cacheGuardado && (Date.now() - cacheGuardado.timestamp < TTL_CACHE_MS)) {
    resultadosBase = cacheGuardado.data;
  } else {
    // 2. Si no está en caché, ejecutamos el scraper.
    //
    // OPTIMIZACIÓN DE BROWSER: antes se lanzaban DOS Chrome en paralelo
    // (uno normal para Maximus, uno con stealth para FullH4rd). Ahora
    // lanzamos UN SOLO browser con stealth y se lo pasamos a ambos.
    // FullH4rd necesita stealth para Cloudflare; Maximus no tiene esa
    // protección y acepta cualquier browser sin stealth igual.
    // Resultado: ahorramos 3-5s del segundo launch de Chrome.
    let browser;

    try {
      browser = await lanzarBrowserFullH4rd();

      const [fullh4rd, maximus, tiendasNuevas] = await Promise.all([
        conTimeout(
          buscarEnFullH4rd(queryLimpia, browser).catch((err) => {
            errores.fullh4rd = err.message || String(err);
            console.error("Error buscando en FullH4rd:", err);
            return [];
          }),
          TIMEOUT_SCRAPER_MS,
          [],
          'FullH4rd'
        ),
        conTimeout(
          buscarEnMaximus(queryLimpia, browser).catch((err) => {
            errores.maximus = err.message || String(err);
            console.error("Error buscando en Maximus:", err);
            return [];
          }),
          TIMEOUT_SCRAPER_MS,
          [],
          'Maximus'
        ),
        conTimeout(
          buscarEnTiendasNuevas(queryLimpia).catch((err) => {
            errores.tiendasNuevas = err.message || String(err);
            console.error("Error buscando en Venex/CompraGamer:", err);
            return [];
          }),
          TIMEOUT_SCRAPER_MS,
          [],
          'Venex/CompraGamer'
        ),
      ]);

      console.log(`[buscar] "${queryLimpia}" -> fullh4rd:${fullh4rd.length} maximus:${maximus.length} nuevas:${tiendasNuevas.length}`, Object.keys(errores).length ? errores : '');

      // Unir resultados y validar precios
      resultadosBase = [...fullh4rd, ...maximus, ...tiendasNuevas].filter(
        (r) => typeof r.precio === "number" && !isNaN(r.precio)
      );

      // Guardar en caché si obtuvimos resultados
      if (resultadosBase.length > 0) {
        cacheBusquedas.set(cacheKey, {
          timestamp: Date.now(),
          data: resultadosBase,
        });
      }
    } catch (err) {
      return res.status(500).json({
        error: "No pudimos buscar los precios. Probá de nuevo en un rato.",
        _debug: { errorGeneral: err.message || String(err) },
      });
    } finally {
      if (browser) await browser.close();
    }
  }

  // 3. Filtrar "PC Gamer" y productos irrelevantes
  const resultadosFiltrados = resultadosBase.filter((prod) =>
    esResultadoRelevante(prod.nombre, queryLimpia)
  );

  // 4. Ordenamiento
  resultadosFiltrados.sort((a, b) =>
    order === "desc" ? b.precio - a.precio : a.precio - b.precio
  );

  // 5. Paginación
  const total = resultadosFiltrados.length;
  const totalPaginas = Math.max(1, Math.ceil(total / RESULTADOS_POR_PAGINA));
  const inicio = (paginaActual - 1) * RESULTADOS_POR_PAGINA;
  const pagina = resultadosFiltrados.slice(inicio, inicio + RESULTADOS_POR_PAGINA);

  // Configurar headers de Vercel Edge Caching (si desplegás en Vercel)
  res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=86400');

  return res.status(200).json({
    resultados: pagina,
    total,
    totalPaginas,
    page: paginaActual,
    order,
    _cached: !!cacheGuardado,
    ...(Object.keys(errores).length > 0 ? { _erroresPorTienda: errores } : {}),
  });
}