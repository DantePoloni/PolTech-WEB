import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Seo from '../components/Seo.jsx'
import PrioridadesWeb from '../components/PrioridadesWeb.jsx'

const WHATSAPP_WEB_URL =
  'https://wa.me/5491139580738?text=Hola!%20Quiero%20consultar%20por%20el%20desarrollo%20de%20una%20p%C3%A1gina%20web'

const showArmado = import.meta.env.VITE_ENABLE_ARMADO === 'true'
const showComparador = import.meta.env.VITE_ENABLE_COMPARADOR === 'true'

const STACK_ICONS = {
  React: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
      <circle cx="12" cy="12" r="2.1" fill="#00B8E6" />
      <ellipse cx="12" cy="12" rx="10" ry="3.9" stroke="#00B8E6" strokeWidth="1.4" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="3.9"
        transform="rotate(60 12 12)"
        stroke="#00B8E6"
        strokeWidth="1.4"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="3.9"
        transform="rotate(120 12 12)"
        stroke="#00B8E6"
        strokeWidth="1.4"
      />
    </svg>
  ),
  'Next.js': (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
      <defs>
        <clipPath id="nextjs-circle-clip">
          <circle cx="12" cy="12" r="10" />
        </clipPath>
        <linearGradient id="nextjs-slash-grad" x1="10.5" y1="11.5" x2="17" y2="19.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="nextjs-right-grad" x1="15" y1="8" x2="15" y2="14.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="#030914" />
      <g clipPath="url(#nextjs-circle-clip)">
        <path d="M8.5 8.1h1.45v7.8H8.5V8.1z" fill="#FFFFFF" />
        <path d="M14.15 8.1h1.45v6.4h-1.45V8.1z" fill="url(#nextjs-right-grad)" />
        <path d="M8.5 8.1h1.65l8.75 11.25-1.25.95L8.5 8.1z" fill="url(#nextjs-slash-grad)" />
      </g>
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 24 24" className="w-7 h-7">
      <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
      <path
        d="M13.2 12.6H11V18H9.2v-5.4H7V11h6.2v1.6zm6.1 3.5c0 1.3-1 2.1-2.7 2.1-1.1 0-2-.3-2.7-.9l.8-1.4c.5.4 1.2.7 1.8.7.6 0 1-.2 1-.6 0-.4-.3-.6-1.2-.9-1.4-.4-2.3-1-2.3-2.2 0-1.3 1-2.1 2.6-2.1.9 0 1.8.2 2.4.7l-.7 1.4c-.5-.3-1.1-.5-1.6-.5-.6 0-.9.2-.9.5 0 .4.4.6 1.3.9 1.4.4 2.2 1 2.2 2.3z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  JavaScript: (
    <svg viewBox="0 0 24 24" className="w-7 h-7">
      <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
      <path
        d="M12.2 16.5c0 1.4-.8 2.2-2.2 2.2-.9 0-1.6-.4-2-1.1l1.3-.8c.2.4.5.6.8.6.4 0 .6-.2.6-.9V11h1.5v5.5zm7-.1c0 1.3-1 2.3-2.8 2.3-1.2 0-2.2-.5-2.8-1.3l1.2-.9c.4.5.9.8 1.5.8.6 0 1-.2 1-.6 0-.4-.4-.6-1.2-.9-1.4-.5-2.2-1-2.2-2.2 0-1.2 1-2.1 2.5-2.1 1 0 1.9.4 2.4 1.1l-1.1.9c-.4-.4-.8-.6-1.3-.6-.5 0-.8.2-.8.5 0 .4.4.6 1.3.9 1.4.5 2.3 1 2.3 2.3z"
        fill="#050B14"
      />
    </svg>
  ),
  TailwindCSS: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
      <path
        d="M12 5.5c-2.67 0-4.33 1.33-5 4 1-.67 2.17-1 3.5-1 .76 0 1.31.34 1.91.95C13.4 10.45 14.54 11.5 17 11.5c2.67 0 4.33-1.33 5-4-1 .67-2.17 1-3.5 1-.76 0-1.31-.34-1.91-.95C15.6 6.55 14.46 5.5 12 5.5zm-5 6c-2.67 0-4.33 1.33-5 4 1-.67 2.17-1 3.5-1 .76 0 1.31.34 1.91.95C8.4 16.45 9.54 17.5 12 17.5c2.67 0 4.33-1.33 5-4-1 .67-2.17 1-3.5 1-.76 0-1.31-.34-1.91-.95C10.6 12.55 9.46 11.5 7 11.5z"
        fill="#06B6D4"
      />
    </svg>
  ),
  HTML: (
    <svg viewBox="0 0 24 24" className="w-7 h-7">
      <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3z" fill="#E34F26" />
      <path d="M12 4.3v15.3l5.3-1.45L18.5 4.3H12z" fill="#EF652A" />
      <path
        d="M7.3 7.2l.45 5.1h6.4l-.2 2.4-1.95.55-1.95-.55-.13-1.45H7.9l.23 2.95L12 17.3l3.87-1.1.53-5.9H9.6l-.18-2.1h7.15l.18-2H7.3z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  CSS: (
    <svg viewBox="0 0 24 24" className="w-7 h-7">
      <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3z" fill="#1572B6" />
      <path d="M12 4.3v15.3l5.3-1.45L18.5 4.3H12z" fill="#33A9DC" />
      <path
        d="M7.2 7.2l.18 2h6.8l-.2 2.1H8.4l.18 2h5.2l-.25 2.4L12 16.2l-1.55-.45-.1-1.15H8.3l.2 2.7L12 18.4l3.5-1.05.55-6.15.2-2.05.17-1.95H7.2z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  Vercel: (
    <svg viewBox="0 0 24 24" className="w-7 h-7">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#030914" />
      <path d="M12 6.8L17.8 16.8H6.2L12 6.8z" fill="#FFFFFF" />
    </svg>
  ),
  Cloudflare: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
      <path
        d="M17.5 16.8H6.2a2.95 2.95 0 0 1-.4-5.87A4.6 4.6 0 0 1 10.3 7.5a4.6 4.6 0 0 1 4.4 3.23 2.7 2.7 0 0 1 3.7 2.48 2.15 2.15 0 0 1-.9 3.59Z"
        fill="#F38020"
      />
      <path
        d="M18.4 13.2a2.5 2.5 0 0 1 2.9 2.45c0 .65-.25 1.15-.65 1.15H17.5a2.15 2.15 0 0 0 .9-3.6Z"
        fill="#FAAE40"
      />
    </svg>
  ),
  Git: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
      <defs>
        <clipPath id="git-diamond-clip">
          <rect x="4.9" y="4.9" width="14.2" height="14.2" rx="2.1" transform="rotate(45 12 12)" />
        </clipPath>
      </defs>
      <g clipPath="url(#git-diamond-clip)">
        <rect x="4.9" y="4.9" width="14.2" height="14.2" rx="2.1" transform="rotate(45 12 12)" fill="#F05032" />
        <path d="M8.2 4.6L15.4 11.8M12 8.4V15.4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="8.4" r="1.45" fill="#FFFFFF" />
        <circle cx="15.4" cy="11.8" r="1.45" fill="#FFFFFF" />
        <circle cx="12" cy="15.4" r="1.45" fill="#FFFFFF" />
      </g>
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#050B14">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  ),
}

const STACK = [
  {
    nombre: 'React',
    detalle: 'Interfaces interactivas rápidas y modulares con componentes reutilizables.',
  },
  {
    nombre: 'Next.js',
    detalle: 'Renderizado rápido, rutas optimizadas y SEO técnico avanzado sobre React.',
  },
  {
    nombre: 'TypeScript',
    detalle: 'Código tipado, seguro y fácil de escalar en proyectos medianos y grandes.',
  },
  {
    nombre: 'JavaScript',
    detalle: 'Validaciones, motores de cálculo, consumo de APIs y lógica en el navegador.',
  },
  {
    nombre: 'TailwindCSS',
    detalle: 'Sistemas visuales consistentes, prolijos y adaptados a cualquier pantalla.',
  },
  {
    nombre: 'HTML',
    detalle: 'Maquetado semántico, accesible y optimizado para buscadores como Google.',
  },
  {
    nombre: 'CSS',
    detalle: 'Tipografías, transiciones suaves, grillas precisas y acabados a medida.',
  },
  {
    nombre: 'Vercel',
    detalle: 'Publicación global ultrarrápida con HTTPS y funciones serverless.',
  },
  {
    nombre: 'Cloudflare',
    detalle: 'DNS, CDN global, certificados SSL, caché y protección frente a ataques.',
  },
  {
    nombre: 'Git',
    detalle: 'Control de versiones ordenado, historial de cambios seguro y trabajo limpio.',
  },
  {
    nombre: 'GitHub',
    detalle: 'Repositorios en la nube y despliegue automático conectado a producción.',
  },
]

const CATEGORIAS_FILTRO = [
  { id: 'todos', label: 'Todos' },
  { id: 'web', label: 'Sitios Web' },
  { id: 'catalogo', label: 'Catálogo / Buscador' },
  { id: 'sistema', label: 'Sistemas a medida' },
]

const PROYECTOS = [
  {
    id: 'sanctuary-body-art',
    categorias: ['web'],
    estado: 'Cliente real',
    titulo: 'Sanctuary Body Art — Estudio de Tatuajes',
    resumen:
      'Sitio web oficial para estudio de tatuajes y piercing en Córdoba con 30 años de trayectoria. Galería de trabajos, tatuadores, recorrido del estudio y reserva de consultas con SEO local.',
    stack: ['HTML', 'CSS', 'TailwindCSS', 'JavaScript', 'Vercel'],
    imagen: '/portfolio-sanctuary.jpg',
    link: 'https://www.sanctuarybodyart.com.ar/',
    external: true,
    linkLabel: 'Visitar sanctuarybodyart.com.ar ↗',
  },
  {
    id: 'poltech-web',
    categorias: ['web', 'sistema'],
    estado: 'En producción',
    titulo: 'PolTech — Sitio Corporativo y Sistema de Turnos',
    resumen:
      'Web pública de alto contraste orientada a conversión con agenda de turnos online conectada a API serverless, mapa de cobertura en CABA y analítica.',
    stack: ['React', 'JavaScript', 'TailwindCSS', 'HTML', 'CSS', 'Vercel'],
    imagen: '/portfolio-poltech.jpg',
    link: '/',
    linkLabel: 'Ver sitio en vivo ↗',
  },
  ...(showArmado
    ? [
        {
          id: 'auto-armador',
          categorias: ['sistema'],
          estado: 'En producción',
          titulo: 'Armador de PC con Motor de Compatibilidad',
          resumen:
            'Asistente interactivo por presupuesto y uso que arma configuraciones compatibles validando sockets, slots de memoria y potencia en tiempo real.',
          stack: ['React', 'JavaScript', 'TailwindCSS', 'Vercel'],
          imagen: '/portfolio-armador.jpg',
          link: '/armado-pc',
          linkLabel: 'Probar armador ↗',
        },
      ]
    : []),
  ...(showComparador
    ? [
        {
          id: 'comparador-precios',
          categorias: ['catalogo'],
          estado: 'En producción',
          titulo: 'Comparador Multi-Tienda en Tiempo Real',
          resumen:
            'Buscador unificado que consulta y ordena precios de hardware entre múltiples tiendas argentinas con caché y enlaces directos.',
          stack: ['React', 'JavaScript', 'TailwindCSS', 'Vercel'],
          imagen: '/portfolio-comparador.jpg',
          link: '/comparador-precios',
          linkLabel: 'Probar comparador ↗',
        },
      ]
    : []),
]

const FORMATOS = [
  {
    titulo: 'Landing Page de Presentación',
    desc: 'Una página clara y rápida con tu propuesta, servicios, zonas de atención, mapa y botón directo a WhatsApp o formulario.',
    incluye: [
      'Diseño responsive (celular, tablet y desktop)',
      'Botón directo a WhatsApp y formulario de contacto',
      'SEO básico, favicon y vista previa para redes',
    ],
  },
  {
    titulo: 'Web Multipágina o Catálogo',
    desc: 'Sitio con varias secciones, galerías o vidriera de productos filtrable con contacto directo o pedido por WhatsApp.',
    incluye: [
      'Múltiples rutas y filtros por categoría',
      'Galerías optimizadas y carga rápida en Vercel + Cloudflare',
      'SEO local, Schema.org y analítica de visitas',
    ],
  },
  {
    titulo: 'Sistema o Herramienta a Medida',
    desc: 'Calculadoras, cotizadores, turneros personalizados, paneles internos con clave o integraciones con APIs externas.',
    incluye: [
      'Desarrollo en React / Next.js / TypeScript / JavaScript',
      'Backend serverless en Vercel e integraciones API',
      'Panel privado o almacenamiento en base de datos',
    ],
  },
]

export default function Portafolio() {
  const [filtro, setFiltro] = useState('todos')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const proyectosVisibles =
    filtro === 'todos' ? PROYECTOS : PROYECTOS.filter((p) => p.categorias.includes(filtro))

  return (
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <Seo
        title="Desarrollo Web y Portafolio | PolTech"
        description="Creación de páginas web con React, Next.js, TypeScript, JavaScript, TailwindCSS, HTML, CSS, Vercel, Cloudflare, Git y GitHub. Mirá muestras reales en producción y pedí presupuesto."
        path="/portafolio"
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

            <div className="max-w-[780px]">
              <h1 className="hero-title text-[40px] sm:text-[56px] lg:text-[64px] text-inkdark">
                Páginas web rápidas, claras y listas para vender.
              </h1>
              <p className="text-slateink text-[17px] leading-relaxed max-w-[600px] mt-5">
                Diseñamos y desarrollamos sitios web a medida con React, Next.js, TypeScript, JavaScript, TailwindCSS, HTML, CSS, Vercel, Cloudflare, Git y GitHub. Sin plantillas lentas, con foco en diseño limpio y consultas directas.
              </p>

              <div className="mt-8 flex items-center gap-5 flex-wrap">
                <a
                  href={WHATSAPP_WEB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary no-underline"
                >
                  Solicitar presupuesto ↗
                </a>
                <a
                  href="#proyectos"
                  className="text-sm font-semibold text-inkdark hover:text-navy transition-colors no-underline"
                >
                  Ver muestras reales
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Muestras reales en producción */}
        <section id="proyectos" className="bg-ice py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <h2 className="section-title text-inkdark">
                  Muestras reales en producción
                </h2>
                <p className="text-slateink mt-3 text-[15.5px] leading-relaxed max-w-[540px]">
                  Sitios y aplicaciones web reales publicadas y funcionando hoy en internet.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORIAS_FILTRO.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFiltro(cat.id)}
                    className={`text-[13px] px-3.5 py-2 rounded-lg border transition-colors ${
                      filtro === cat.id
                        ? 'bg-navy text-white border-navy font-semibold'
                        : 'bg-white text-slateink border-hairline hover:text-inkdark'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {proyectosVisibles.map((proy) => (
                <article
                  key={proy.id}
                  className="bg-white border border-hairline rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:border-cyanbrand transition-colors group"
                >
                  <div>
                    <div className="aspect-[16/10] rounded-xl border border-hairline bg-ice overflow-hidden">
                      <img
                        src={proy.imagen}
                        alt={`Captura de ${proy.titulo}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="mt-4 mb-2 flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${
                          proy.estado === 'Cliente real'
                            ? 'bg-navy text-white'
                            : 'bg-cyanbrand/15 text-navy border border-cyanbrand/40'
                        }`}
                      >
                        {proy.estado}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-[19px] text-inkdark leading-snug mb-2">
                      {proy.titulo}
                    </h3>
                    <p className="text-slateink text-[14.5px] leading-relaxed mb-4">
                      {proy.resumen}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {proy.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10.5px] bg-ice border border-hairline text-slateink px-2.5 py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3.5 border-t border-hairline">
                      {proy.external ? (
                        <a
                          href={proy.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-[#0284C7] transition-colors no-underline"
                        >
                          {proy.linkLabel}
                        </a>
                      ) : (
                        <Link
                          to={proy.link}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-[#0284C7] transition-colors no-underline"
                        >
                          {proy.linkLabel}
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Stack */}
        <section className="bg-white py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="max-w-[580px] mb-12">
              <h2 className="section-title text-inkdark">
                Tecnologías con las que trabajamos
              </h2>
              <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
                Herramientas modernas, estándar en la industria y orientadas a velocidad, estabilidad y buen posicionamiento.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {STACK.map((item) => (
                <div
                  key={item.nombre}
                  className="bg-ice border border-hairline rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 rounded-xl bg-white border border-hairline flex items-center justify-center shrink-0 shadow-sm">
                        {STACK_ICONS[item.nombre]}
                      </div>
                      <h3 className="font-display font-bold text-[18px] text-inkdark">
                        {item.nombre}
                      </h3>
                    </div>
                    <p className="text-slateink text-[13.5px] leading-relaxed">
                      {item.detalle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sección interactiva al hacer scroll: Qué priorizamos en cada web */}
        <PrioridadesWeb />

        {/* Formatos */}
        <section className="bg-ice py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="max-w-[560px] mb-12">
              <h2 className="section-title text-inkdark">
                Formatos que desarrollamos
              </h2>
              <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
                Definimos el alcance según lo que necesita tu negocio, sin cobrar funciones que no vas a usar.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FORMATOS.map((item) => (
                <div
                  key={item.titulo}
                  className="bg-white border border-hairline rounded-2xl p-7 relative overflow-hidden flex flex-col justify-between"
                >
                  <div aria-hidden="true" className="absolute top-0 inset-x-0 h-1 bg-cyanbrand" />
                  <div>
                    <h3 className="font-display font-bold text-[20px] text-inkdark mb-3">
                      {item.titulo}
                    </h3>
                    <p className="text-slateink text-[14px] leading-relaxed mb-5">
                      {item.desc}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {item.incluye.map((punto) => (
                        <li key={punto} className="text-[13px] text-inkdark flex items-start gap-2">
                          <span className="text-[#0284C7] font-bold shrink-0">✓</span>
                          <span>{punto}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-hairline flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-slateink">Cotización a medida</span>
                    <a
                      href={WHATSAPP_WEB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-navy hover:text-[#0284C7] transition-colors no-underline"
                    >
                      Consultar ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="bg-cyanbrand text-navy rounded-2xl p-8 md:p-12 grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7">
                <h2 className="font-display font-bold text-[30px] md:text-[38px] leading-[1.1] tracking-tight text-navy">
                  ¿Querés una web así para tu negocio?
                </h2>
                <p className="text-navy/80 text-[16px] mt-3 leading-relaxed max-w-[480px]">
                  Contanos a qué te dedicás y te armamos una propuesta clara, con tiempos reales y lista para salir online.
                </p>
              </div>
              <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3">
                <a
                  href={WHATSAPP_WEB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-navy text-white hover:bg-[#0B172A] rounded-xl px-5 py-3 text-sm font-semibold transition-colors inline-flex items-center gap-2 no-underline"
                >
                  Consultar por mi web ↗
                </a>
                <Link
                  to="/"
                  className="border border-navy/25 text-navy hover:bg-navy/10 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors inline-flex items-center gap-2 no-underline"
                >
                  Ver servicio técnico de PC ↗
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
