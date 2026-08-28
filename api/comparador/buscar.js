import { buscarEnFullh4rd } from "../../lib/scrapers/Fullh4rd.js";
import { buscarEnMaximus } from "../../lib/scrapers/Maximus.js";

const RESULTADOS_POR_PAGINA = 12;

export default async function handler(req, res) {
  const { q, page = "1", order = "asc" } = req.query;

  if (!q || !q.trim()) {
    return res.status(400).json({ error: "Falta el parámetro de búsqueda (q)" });
  }

  const paginaActual = Math.max(1, parseInt(page, 10) || 1);

  try {
    const [fullh4rd, maximus] = await Promise.all([
      buscarEnFullh4rd(q).catch((err) => {
        console.error("Error buscando en FullH4rd:", err);
        return [];
      }),
      buscarEnMaximus(q).catch((err) => {
        console.error("Error buscando en Maximus:", err);
        return [];
      }),
    ]);

    console.log(`FullH4rd devolvió ${fullh4rd.length} items, Maximus devolvió ${maximus.length} items`);

    // Unimos ambas tiendas y sacamos los que no tienen precio válido
    let resultados = [...fullh4rd, ...maximus].filter(
      (r) => typeof r.precio === "number" && !isNaN(r.precio)
    );

    resultados.sort((a, b) => (order === "desc" ? b.precio - a.precio : a.precio - b.precio));

    const total = resultados.length;
    const totalPaginas = Math.max(1, Math.ceil(total / RESULTADOS_POR_PAGINA));
    const inicio = (paginaActual - 1) * RESULTADOS_POR_PAGINA;
    const pagina = resultados.slice(inicio, inicio + RESULTADOS_POR_PAGINA);

    return res.status(200).json({
      resultados: pagina,
      total,
      totalPaginas,
      page: paginaActual,
      order,
    });
  } catch (err) {
    console.error("Error en /api/comparador/buscar:", err);
    return res.status(500).json({ error: "No pudimos buscar los precios. Probá de nuevo en un rato." });
  }
}