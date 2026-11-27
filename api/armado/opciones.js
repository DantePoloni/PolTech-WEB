// api/armado/opciones.js

import { kv } from '@vercel/kv';
import { fetchFullH4rdCategoryPage, lanzarBrowserFullH4rd } from "../../lib/scrapers/Fullh4rd.js";
import { obtenerCategoriaMaximus } from "../../lib/scrapers/Maximus.js";
import { scrapearCategoriaVenex } from "../../lib/scrapers/Venex.js";
import { scrapearCategoriaCompraGamer } from "../../lib/scrapers/Compragamer.js"; // ✅ Importación correcta

const FUENTES_POR_CATEGORIA = {
   procesador: [
      { tienda: "fullh4rd", id: 192, slug: "amd-am4" },
      { tienda: "fullh4rd", id: 390, slug: "amd-am5" },
      { tienda: "fullh4rd", id: 384, slug: "intel-1700" },
      { tienda: "maximus", catId: 52 },
      { tienda: "venex" },
      { tienda: "compragamer" }, // ✅ Agregado
   ],
   motherboard: [
      { tienda: "fullh4rd", id: 198, slug: "mb-amd-am4" },
      { tienda: "fullh4rd", id: 389, slug: "mb-amd-am5" },
      { tienda: "maximus", catId: 47 },
      { tienda: "venex" },
      { tienda: "compragamer" }, // ✅ Agregado
   ],
   ram: [
      { tienda: "fullh4rd", id: 272, slug: "memoria-dim-ddr4-3200-mhz" },
      { tienda: "fullh4rd", id: 386, slug: "memoria-dim-ddr5" },
      { tienda: "maximus", catId: 50 },
      { tienda: "venex" },
      { tienda: "compragamer" }, // ✅ Agregado
   ],
   almacenamiento: [
      { tienda: "fullh4rd", id: 185, slug: "discos-ssd" },
      { tienda: "fullh4rd", id: 19, slug: "discos-sata" },
      { tienda: "maximus", catId: 53 },
      { tienda: "venex" },
      { tienda: "compragamer" }, // ✅ Agregado
   ],
   placaDeVideo: [
      { tienda: "fullh4rd", id: 124, slug: "nvidia" },
      { tienda: "fullh4rd", id: 115, slug: "radeon" },
      { tienda: "maximus", catId: 48 },
      { tienda: "venex" },
      { tienda: "compragamer" }, // ✅ Agregado
   ],
   gabinete: [
      { tienda: "fullh4rd", id: 65, slug: "gabinetes-sin-fuente" },
      { tienda: "maximus", catId: 1 },
      { tienda: "venex" },
      { tienda: "compragamer" }, // ✅ Agregado
   ],
   fuente: [
      { tienda: "fullh4rd", id: 211, slug: "fuentes-certificadas" },
      { tienda: "maximus", catId: 7 },
      { tienda: "venex" },
      { tienda: "compragamer" }, // ✅ Agregado
   ],
};

export default async function handler(req, res) {
   // 🚨 1. CHEQUEO EXPLÍCITO DE KV
   if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
      console.error("🚨 ERROR CRÍTICO: Faltan las variables KV_REST_API_URL o KV_REST_API_TOKEN en Vercel.");
      return res.status(500).json({ error: 'Faltan las variables de Vercel KV. Revisá el panel de Vercel -> Settings -> Environment Variables.' });
   }

   const { categoria, order = "asc" } = req.query;
   const fuentes = FUENTES_POR_CATEGORIA[categoria];
   
   if (!fuentes) return res.status(400).json({ error: `Categoría desconocida: ${categoria}` });

   const cacheKey = `armado:${categoria}:${order}`;

   // Intentamos leer la caché
   let cached = null;
   try {
      cached = await kv.get(cacheKey);
   } catch (kvErr) {
      console.error("Error leyendo caché KV:", kvErr);
   }

   if (cached) {
      return res.status(200).json({ opciones: cached, _cached: true });
   }

   const necesitaFullh4rd = fuentes.some((f) => f.tienda === "fullh4rd");
   let browser;
   
   try {
      browser = necesitaFullh4rd ? await lanzarBrowserFullH4rd() : null;
      
      const promesas = fuentes.map((fuente) => {
         if (fuente.tienda === "fullh4rd") {
            return fetchFullH4rdCategoryPage({ id: fuente.id, slug: fuente.slug }, 1, browser).then((r) => r.productos).catch(() => []);
         } else if (fuente.tienda === "maximus") {
            return obtenerCategoriaMaximus(fuente.catId, 1, browser).catch(() => []);
         } else if (fuente.tienda === "venex") {
            return scrapearCategoriaVenex(categoria).catch(() => []);
         } else if (fuente.tienda === "compragamer") {
            // ✅ AQUÍ ESTABA EL ERROR: Ahora sí llamamos a la función de CompraGamer
            return scrapearCategoriaCompraGamer(categoria).catch(() => []);
         }
         return Promise.resolve([]);
      });

      const resultadosPorFuente = await Promise.all(promesas);
      let opciones = resultadosPorFuente.flat().filter((p) => typeof p.precio === "number");
      
      opciones.sort((a, b) => (order === "desc" ? b.precio - a.precio : a.precio - b.precio));

      // Guardar en caché por 2 horas (7200 segundos)
      try {
         await kv.set(cacheKey, opciones, { ex: 7200 });
      } catch (kvSetErr) {
         console.error("Error guardando en KV:", kvSetErr);
      }

      return res.status(200).json({ opciones, _cached: false });
      
   } catch (err) {
      console.error("🔥 ERROR EN SCRAPERS /api/armado/opciones:", err);
      return res.status(500).json({ error: "Error interno scrapeando tiendas.", detalle: err.message });
   } finally {
      if (browser) await browser.close();
   }
}