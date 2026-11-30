import { kv } from '@vercel/kv';
import { buscarEnFullH4rd, lanzarBrowserFullH4rd } from "../../lib/scrapers/Fullh4rd.js";
import { buscarEnMaximus } from "../../lib/scrapers/Maximus.js";
import { buscarEnTiendasNuevas } from "../../lib/scrapers/Index.js";

const RESULTADOS_POR_PAGINA = 12;
const TIMEOUT_SCRAPER_MS = 6000; // Reducido a 6s

function conTimeout(promesa, ms, valorPorDefecto, label) {
  let timer;
  const timeoutPromesa = new Promise((resolve) => {
    timer = setTimeout(() => {
      console.warn(`[buscar] Timeout (${ms}ms) para: ${label}`);
      resolve(valorPorDefecto);
    }, ms);
  });
  return Promise.race([promesa, timeoutPromesa]).finally(() => clearTimeout(timer));
}

function esResultadoRelevante(nombreProducto, query) {
  const queryLower = query.toLowerCase();
  const nombreLower = nombreProducto.toLowerCase();
  const buscaEquipoCompleto = /\b(pc|gamer|armada|equipo|notebook|laptop|combo)\b/i.test(queryLower);
  if (!buscaEquipoCompleto) {
    const esEquipoCompleto = /\b(pc gamer|pc armada|equipo|combo|notebook)\b/i.test(nombreLower);
    if (esEquipoCompleto) return false;
  }
  return true;
}

export default async function handler(req, res) {
  const { q, page = "1", order = "asc" } = req.query;
  if (!q || !q.trim()) return res.status(400).json({ error: "Falta el parámetro de búsqueda (q)" });

  const queryLimpia = q.trim().toLowerCase();
  const paginaActual = Math.max(1, parseInt(page, 10) || 1);
  const cacheKey = `search:${queryLimpia}:${order}`;

  const hasKv = Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);

  // 🚀 OPTIMIZACIÓN 1: Caché persistente en Vercel KV (1 hora)
  if (hasKv) {
    try {
      const cached = await kv.get(cacheKey);
      if (cached) {
        return res.status(200).json({ ...cached, _cached: true });
      }
    } catch (kvErr) {
      console.error("Error leyendo caché KV en buscar:", kvErr);
    }
  }

  let browser;
  try {
    browser = await lanzarBrowserFullH4rd();
    
    const [fullh4rd, maximus, tiendasNuevas] = await Promise.all([
      conTimeout(buscarEnFullH4rd(queryLimpia, browser).catch(() => []), TIMEOUT_SCRAPER_MS, [], 'FullH4rd'),
      conTimeout(buscarEnMaximus(queryLimpia, browser).catch(() => []), TIMEOUT_SCRAPER_MS, [], 'Maximus'),
      conTimeout(buscarEnTiendasNuevas(queryLimpia).catch(() => []), TIMEOUT_SCRAPER_MS, [], 'Venex/CompraGamer'),
    ]);

    let resultadosBase = [...fullh4rd, ...maximus, ...tiendasNuevas].filter(
      (r) => typeof r.precio === "number" && !isNaN(r.precio)
    );

    const resultadosFiltrados = resultadosBase.filter((prod) => esResultadoRelevante(prod.nombre, queryLimpia));
    resultadosFiltrados.sort((a, b) => order === "desc" ? b.precio - a.precio : a.precio - b.precio);

    const total = resultadosFiltrados.length;
    const totalPaginas = Math.max(1, Math.ceil(total / RESULTADOS_POR_PAGINA));
    const inicio = (paginaActual - 1) * RESULTADOS_POR_PAGINA;
    const pagina = resultadosFiltrados.slice(inicio, inicio + RESULTADOS_POR_PAGINA);

    const responseData = {
      resultados: pagina,
      total,
      totalPaginas,
      page: paginaActual,
      order,
      _cached: false,
    };

    // 🚀 Guardar en caché por 1 hora (3600 segundos)
    if (hasKv) {
      try {
        await kv.set(cacheKey, responseData, { ex: 3600 });
      } catch (kvSetErr) {
        console.error("Error guardando caché KV en buscar:", kvSetErr);
      }
    }

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json(responseData);

  } catch (err) {
    console.error("Error general en buscar:", err);
    return res.status(500).json({ error: "Error interno al buscar precios" });
  } finally {
    if (browser) await browser.close();
  }
}