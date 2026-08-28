import { kv } from "@vercel/kv";
import { fetchFullH4rdCategoryPage, CATEGORIAS_FULLH4RD } from "../../lib/scrapers/fullh4rd.js";
import { fetchMaximusPage, normalizeMaximusItem, CATEGORIAS_MAXIMUS } from "../../lib/scrapers/maximus.js";
import { calcularPromedio, generarTextoNoticia } from "../../lib/noticias/generarNoticias.js";

// % de cambio mínimo para que se genere una noticia (no cualquier variación chica)
const UMBRAL_NOTICIA = 4;

// Categorías que seguimos día a día. Ampliar cuando completemos el resto
// de cat_id de Maximus (procesadores, motherboards, memorias, etc.)
const CATEGORIAS_A_SEGUIR = [
  { tienda: "fullh4rd", clave: "discosSSD", nombre: "Discos SSD", path: CATEGORIAS_FULLH4RD.discosSSD },
  { tienda: "fullh4rd", clave: "placasVideoNvidia", nombre: "Placas de Video Nvidia", path: CATEGORIAS_FULLH4RD.placasVideoNvidia },
  { tienda: "fullh4rd", clave: "placasVideoRadeon", nombre: "Placas de Video Radeon", path: CATEGORIAS_FULLH4RD.placasVideoRadeon },
  { tienda: "fullh4rd", clave: "memoriasDDR4", nombre: "Memorias RAM DDR4", path: CATEGORIAS_FULLH4RD.memoriasDDR4 },
  { tienda: "fullh4rd", clave: "memoriasDDR5", nombre: "Memorias RAM DDR5", path: CATEGORIAS_FULLH4RD.memoriasDDR5 },
  { tienda: "maximus", clave: "placasDeVideo", nombre: "Placas de Video", catId: CATEGORIAS_MAXIMUS.placasDeVideo },
  { tienda: "maximus", clave: "monitores", nombre: "Monitores", catId: CATEGORIAS_MAXIMUS.monitores },
  { tienda: "maximus", clave: "notebooks", nombre: "Notebooks", catId: CATEGORIAS_MAXIMUS.notebooks },
];

export default async function handler(req, res) {
  // Vercel Cron manda este header automáticamente si configurás CRON_SECRET
  // en las env vars. Evita que cualquiera dispare el scraping pegándole a la URL.
  const authHeader = req.headers["authorization"];
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: "No autorizado" });
  }

  const hoy = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const noticiasGeneradas = [];

  for (const cat of CATEGORIAS_A_SEGUIR) {
    try {
      let precios = [];

      if (cat.tienda === "fullh4rd") {
        const { productos } = await fetchFullH4rdCategoryPage(cat.path, 1);
        precios = productos.map((p) => p.precio);
      } else {
        const items = await fetchMaximusPage({ catId: cat.catId, page: 1 });
        precios = items.map((item) => normalizeMaximusItem(item).precio);
      }

      const promedioHoy = calcularPromedio(precios);
      if (promedioHoy == null) continue;

      const historialKey = `historial:${cat.tienda}:${cat.clave}`;
      const historial = (await kv.get(historialKey)) || [];
      const ultimoRegistro = historial[historial.length - 1];

      // Comparamos contra el último registro que NO sea de hoy
      if (ultimoRegistro && ultimoRegistro.fecha !== hoy) {
        const cambioPorcentual = ((promedioHoy - ultimoRegistro.promedio) / ultimoRegistro.promedio) * 100;

        if (Math.abs(cambioPorcentual) >= UMBRAL_NOTICIA) {
          noticiasGeneradas.push({
            id: `${cat.tienda}-${cat.clave}-${hoy}`,
            ...generarTextoNoticia({ nombreCategoria: cat.nombre, cambioPorcentual }),
          });
        }
      }

      // Guardamos el snapshot de hoy (evita duplicar si el cron corriera 2 veces el mismo día)
      if (!ultimoRegistro || ultimoRegistro.fecha !== hoy) {
        historial.push({ fecha: hoy, promedio: promedioHoy });
        await kv.set(historialKey, historial.slice(-30)); // guardamos últimos 30 días
      }
    } catch (err) {
      console.error(`Error procesando ${cat.tienda}/${cat.clave}:`, err);
      // seguimos con las demás categorías aunque una falle
    }
  }

  // Si hoy no hubo cambios grandes, dejamos las noticias de la corrida anterior
  // (así la página nunca queda vacía de un día para el otro)
  if (noticiasGeneradas.length > 0) {
    await kv.set("noticias:actual", noticiasGeneradas);
  }

  return res.status(200).json({ ok: true, noticiasGeneradas: noticiasGeneradas.length, fecha: hoy });
}