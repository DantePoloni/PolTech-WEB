import { kv } from "@vercel/kv";

export default async function handler(req, res) {
  try {
    const noticias = (await kv.get("noticias:actual")) || [];
    return res.status(200).json({ noticias });
  } catch (err) {
    console.error("Error obteniendo noticias:", err);
    // Fallback silencioso: si KV falla, la página de comparador no se rompe,
    // simplemente no muestra noticias por ahora.
    return res.status(200).json({ noticias: [] });
  }
}