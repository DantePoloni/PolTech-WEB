// OPTIMIZACIÓN: Maximus y FullH4rd ahora comparten un solo browser stealth.
// Antes se lanzaban dos Chrome en paralelo (uno normal para Maximus, uno con
// stealth para FullH4rd) — ahora es uno solo, ahorrando 3-5s de overhead.
// Se corrigen las rutas relativas a dos niveles (../../) y se unifican minúsculas
import { fetchFullH4rdCategoryPage, lanzarBrowserFullH4rd } from "../../lib/scrapers/Fullh4rd.js";
import { obtenerCategoriaMaximus } from "../../lib/scrapers/Maximus.js";
import { scrapearCategoriaVenex } from "../../lib/scrapers/Venex.js";
import { scrapearCategoriaCompraGamer } from "../../lib/scrapers/Compragamer.js";

const FUENTES_POR_CATEGORIA = {
  procesador: [
    { tienda: "fullh4rd", id: 192, slug: "amd-am4" },
    { tienda: "fullh4rd", id: 390, slug: "amd-am5" },
    { tienda: "fullh4rd", id: 384, slug: "intel-1700" },
    { tienda: "maximus", catId: 52 },
    { tienda: "venex" },
    { tienda: "compragamer" },
  ],
  motherboard: [
    { tienda: "fullh4rd", id: 198, slug: "mb-amd-am4" },
    { tienda: "fullh4rd", id: 389, slug: "mb-amd-am5" },
    { tienda: "maximus", catId: 47 },
    { tienda: "venex" },
    { tienda: "compragamer" },
  ],
  ram: [
    { tienda: "fullh4rd", id: 272, slug: "memoria-dim-ddr4-3200-mhz" },
    { tienda: "fullh4rd", id: 386, slug: "memoria-dim-ddr5" },
    { tienda: "maximus", catId: 50 },
    { tienda: "venex" },
    { tienda: "compragamer" },
  ],
  almacenamiento: [
    { tienda: "fullh4rd", id: 185, slug: "discos-ssd" },
    { tienda: "fullh4rd", id: 19, slug: "discos-sata" },
    { tienda: "maximus", catId: 53 },
    { tienda: "venex" },
    { tienda: "compragamer" },
  ],
  placaDeVideo: [
    { tienda: "fullh4rd", id: 124, slug: "nvidia" },
    { tienda: "fullh4rd", id: 115, slug: "radeon" },
    { tienda: "maximus", catId: 48 },
    { tienda: "venex" },
    { tienda: "compragamer" },
  ],
  gabinete: [
    { tienda: "fullh4rd", id: 65, slug: "gabinetes-sin-fuente" },
    { tienda: "maximus", catId: 1 },
    { tienda: "venex" },
    { tienda: "compragamer" },
  ],
  fuente: [
    { tienda: "fullh4rd", id: 211, slug: "fuentes-certificadas" },
    { tienda: "maximus", catId: 7 },
    { tienda: "venex" },
    { tienda: "compragamer" },
  ],
};

export default async function handler(req, res) {
  const { categoria, order = "asc" } = req.query;

  const fuentes = FUENTES_POR_CATEGORIA[categoria];
  if (!fuentes) {
    return res.status(400).json({ error: `Categoría desconocida: ${categoria}` });
  }

  const necesitaFullh4rd = fuentes.some((f) => f.tienda === "fullh4rd");

  let browser;

  try {
    // Un solo browser con stealth compartido entre FullH4rd (lo necesita para
    // Cloudflare) y Maximus (no tiene anti-bot pero acepta cualquier browser).
    browser = necesitaFullh4rd ? await lanzarBrowserFullH4rd() : null;

    // Ejecución paralela en pestañas separadas dentro del mismo Chrome
    const promesas = fuentes.map((fuente) => {
      if (fuente.tienda === "fullh4rd") {
        return fetchFullH4rdCategoryPage({ id: fuente.id, slug: fuente.slug }, 1, browser)
          .then((res) => res.productos)
          .catch(() => []);
      } else if (fuente.tienda === "maximus") {
        // Compartimos el mismo browser que FullH4rd para no lanzar un segundo Chrome
        return obtenerCategoriaMaximus(fuente.catId, 1, browser).catch(() => []);
      } else if (fuente.tienda === "venex") {
        return scrapearCategoriaVenex(categoria).catch(() => []);
      } else if (fuente.tienda === "compragamer") {
        return scrapearCategoriaCompraGamer(categoria).catch(() => []);
      }
      return Promise.resolve([]);
    });

    const resultadosPorFuente = await Promise.all(promesas);

    let opciones = resultadosPorFuente.flat().filter((p) => typeof p.precio === "number");
    opciones.sort((a, b) => (order === "desc" ? b.precio - a.precio : a.precio - b.precio));

    return res.status(200).json({ opciones });
  } catch (err) {
    console.error("Error en /api/armado/opciones:", err);
    return res.status(500).json({ error: "No pudimos cargar las opciones. Probá de nuevo en un rato." });
  } finally {
    if (browser) await browser.close();
  }
}