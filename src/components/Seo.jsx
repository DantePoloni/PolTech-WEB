import { Helmet } from 'react-helmet-async'

export const SITE_URL = 'https://poltech.ar'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`

// Agregamos 'noindex = false' como valor por defecto
export default function Seo({ title, description, path = '/', schema, noindex = false }) {
  const url = `${SITE_URL}${path}`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      
      {/* NUEVO: Si noindex es true, bloqueamos a los buscadores */}
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={DEFAULT_IMAGE} />
      <meta property="og:locale" content="es_AR" />
      <meta property="og:site_name" content="PolTech" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={DEFAULT_IMAGE} />

      {schema &&
        (Array.isArray(schema) ? schema : [schema]).map((item, idx) => (
          <script key={idx} type="application/ld+json">
            {JSON.stringify(item)}
          </script>
        ))}
    </Helmet>
  )
}