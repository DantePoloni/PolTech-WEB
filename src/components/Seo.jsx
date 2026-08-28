import { Helmet } from 'react-helmet-async'

// Cambiá esto cuando poltech.ar esté activo y apuntando a Vercel.
// Mientras tanto, estas URLs absolutas (canonical, og:url, og:image) van a
// apuntar a un dominio que todavía no resuelve — no rompe nada, pero
// conviene actualizarlo apenas el dominio esté conectado.
export const SITE_URL = 'https://poltech.ar'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`

export default function Seo({ title, description, path = '/', schema }) {
  const url = `${SITE_URL}${path}`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph — vista previa al compartir en WhatsApp, Facebook, etc. */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={DEFAULT_IMAGE} />
      <meta property="og:locale" content="es_AR" />
      <meta property="og:site_name" content="PolTech" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={DEFAULT_IMAGE} />

      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  )
}
