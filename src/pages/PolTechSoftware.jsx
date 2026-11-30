import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Seo, { SITE_URL } from '../components/Seo.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

const WHATSAPP_SOFTWARE_URL =
  'https://wa.me/5491139580738?text=Hola!%20Quiero%20consultar%20por%20PolTech%20Software'

const showArmado = import.meta.env.VITE_ENABLE_ARMADO === 'true'
const showComparador = import.meta.env.VITE_ENABLE_COMPARADOR === 'true'

const SOLUCIONES_SOFTWARE = [
  {
    numero: '01',
    titulo: 'Desarrollo Web a medida',
    desc: 'Landing pages, sitios institucionales y catálogos rápidos hechos desde cero en React, Next.js y TailwindCSS, sin plantillas pesadas.',
    puntos: [
      'Diseño responsive adaptado primero para celular',
      'Velocidad de carga alta, SEO técnico y Open Graph',
      'Botones directos a WhatsApp y formularios reales',
    ],
  },
  {
    numero: '02',
    titulo: 'Sistemas y herramientas web',
    desc: 'Calculadoras, cotizadores, turneros, buscadores en tiempo real y motores con reglas de negocio pensados para ahorrar tiempo.',
    puntos: [
      'Lógica personalizada en TypeScript y JavaScript',
      'Filtros dinámicos, validación de compatibilidad y estado',
      'Paneles y flujos claros para clientes o equipo interno',
    ],
  },
  {
    numero: '03',
    titulo: 'Backend, APIs y automatización',
    desc: 'Conectamos tu web con envío automático de mails, bases de datos rápidas en la nube, scraping de datos y caché serverless.',
    puntos: [
      'Funciones serverless en Vercel y caché con Redis / KV',
      'Envío transaccional con Resend e integraciones REST',
      'Protección DNS, SSL y rendimiento global con Cloudflare',
    ],
  },
  {
    numero: '04',
    titulo: 'Software y sistemas en PC',
    desc: 'También resolvemos la capa de software en tu computadora: sistema operativo limpio, drivers oficiales y entorno optimizado.',
    puntos: [
      'Instalación limpia de Windows y drivers oficiales',
      'Formateo seguro con respaldo previo de archivos',
      'Optimización de inicio y aplicaciones específicas',
    ],
  },
]

const PROCESO_SOFTWARE = [
  {
    paso: '01',
    titulo: 'Definimos el objetivo',
    desc: 'Charlamos qué necesitás resolver: vender más online, automatizar consultas o armar una herramienta puntual.',
  },
  {
    paso: '02',
    titulo: 'Arquitectura y diseño limpio',
    desc: 'Diseñamos la estructura y el estilo visual priorizando claridad, lectura rápida y buena experiencia móvil.',
  },
  {
    paso: '03',
    titulo: 'Código modular y pruebas',
    desc: 'Desarrollamos con React, Next.js, TypeScript, Git y GitHub para mantener el proyecto ordenado y fácil de escalar.',
  },
  {
    paso: '04',
    titulo: 'Publicación en producción',
    desc: 'Subimos el proyecto a Vercel + Cloudflare con HTTPS, dominio propio y seguimiento técnico directo.',
  },
]

const PRODUCTOS_PROPIOS = [
  {
    estado: 'Portafolio Web',
    titulo: 'Sitios web en producción y casos reales',
    desc: 'Mirá ejemplos publicados como Sanctuary Body Art y nuestro detalle completo de stack tecnológico.',
    to: '/portafolio',
    linkLabel: 'Ver portafolio web →',
  },
  {
    estado: 'Sistema propio',
    titulo: 'Turnero online conectado a Resend',
    desc: 'Formulario con validación de fecha/hora, control diario y notificación automática por email sin claves expuestas.',
    to: '/reservar',
    linkLabel: 'Ver formulario de turnos →',
  },
  ...(showArmado
    ? [
        {
          estado: 'Herramienta interactiva',
          titulo: 'Armador de PC con motor de compatibilidad',
          desc: 'Algoritmo en JavaScript que valida sockets, memorias RAM, ranuras M.2/SATA y potencia de fuente según presupuesto.',
          to: '/armado-pc',
          linkLabel: 'Probar armador →',
        },
      ]
    : []),
  ...(showComparador
    ? [
        {
          estado: 'Scraping + Caché',
          titulo: 'Comparador multi-tienda en tiempo real',
          desc: 'Consulta concurrente a múltiples tiendas argentinas con ordenamiento de precios y caché en Vercel KV.',
          to: '/comparador-precios',
          linkLabel: 'Probar comparador →',
        },
      ]
    : []),
]

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'PolTech Software',
  url: `${SITE_URL}/software`,
  description:
    'División de desarrollo web, sistemas a medida, automatizaciones y soluciones de software de PolTech.',
}

export default function PolTechSoftware() {
  return (
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <Seo
        title="PolTech Software | Desarrollo Web, Sistemas y Software"
        description="La división de PolTech orientada a software: sitios web a medida, aplicaciones en React y Next.js, automatizaciones con APIs y software para PC."
        path="/software"
        schema={softwareSchema}
      />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[13.5px] font-medium text-slateink hover:text-inkdark transition-colors no-underline mb-8"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[15px] h-[15px]">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Volver al inicio
            </Link>

            <div className="max-w-[820px]">
              <h1 className="hero-title text-[40px] sm:text-[56px] lg:text-[64px] text-inkdark">
                PolTech Software: web, sistemas y automatización.
              </h1>
              <p className="text-slateink text-[17px] leading-relaxed max-w-[620px] mt-5">
                La división de PolTech enfocada en software: desarrollamos páginas web rápidas, herramientas interactivas, integraciones backend y soluciones a medida para personas y negocios.
              </p>

              <div className="mt-8 flex items-center gap-6 flex-wrap">
                <a
                  href={WHATSAPP_SOFTWARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary no-underline"
                >
                  <WhatsAppIcon />
                  <span>Consultar por WhatsApp</span>
                </a>
                <Link
                  to="/portafolio"
                  className="text-sm font-semibold text-inkdark hover:text-[#0284C7] transition-colors no-underline"
                >
                  Ver portafolio y muestras →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Qué desarrollamos */}
        <section className="bg-ice py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="max-w-[580px] mb-12">
              <h2 className="section-title text-inkdark">
                Qué abarca PolTech Software
              </h2>
              <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
                Unimos desarrollo web moderno, automatización de procesos y optimización de software para resolver necesidades reales sin vueltas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SOLUCIONES_SOFTWARE.map((sol) => (
                <article
                  key={sol.titulo}
                  className="bg-white border border-hairline rounded-2xl p-7 shadow-sm hover:border-cyanbrand transition-colors"
                >
                  <span className="font-mono text-xs font-semibold text-[#0284C7]">
                    {sol.numero}
                  </span>
                  <h3 className="font-display font-bold text-[22px] text-inkdark mt-2 mb-2.5">
                    {sol.titulo}
                  </h3>
                  <p className="text-slateink text-[14.5px] leading-relaxed mb-5">
                    {sol.desc}
                  </p>
                  <ul className="space-y-2">
                    {sol.puntos.map((punto) => (
                      <li key={punto} className="text-[13.5px] text-inkdark flex items-start gap-2">
                        <span className="text-[#0284C7] font-bold shrink-0">✓</span>
                        <span>{punto}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bloque oscuro: Cómo construimos */}
        <section data-header-theme="dark" className="bg-navy text-white py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="max-w-[580px] mb-12">
              <h2 className="font-display font-bold text-[34px] md:text-[44px] leading-[1.08] tracking-tight text-white">
                Cómo construimos cada solución.
              </h2>
              <p className="text-white/70 mt-3 text-[16px] leading-relaxed">
                Código liviano, diseño limpio y foco en que todo funcione rápido desde el primer día.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESO_SOFTWARE.map((etapa) => (
                <div
                  key={etapa.paso}
                  className="rounded-2xl bg-white/[0.06] border border-white/15 p-6"
                >
                  <span className="font-mono text-xs text-cyanbrand font-semibold">
                    {etapa.paso}
                  </span>
                  <h3 className="font-display font-bold text-[18px] text-white mt-2.5 mb-2">
                    {etapa.titulo}
                  </h3>
                  <p className="text-white/70 text-[14px] leading-relaxed">
                    {etapa.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Productos y sistemas hechos por PolTech */}
        <section className="bg-white py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="max-w-[580px] mb-12">
              <h2 className="section-title text-inkdark">
                Software en funcionamiento
              </h2>
              <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
                Herramientas reales y desarrollos propios que ya corren hoy dentro del ecosistema de PolTech.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRODUCTOS_PROPIOS.map((prod) => (
                <article
                  key={prod.titulo}
                  className="bg-ice border border-hairline rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block font-mono text-[11px] font-semibold bg-white border border-hairline text-[#0284C7] px-2.5 py-0.5 rounded-full">
                      {prod.estado}
                    </span>
                    <h3 className="font-display font-bold text-[19px] text-inkdark mt-3 mb-2">
                      {prod.titulo}
                    </h3>
                    <p className="text-slateink text-[14px] leading-relaxed mb-5">
                      {prod.desc}
                    </p>
                  </div>
                  <div className="pt-3.5 border-t border-hairline">
                    <Link
                      to={prod.to}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-[#0284C7] transition-colors no-underline"
                    >
                      {prod.linkLabel}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
