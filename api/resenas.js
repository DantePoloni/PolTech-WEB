import { kv } from '@vercel/kv'

const GOOGLE_MAPS_URL = 'https://www.google.com/maps?cid=13551315628332628098'
const CACHE_KEY = 'resenas:google:v1'
const CACHE_TTL_SECONDS = 60 * 60 * 24 // 24 horas

async function resolvePlaceId(apiKey) {
  if (process.env.GOOGLE_PLACE_ID) return process.env.GOOGLE_PLACE_ID

  const searchUrl = new URL('https://maps.googleapis.com/maps/api/place/findplacefromtext/json')
  searchUrl.searchParams.set('input', 'PolTech - Servicio Tecnico PC')
  searchUrl.searchParams.set('inputtype', 'textquery')
  searchUrl.searchParams.set('fields', 'place_id')
  searchUrl.searchParams.set('locationbias', 'point:-34.6133484,-58.5014107')
  searchUrl.searchParams.set('key', apiKey)

  const res = await fetch(searchUrl.toString())
  const data = await res.json()
  return data?.candidates?.[0]?.place_id || null
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método no permitido' })
  }

  const hasKv = Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN)
  const apiKey = process.env.GOOGLE_PLACES_API_KEY

  if (hasKv) {
    try {
      const cached = await kv.get(CACHE_KEY)
      if (cached && Array.isArray(cached.reviews) && cached.reviews.length > 0) {
        return res.status(200).json({ ...cached, _cached: true })
      }
    } catch (err) {
      console.error('Error leyendo caché KV de reseñas:', err)
    }
  }

  if (!apiKey) {
    return res.status(200).json({
      source: 'maps_link_only',
      rating: 5.0,
      totalReviews: null,
      placeUrl: GOOGLE_MAPS_URL,
      reviews: [],
    })
  }

  try {
    const placeId = await resolvePlaceId(apiKey)
    if (!placeId) {
      return res.status(200).json({
        source: 'place_not_found',
        rating: 5.0,
        totalReviews: null,
        placeUrl: GOOGLE_MAPS_URL,
        reviews: [],
      })
    }

    const detailsUrl = new URL('https://maps.googleapis.com/maps/api/place/details/json')
    detailsUrl.searchParams.set('place_id', placeId)
    detailsUrl.searchParams.set('fields', 'name,rating,user_ratings_total,reviews,url')
    detailsUrl.searchParams.set('language', 'es')
    detailsUrl.searchParams.set('reviews_sort', 'newest')
    detailsUrl.searchParams.set('key', apiKey)

    const detailsRes = await fetch(detailsUrl.toString())
    const detailsData = await detailsRes.json()

    if (detailsData.status !== 'OK' || !detailsData.result) {
      throw new Error(detailsData.error_message || `Places API status: ${detailsData.status}`)
    }

    const result = detailsData.result
    const payload = {
      source: 'google_places',
      name: result.name || 'PolTech - Servicio Tecnico PC',
      rating: result.rating ?? 5.0,
      totalReviews: result.user_ratings_total ?? null,
      placeUrl: result.url || GOOGLE_MAPS_URL,
      reviews: (result.reviews || []).map((r) => ({
        author: r.author_name,
        photoUrl: r.profile_photo_url || null,
        rating: r.rating || 5,
        time: r.relative_time_description || '',
        text: r.text || '',
      })),
    }

    if (hasKv && payload.reviews.length > 0) {
      try {
        await kv.set(CACHE_KEY, payload, { ex: CACHE_TTL_SECONDS })
      } catch (err) {
        console.error('Error guardando reseñas en KV:', err)
      }
    }

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400')
    return res.status(200).json(payload)
  } catch (err) {
    console.error('Error consultando Google Places:', err)
    return res.status(200).json({
      source: 'fallback',
      rating: 5.0,
      totalReviews: null,
      placeUrl: GOOGLE_MAPS_URL,
      reviews: [],
    })
  }
}
