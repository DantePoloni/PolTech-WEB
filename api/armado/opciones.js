import { fetchFullH4rdCategoryPage } from "../../lib/scrapers/Fullh4rd.js";
import { obtenerCategoriaMaximus } from "../../lib/scrapers/Maximus.js";

/**
 * Mapa de categorías del armador -> de dónde sacamos las opciones.
 * Los IDs de FullH4rd son los reales confirmados el 24/08/2026 (patrón /cat/{id}/{slug}/{página}).
 * Los cat_id de Maximus también están confirmados: todas las categorías
 * traen de las dos tiendas.
 */
const FUENTES_POR_CATEGORIA = {
  procesador: [
    { tienda: "fullh4rd", id: 192, slug: "amd-am4" },
    { tienda: "fullh4rd", id: 390, slug: "amd-am5" },
    { tienda: "fullh4rd", id: 384, slug: "intel-1700" },
    { tienda: "maximus", catId: 52 },
  ],
  motherboard: [
    { tienda: "fullh4rd", id: 198, slug: "mb-amd-am4" },
    { tienda: "fullh4rd", id: 389, slug: "mb-amd-am5" },
    { tienda: "maximus", catId: 47 },
  ],
  ram: [
    { tienda: "fullh4rd", id: 272, slug: "memoria-dim-ddr4-3200-mhz" },
    { tienda: "fullh4rd", id: 386, slug: "memoria-dim-ddr5" },
    { tienda: "maximus", catId: 50 },
  ],
  almacenamiento: [
    { tienda: "fullh4rd", id: 185, slug: "discos-ssd" },
    { tienda: "fullh4rd", id: 19, slug: "discos-sata" },
    { tienda: "maximus", catId: 53 },
  ],
  placaDeVideo: [
    { tienda: "fullh4rd", id: 124, slug: "nvidia" },
    { tienda: "fullh4rd", id: 115, slug: "radeon" },
    { tienda: "maximus", catId: 48 },
  ],
  gabinete: [
    { tienda: "fullh4rd", id: 65, slug: "gabinetes-sin-fuente" },
    { tienda: "maximus", catId: 1 },
  ],
  fuente: [
    { tienda: "fullh4rd", id: 211, slug: "fuentes-certificadas" },
    { tienda: "maximus", catId: 7 },
  ],
};

export default async function handler(req, res) {
  const { categoria, order = "asc" } = req.query;

  const fuentes = FUENTES_POR_CATEGORIA[categoria];
  if (!fuentes) {
    return res.status(400).json({ error: `Categoría desconocida: ${categoria}` });
  }

  try {
    // Procesamos las fuentes DE A UNA (no en paralelo): abrir varios Chrome
    // headless al mismo tiempo (Puppeteer) puede saturar recursos en Windows
    // y tirar abajo todo el proceso de vercel dev. Tarda un poco más, pero es estable.
    const resultadosPorFuente = [];
    for (const fuente of fuentes) {
      try {
        if (fuente.tienda === "fullh4rd") {
          const { productos } = await fetchFullH4rdCategoryPage(
            { id: fuente.id, slug: fuente.slug },
            1
          );
          resultadosPorFuente.push(productos);
        } else {
          const productos = await obtenerCategoriaMaximus(fuente.catId, 1);
          resultadosPorFuente.push(productos);
        }
      } catch (err) {
        console.error(
          `Error trayendo ${fuente.tienda} para categoría "${categoria}" (${fuente.slug || fuente.catId}):`,
          err.message
        );
        resultadosPorFuente.push([]);
      }
    }

    let opciones = resultadosPorFuente.flat().filter((p) => typeof p.precio === "number");
    opciones.sort((a, b) => (order === "desc" ? b.precio - a.precio : a.precio - b.precio));

    return res.status(200).json({ opciones });
  } catch (err) {
    console.error("Error en /api/armado/opciones:", err);
    return res.status(500).json({ error: "No pudimos cargar las opciones. Probá de nuevo en un rato." });
  }
}