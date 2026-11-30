import { useEffect, useState } from 'react'

const GOOGLE_MAPS_URL = 'https://www.google.com/maps?cid=13551315628332628098'

function Stars({ count = 5 }) {
  const filled = Math.round(Number(count) || 5)
  return (
    <div className="flex items-center gap-0.5 text-amber-400" aria-label={`${filled} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={`w-4 h-4 ${i < filled ? 'fill-current' : 'fill-slateink/20'}`}
          aria-hidden="true"
        >
          <path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.46l-5.87 3.08 1.12-6.53L2.51 9.39l6.56-.95L12 2.5z" />
        </svg>
      ))}
    </div>
  )
}

export default function ResenasGoogle() {
  const [data, setData] = useState({
    rating: 5.0,
    totalReviews: null,
    placeUrl: GOOGLE_MAPS_URL,
    reviews: [],
  })

  useEffect(() => {
    let active = true
    fetch('/api/resenas')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active || !json) return
        setData({
          rating: json.rating ?? 5.0,
          totalReviews: json.totalReviews ?? null,
          placeUrl: json.placeUrl || GOOGLE_MAPS_URL,
          reviews: Array.isArray(json.reviews) ? json.reviews : [],
        })
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const ratingTexto = Number(data.rating || 5).toFixed(1).replace('.', ',')

  return (
    <section id="resenas" className="bg-white py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="section-title text-inkdark">
              Lo que opinan en Google
            </h2>
            <p className="text-slateink mt-3 text-[15.5px] leading-relaxed max-w-[540px]">
              Reseñas verificadas de clientes que ya confiaron su PC a PolTech.
            </p>
          </div>

          <a
            href={data.placeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-ice border border-hairline hover:border-cyanbrand rounded-2xl px-4 py-3 transition-colors no-underline self-start md:self-auto"
          >
            <span className="font-display font-bold text-2xl text-inkdark leading-none">
              {ratingTexto}
            </span>
            <div>
              <Stars count={data.rating} />
              <span className="text-[11.5px] font-mono text-slateink block mt-0.5">
                {data.totalReviews ? `${data.totalReviews} reseñas en Google Maps ↗` : 'Ver ficha en Google Maps ↗'}
              </span>
            </div>
          </a>
        </div>

        {data.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.reviews.slice(0, 6).map((rev, idx) => (
              <article
                key={`${rev.author}-${idx}`}
                className="bg-ice border border-hairline rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Stars count={rev.rating} />
                    {rev.time && (
                      <span className="font-mono text-[11px] text-slateink">
                        {rev.time}
                      </span>
                    )}
                  </div>
                  <p className="text-inkdark text-[14.5px] leading-relaxed line-clamp-5">
                    {rev.text || 'Calificación de 5 estrellas en Google Maps.'}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-hairline flex items-center gap-2.5">
                  {rev.photoUrl ? (
                    <img
                      src={rev.photoUrl}
                      alt={rev.author}
                      loading="lazy"
                      className="w-7 h-7 rounded-full object-cover"
                    />
                  ) : (
                    <span className="w-7 h-7 rounded-full bg-navy text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {(rev.author || 'P').charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span className="text-sm font-semibold text-inkdark truncate">
                    {rev.author}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-ice border border-hairline rounded-2xl p-7 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <Stars count={5} />
                <span className="font-mono text-xs font-semibold text-navy">
                  5,0 en Google Maps
                </span>
              </div>
              <p className="text-slateink text-[14.5px] leading-relaxed max-w-[580px]">
                Consultá las reseñas y calificaciones reales de clientes directamente en nuestra ficha oficial de Google Maps.
              </p>
            </div>

            <a
              href={data.placeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0 no-underline"
            >
              Ver reseñas en Google ↗
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
