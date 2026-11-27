## src/components

### CookieBanner.jsx

import { useState, useEffect } from 'react'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('poltech_cookies_accepted')
    if (!consent) {
      setVisible(true)
    }
  }, [])

  const aceptarCookies = () => {
    localStorage.setItem('poltech_cookies_accepted', 'true')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-[#09090b] border border-line rounded-2xl p-6 max-w-md w-full shadow-2xl flex flex-col gap-5 text-center items-center">
        <div className="w-12 h-12 bg-blue/10 border border-blue/30 rounded-full flex items-center justify-center text-2xl">
          🍪
        </div>

        <div>
          <h3 className="font-display text-lg font-bold text-ink mb-2">
            Uso de Cookies
          </h3>
          <p className="text-xs text-muted leading-relaxed">
            Utilizamos cookies para optimizar tu experiencia de navegación, recordar tus preferencias y analizar el tráfico de nuestro sitio.
          </p>
        </div>

        <button
          onClick={aceptarCookies}
          className="w-full bg-blue hover:bg-blue/90 text-black font-mono font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-lg transition-colors"
        >
          Aceptar y continuar
        </button>
      </div>
    </div>
  )
}

### Footer.jsx

import logoIcon from '../assets/logo-icon.svg'

export default function Footer() {
  return (
    <footer className="max-w-[1120px] mx-auto px-7 pb-12 pt-9">
      <div className="flex justify-between items-center flex-wrap gap-3.5 border-t border-line pt-6">
        <div className="flex items-center gap-2.5">
          <img src={logoIcon} alt="PolTech - reparación y mantenimiento de PCs" className="w-6 h-auto block" />
          <span className="font-display font-bold text-sm">
            Pol<em className="not-italic font-normal text-muted">Tech</em> Reparación y mantenimiento
          </span>
        </div>
        <div className="text-xs text-muted">
          Precios en pesos argentinos, sujetos a revisión según el equipo. © 2026
        </div>
      </div>
    </footer>
  )
}

### Header.jsx

import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoIcon from '../assets/logo-icon.svg'

const navLinks = [
  { type: 'anchor', href: '#inicio', label: 'Inicio' },
  { type: 'anchor', href: '#servicios', label: 'Servicios' },
  { type: 'anchor', href: '#promos', label: 'Promos' },
  { type: 'anchor', href: '#zonas', label: 'Zonas' },
  { type: 'anchor', href: '#comunidad', label: 'Comunidad' },
  { type: 'route', href: '/comparador-precios', label: 'Comparador de Precios' },
  { type: 'route', href: '/armado-pc', label: 'Armado de PC' },
  { type: 'route', href: '/mis-armados', label: 'Mis armados' },
]

export default function Header() {
  const location = useLocation()
  const onHome = location.pathname === '/'
  const [menuAbierto, setMenuAbierto] = useState(false)

  useEffect(() => {
    setMenuAbierto(false)
  }, [location.pathname])

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') setMenuAbierto(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 bg-bg border-b border-line">
        <div className="max-w-[1120px] mx-auto flex items-center justify-between px-7 py-4">
          <Link to="/" className="flex items-center gap-2.5 no-underline">
            <img src={logoIcon} alt="PolTech - reparación y mantenimiento de PCs" className="w-9 h-auto block" />
            <span className="font-display font-bold text-[16px]">
              Pol<em className="not-italic font-normal text-muted">Tech</em>
            </span>
          </Link>

          <div className="flex items-center gap-4">

            <button
              onClick={() => setMenuAbierto((v) => !v)}
              aria-expanded={menuAbierto}
              aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
              className="flex flex-col justify-center gap-[5px] w-9 h-9 shrink-0 relative z-50"
            >
              <span
                className={`h-px w-6 bg-ink transition-transform duration-300 ease-out origin-center ${
                  menuAbierto ? 'rotate-45 translate-y-[6px]' : ''
                }`}
              />
              <span
                className={`h-px w-6 bg-ink transition-opacity duration-200 ease-out ${
                  menuAbierto ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`h-px w-6 bg-ink transition-transform duration-300 ease-out origin-center ${
                  menuAbierto ? '-rotate-45 -translate-y-[6px]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Fondo oscuro traslúcido */}
      <div
        onClick={() => setMenuAbierto(false)}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          menuAbierto ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Menú Lateral (Drawer) de Derecha a Izquierda */}
      <aside
        className={`fixed top-0 right-0 h-full w-[280px] sm:w-[320px] bg-[#09090b] border-l border-line z-50 p-6 flex flex-col justify-between transition-transform duration-300 ease-in-out transform ${
          menuAbierto ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="pt-12">
          <span className="font-mono text-[10px] text-muted uppercase tracking-wider block mb-4 border-b border-line pb-2">
            Navegación
          </span>
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const contenido = (
                <span className="block py-3 text-[15px] font-medium text-muted hover:text-ink transition-colors">
                  {link.label}
                </span>
              )

              if (link.type === 'route') {
                return (
                  <Link key={link.href} to={link.href} className="border-b border-line/40">
                    {contenido}
                  </Link>
                )
              }

              return onHome ? (
                <a key={link.href} href={link.href} className="border-b border-line/40">
                  {contenido}
                </a>
              ) : (
                <Link key={link.href} to={`/${link.href}`} className="border-b border-line/40">
                  {contenido}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-line">
          <Link
            to="/reservar"
            className="block w-full text-center border border-blue text-blue font-mono text-xs tracking-wide px-4 py-3 rounded-lg hover:bg-blue hover:text-[#081026] transition-colors"
          >
            Pedir turno
          </Link>
        </div>
      </aside>
    </>
  )
}

### Hero.jsx

import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section id="inicio" className="tech-grid border-b border-line">
      <div className="max-w-[1120px] mx-auto px-7 pt-24 pb-20">
        <h1 className="hero-title max-w-[820px]">
          Tu PC no anda bien.
          <br />
          Nosotros la <span className="text-blue">diagnosticamos</span> bien.
        </h1>

        <p className="text-muted text-[16.5px] leading-relaxed max-w-[480px] mt-6 mb-8">
          Limpieza, armado, cambio de componentes, formateo y optimización — con
          presupuesto claro antes de tocar un solo tornillo.
        </p>

        <div className="flex gap-3.5 flex-wrap">
          <Link to="/reservar" className="btn-primary no-underline">
            Reservar turno
          </Link>
          <a href="#servicios" className="btn-ghost no-underline">
            Ver servicios
          </a>
        </div>
      </div>
    </section>
  )
}

### PriceTable.jsx

const rows = [
  { cat: 'Limpieza', serv: 'Limpieza sola', obs: 'Depende del tiempo', amt: '$18.000 – $21.000' },
  { cat: 'Limpieza', serv: 'Pasta térmica', obs: '—', amt: '$6.000' },
  { cat: 'Limpieza', serv: 'Limpieza + pasta', obs: 'Depende del tiempo', amt: '$22.000 – $25.000' },
  { cat: 'Armado', serv: 'Armado de PC', obs: 'Depende del tiempo', amt: '$40.000 – $50.000' },
  { cat: 'Diagnóstico', serv: 'Sin reparación', obs: 'Criterio técnico', amt: 'A convenir' },
  { cat: 'Diagnóstico', serv: 'Con reparación', obs: 'Depende de la complejidad', amt: '$11.000 – $21.000' },
  { cat: 'Software', serv: 'Instalación de SO', obs: '—', amt: '$9.000' },
  { cat: 'Software', serv: 'Drivers', obs: 'Depende del tiempo', amt: '$9.000 – $13.000' },
  { cat: 'Software', serv: 'SO + drivers', obs: '—', amt: '$15.000 – $18.000' },
  { cat: 'Software', serv: 'Optimización', obs: 'Depende del tiempo', amt: '$12.000 – $16.000' },
  { cat: 'Software', serv: 'Formateo', obs: '—', amt: '$16.000' },
  { cat: 'Software', serv: 'Instalaciones a pedido (extras)', obs: 'Depende del tiempo', amt: '$3.500 – $7.000' },
  { cat: 'Hardware', serv: 'Cambio de componentes', obs: 'Depende de la complejidad', amt: '$17.000 – $23.500' },
]

export default function PriceTable() {
  return (
    <section id="precios" className="max-w-[1120px] mx-auto px-7 py-[88px]">
      <div className="max-w-[560px] mb-11">
        <div className="eyebrow">Lista de precios</div>
        <h2 className="section-title mt-3.5">
          Precios claros, en pesos
        </h2>
        <p className="text-muted mt-3 text-[15.5px] leading-relaxed">
          Los rangos dependen del tiempo o la complejidad del trabajo.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {['Categoría', 'Servicio', 'Observaciones', 'Precio'].map((h, i) => (
                <th
                  key={h}
                  className={`text-left font-mono text-[11px] tracking-[0.1em] uppercase text-muted font-medium pb-3 border-b border-line ${
                    i === 3 ? 'text-right' : ''
                  } ${i === 2 ? 'hidden sm:table-cell' : ''}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="py-4 border-b border-line text-[12.5px] font-mono text-muted whitespace-nowrap pr-[18px]">
                  {r.cat}
                </td>
                <td className="py-4 border-b border-line text-[14.5px]">{r.serv}</td>
                <td className="py-4 border-b border-line text-xs text-muted hidden sm:table-cell">{r.obs}</td>
                <td className="py-4 border-b border-line font-mono text-right text-sm text-copper whitespace-nowrap">
                  {r.amt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

### PrivateRoute.jsx

import { useState, useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

export default function PrivateRoute({ children }) {
  const [verificado, setVerificado] = useState(null) // null = cargando, true/false = resultado
  const location = useLocation()

  useEffect(() => {
    async function verificarSesion() {
      try {
        const res = await fetch('/api/personal/verify', {
          credentials: 'include' // ⚠️ CRUCIAL: Envía la cookie HttpOnly al backend
        })
        const data = await res.json()
        setVerificado(data.valid)
      } catch (err) {
        setVerificado(false)
      }
    }
    verificarSesion()
  }, [])

  if (verificado === null) {
    // Mientras verifica, mostramos un loader minimalista
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-blue border-t-transparent rounded-full"></div>
      </div>
    )
  }

  if (!verificado) {
    // Si no es válido, lo expulsamos al login y guardamos la URL a la que quería ir
    return <Navigate to="/personal" state={{ from: location }} replace />
  }

  // Si es válido, renderizamos el contenido protegido
  return children
}

### Promos.jsx

export default function Promos() {
  return (
    <section id="promos" className="max-w-[1120px] mx-auto px-7 py-[88px]">
      <div className="max-w-[560px] mb-11">
        <h2 className="section-title">
          Combos con mejor precio
        </h2>
        <p className="text-muted mt-3 text-[15.5px] leading-relaxed">
          Pensados para el mantenimiento que la mayoría de los equipos necesita en algún momento.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="border border-line border-l-2 border-l-copper rounded-lg p-6">
          <span className="font-mono text-[10.5px] tracking-[0.1em] text-copper">PROMO</span>
          <h3 className="text-[17px] font-semibold leading-snug mt-2.5 mb-3">
            Limpieza + sistema operativo + drivers
          </h3>
          <div className="font-mono text-[24px] text-copper font-semibold">$30.000</div>
          <p className="text-muted text-[13px] mt-2.5">
            Tu PC sale de acá limpia por dentro y lista para usar, sin pasos pendientes.
          </p>
        </div>

        <div className="border border-line border-l-2 border-l-copper rounded-lg p-6">
          <span className="font-mono text-[10.5px] tracking-[0.1em] text-copper">COMPONENTES</span>
          <h3 className="text-[17px] font-semibold leading-snug mt-2.5 mb-3">
            Cooler / disipador líquido
          </h3>
          <div className="font-mono text-[24px] text-copper font-semibold">
            $21.000<sub className="text-[13px] text-muted font-body"> – $23.500</sub>
          </div>
          <p className="text-muted text-[13px] mt-2.5">
            Refrigeración líquida cotizada según modelo, compatible con tu gabinete.
          </p>
        </div>
      </div>
    </section>
  )
}

### RedesSociales.jsx

import VideoInstagram from './VideoInstagram'

export default function RedesSociales() {
  return (
    <section id="comunidad" className="max-w-[1120px] mx-auto px-7 py-16">
      <div className="text-center mb-10">
        <span className="font-mono text-xs text-blue uppercase tracking-wider block mb-2">
          Comunidad
        </span>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">
          Seguinos en Redes Sociales
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Columna Izquierda: Accesos a Redes */}
        <div className="flex flex-col gap-4">
          <p className="text-muted text-sm leading-relaxed mb-2">
            Mirá nuestros últimos armados de PC, mantenimientos y pruebas de rendimiento en video.
          </p>

          <a
            href="https://www.instagram.com/poltech.arg/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-[#0e0e12] border border-line rounded-xl hover:border-blue transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-500">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-ink group-hover:text-blue transition-colors">
                  Instagram
                </h3>
                <span className="text-xs text-muted">@poltech.arg</span>
              </div>
            </div>
            <span className="text-xs font-mono text-muted group-hover:text-ink">Seguir →</span>
          </a>

          <a
            href="https://www.tiktok.com/@poltech.arg"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-[#0e0e12] border border-line rounded-xl hover:border-blue transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 1 0 5.55 6.29V9a8.27 8.27 0 0 0 4.84 1.56V7.1a4.83 4.83 0 0 1-1.07-.41z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-ink group-hover:text-blue transition-colors">
                  TikTok
                </h3>
                <span className="text-xs text-muted">@poltech.arg</span>
              </div>
            </div>
            <span className="text-xs font-mono text-muted group-hover:text-ink">Seguir →</span>
          </a>
        </div>

        {/* Columna Derecha: Video MP4 Limpio */}
        <div className="flex justify-center items-center">
          <VideoInstagram />
        </div>
      </div>
    </section>
  )
}

### Seo.jsx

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

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={DEFAULT_IMAGE} />

      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  )
}

### Services.jsx

const services = [
  {
    title: 'Limpieza',
    desc: 'Limpieza interna, pasta térmica y el combo completo para bajar temperaturas y ruido.',
    price: 'desde $6.000',
    icon: (
      <path d="M3 5h18M3 5v10a2 2 0 0 0 2 2h4M21 5v10a2 2 0 0 1-2 2h-4M8 21h8M12 17v4M6 9l2 2-2 2M12 9l-2 2 2 2" />
    ),
  },
  {
    title: 'Armado de PC',
    desc: 'Armamos tu equipo a medida: componentes, cableado y pruebas de estabilidad incluidas.',
    price: 'desde $40.000',
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M9 9h6v6H9zM4 9h2M4 15h2M18 9h2M18 15h2M9 4v2M15 4v2M9 18v2M15 18v2" />
      </>
    ),
  },
  {
    title: 'Diagnóstico',
    desc: 'Evaluamos el problema con criterio técnico antes de cobrarte nada por reparar.',
    price: 'con reparación desde $11.000',
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3M9 11h4M11 9v4" />
      </>
    ),
  },
  {
    title: 'Software',
    desc: 'Instalación de sistema operativo, drivers, formateo y optimización de rendimiento.',
    price: 'desde $9.000',
    icon: <path d="M3 4h18v13H3zM8 21h8M12 17v4M7 8h4M7 11h7" />,
  },
  {
    title: 'Hardware',
    desc: 'Cambio de componentes dañados o en desuso, con revisión de compatibilidad.',
    price: 'desde $17.000',
    icon: <path d="M14.7 6.3a4 4 0 0 0-5.5 5.5L3 18v3h3l6.2-6.2a4 4 0 0 0 5.5-5.5l-2.6 2.6-2-2z" />,
  },
  {
    title: 'Componentes',
    desc: 'RAM, SSD/HDD, fuentes, coolers y procesador — cotizados por pieza.',
    price: 'desde $17.000',
    icon: <path d="M2 7h20v10H2zM6 7v10M10 7v10M14 7v10M18 7v10" />,
  },
]

export default function Services() {
  return (
    <section id="servicios" className="max-w-[1120px] mx-auto px-7 py-[88px]">
      <div className="max-w-[560px] mb-11">
        <h2 className="section-title">
          Todo lo que puede necesitar tu equipo
        </h2>
        <p className="text-muted mt-3 text-[15.5px] leading-relaxed">
          De una limpieza rápida a un armado completo. Cada categoría se cotiza según el
          tiempo y la complejidad real del trabajo.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.title} className="border border-line rounded-lg p-6">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="w-6 h-6 text-blue mb-4"
            >
              {s.icon}
            </svg>
            <h3 className="text-[16px] font-semibold mb-1.5">{s.title}</h3>
            <p className="text-[13.5px] text-muted leading-relaxed mb-3">{s.desc}</p>
            <div className="font-mono text-[12.5px] text-copper">{s.price}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

### SmoothScroll.jsx

import { useEffect } from 'react'
import Lenis from 'lenis'

// Scroll con inercia: al soltar la rueda o el trackpad, la página sigue
// deslizándose un instante y frena suave, en vez de detenerse en seco.
// duration más alto = desliza más lento. La curva easeOutQuart da esa
// sensación de "desliza y frena" en vez de rebotar.
export default function SmoothScroll({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
    })

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Los links tipo #servicios, #precios, etc. también deslizan suave,
    // en vez de saltar de golpe.
    const handleClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return
      const hash = anchor.getAttribute('href')
      if (!hash || hash.length <= 1) return
      const target = document.querySelector(hash)
      if (target) {
        e.preventDefault()
        lenis.scrollTo(target, { offset: -70 })
      }
    }
    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('click', handleClick)
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return children
}

### VideoInstagram.jsx

import { useState, useRef } from 'react'

export default function VideoInstagram() {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [progress, setProgress] = useState(0)

  const togglePlay = async () => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.pause()
      setIsPlaying(false)
    } else {
      try {
        await video.play()
        setIsPlaying(true)
      } catch (error) {
        console.warn('El video no tiene una fuente válida o fue bloqueado:', error)
      }
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video || !video.duration || isNaN(video.duration)) return
    setProgress((video.currentTime / video.duration) * 100)
  }

  const handleSeek = (e) => {
    const video = videoRef.current
    if (!video || !video.duration || isNaN(video.duration)) return

    const val = Number(e.target.value)
    const newTime = (val / 100) * video.duration

    if (Number.isFinite(newTime)) {
      video.currentTime = newTime
      setProgress(val)
    }
  }

  return (
    <div className="relative w-full max-w-[300px] aspect-[9/16] bg-[#0e0e12] border border-line rounded-2xl overflow-hidden shadow-2xl group">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        onTimeUpdate={handleTimeUpdate}
        onClick={togglePlay}
        className="w-full h-full object-cover cursor-pointer"
      >
        <source src="/videos/Reel.mp4" type="video/mp4" />
        Tu navegador no soporta reproducción de video.
      </video>

      {!isPlaying && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 m-auto w-14 h-14 bg-black/60 backdrop-blur-md rounded-full border border-blue/40 text-blue flex items-center justify-center transition-transform hover:scale-110"
        >
          <svg className="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      )}

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 flex flex-col gap-2">
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-blue"
        />

        <div className="flex items-center justify-between font-mono text-[11px] text-muted pt-1">
          <div className="flex items-center gap-3">
            <button onClick={togglePlay} className="hover:text-blue transition-colors text-ink">
              {isPlaying ? (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            <button onClick={toggleMute} className="hover:text-blue transition-colors text-ink">
              {isMuted ? (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.02z" />
                </svg>
              )}
            </button>
          </div>

          <span className="text-[10px] uppercase tracking-wider text-blue font-bold">
            POLTECH_REEL
          </span>
        </div>
      </div>
    </div>
  )
}

### Zonas.jsx

export const barrios = [
  'Villa Devoto',
  'Montecastro',
  'Floresta',
  'Villa Luro',
  'Versalles',
  'Villa Real',
  'Villa del Parque',
  'Villa Santa Rita',
  'Agronomía',
  'Villa Pueyrredón',
  'Parque Chas',
  'La Paternal',
  'Villa General Mitre',
]

export default function Zonas() {
  return (
    <section id="zonas" className="max-w-[1120px] mx-auto px-7 py-[88px]">
      <div className="max-w-[560px] mb-11">
        <h2 className="section-title">
          Trabajamos en estos barrios
        </h2>
        <p className="text-muted mt-3 text-[15.5px] leading-relaxed">
          Retiro y entrega a domicilio dentro de esta zona de la Ciudad de Buenos Aires.
          Si estás en un barrio cercano, escribinos igual — a veces coordinamos por fuera del mapa.
        </p>
      </div>

      <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-8 items-start">
        <div className="flex flex-wrap gap-2.5 content-start">
          {barrios.map((barrio) => (
            <span
              key={barrio}
              className="font-mono text-[12px] text-muted border border-line rounded-md px-3 py-1.5"
            >
              {barrio}
            </span>
          ))}
        </div>

        <div className="rounded-lg overflow-hidden border border-line aspect-[4/3] md:aspect-[16/10]">
          <iframe
            title="Zona de cobertura de PolTech"
            src="https://maps.google.com/maps?cid=13551315628332628098&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}

## src/pages

### ArmadoPC.jsx

// src/pages/ArmadoPC.jsx
import { useState, useEffect } from 'react'
import Header from '../components/Header.jsx'
import { ejecutarAutoArmador } from '../utils/autoArmadorEngine'
import { guardarArmadoActual } from '../utils/armadosGuardados'

const WHATSAPP_NUMERO = '5491139580738'

const ICONOS = {
  procesador: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" /></svg>),
  motherboard: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 7h4v4H7zM15 7h2M15 11h2M7 15h10M7 18h6" /></svg>),
  ram: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><path d="M2 8h20v8H2zM6 16v2M10 16v2M14 16v2M18 16v2M6 8V6M18 8V6" /></svg>),
  almacenamiento: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="7" cy="12" r="1" /><path d="M11 12h6" /></svg>),
  placaDeVideo: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="2" y="5" width="20" height="11" rx="2" /><circle cx="8" cy="10.5" r="2.5" /><circle cx="16" cy="10.5" r="2.5" /><path d="M6 16v3M18 16v3" /></svg>),
  gabinete: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" /><circle cx="12" cy="6" r="1.5" /><path d="M8 12h8M8 16h8" /></svg>),
  fuente: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 10h4M7 14h2M15 10l2 4" /></svg>),
}

const CATEGORIAS = [
  { clave: 'procesador', label: 'Procesador' },
  { clave: 'motherboard', label: 'Motherboard' },
  { clave: 'ram', label: 'Memoria RAM' },
  { clave: 'almacenamiento', label: 'Almacenamiento' },
  { clave: 'placaDeVideo', label: 'Placa de Video' },
  { clave: 'gabinete', label: 'Gabinete' },
  { clave: 'fuente', label: 'Fuente' },
]

const VARIANTES_USO = {
  trabajo: [
    { id: 'trabajo-oficina', label: 'Documentos / Oficina' },
    { id: 'trabajo-pesados', label: 'Programas Pesados (AutoCAD, Premiere)' },
    { id: 'trabajo-empresarial', label: 'Software Empresarial (ERP, CRM)' },
    { id: 'trabajo-profesional', label: 'Trabajo Profesional Exigente' },
    { id: 'trabajo-mixto', label: 'Trabajo Mixto' },
  ],
  estudio: [
    { id: 'estudio-basico', label: 'Estudio Básico (Navegador, PDFs)' },
    { id: 'estudio-avanzado', label: 'Estudio Avanzado (Multitarea)' },
    { id: 'estudio-tecnico', label: 'Estudio Técnico (Programación, VMs)' },
    { id: 'estudio-profesional', label: 'Estudio Profesional (Software exigente)' },
  ],
  gaming: [
    { id: 'gaming-esports', label: 'eSports (Valorant, CS2, LoL)' },
    { id: 'gaming-fhd', label: 'Full HD 1080p Calidad Alta' },
    { id: 'gaming-aaa', label: 'Juegos AAA Exigentes' },
    { id: 'gaming-competitivo', label: 'Competitivo (FPS Altos)' },
    { id: 'gaming-1440p', label: '1440p / 2K' },
    { id: 'gaming-4k', label: '4K Ultra' },
    { id: 'gaming-streaming', label: 'Gaming + Streaming' },
  ]
}

function formatearPrecio(precio) {
  return typeof precio === 'number' ? precio.toLocaleString('es-AR') : '0'
}

function esPendriveOMemoriaUSB(nombre = '') {
  const norm = (nombre || '').toUpperCase()
  const esDiscoReal = /(SSD|HDD|NVME|M.2|DISCO\s*(R[IÍ]GIDO|S[OÓ]LIDO)|SATA\s*(2.5|3.5))/.test(norm)
  if (esDiscoReal) return false
  const esPendrive = /(PENDRIVE|PEN\sDRIVE|MEMORIA\sUSB|USB\sFLASH|FLASH\sDRIVE|DATATRAVELER|CRUZER|JETFLASH|LAPIZ\s*(DE\s*)?MEMORIA|MEMORIA\s*FLASH)/.test(norm)
  return esPendrive
}

function extraerEspecificaciones(nombre = '') {
  const norm = (nombre || '').toUpperCase()
  let socket = null

  // 🚨 FIX 1: Búsqueda directa de la palabra del socket (muchas tiendas lo ponen explícito)
  if (norm.includes('AM5') || norm.includes('SOCKET AM5')) socket = 'AM5'
  else if (norm.includes('AM4') || norm.includes('SOCKET AM4')) socket = 'AM4'
  else if (norm.includes('LGA1851')) socket = 'LGA1851'
  else if (norm.includes('LGA1700')) socket = 'LGA1700'
  else if (norm.includes('LGA1200')) socket = 'LGA1200'
  else if (norm.includes('LGA1151')) socket = 'LGA1151'
  
  // Si no lo encontró directo, usamos las reglas de procesadores
  if (!socket) {
    const ryzenMatch = norm.match(/RYZEN\s+[3579]\s+(\d{4})/)
    if (ryzenMatch) {
      const primerDigito = parseInt(ryzenMatch[1].charAt(0))
      socket = primerDigito >= 7 ? 'AM5' : 'AM4'
    } else if (norm.includes('ATHLON')) {
      socket = 'AM4'
    } else if (norm.includes('ULTRA')) {
      socket = 'LGA1851'
    } else {
      const intelMatch = norm.match(/I[3579][\s-]*(\d{2})\d{3}/)
      if (intelMatch) {
        const generacion = parseInt(intelMatch[1])
        if (generacion === 10 || generacion === 11) socket = 'LGA1200'
        else if (generacion >= 12 && generacion <= 14) socket = 'LGA1700'
      } else if (norm.includes('PENTIUM') || norm.includes('CELERON')) {
        const pentiumMatch = norm.match(/G(\d{4})/)
        if (pentiumMatch) {
          const modelo = parseInt(pentiumMatch[1])
          socket = modelo >= 7000 ? 'LGA1700' : 'LGA1200'
        }
      }
    }
  }

  if (!socket) {
    if (norm.includes('A320') || norm.includes('A420') || norm.includes('A520') || norm.includes('B350') || norm.includes('B450') || norm.includes('B550') || norm.includes('X370') || norm.includes('X470') || norm.includes('X570')) socket = 'AM4'
    else if (norm.includes('A620') || norm.includes('B650') || norm.includes('B840') || norm.includes('B850') || norm.includes('X670') || norm.includes('X870')) socket = 'AM5'
    else if (norm.includes('H610') || norm.includes('H670') || norm.includes('B660') || norm.includes('B760') || norm.includes('Z690') || norm.includes('Z790') || norm.includes('H770') || norm.includes('W680')) socket = 'LGA1700'
    else if (norm.includes('H410') || norm.includes('H470') || norm.includes('H510') || norm.includes('B460') || norm.includes('B560') || norm.includes('Z490') || norm.includes('Z590')) socket = 'LGA1200'
  }

  // --- 2. FALLBACK POR CHIPSET (Para Motherboards) ---
  if (!socket) {
    if (norm.includes('A320') || norm.includes('A420') || norm.includes('A520') ||
        norm.includes('B350') || norm.includes('B450') || norm.includes('B550') ||
        norm.includes('X370') || norm.includes('X470') || norm.includes('X570')) socket = 'AM4'
    else if (norm.includes('A620') || norm.includes('B650') || norm.includes('B840') ||
             norm.includes('B850') || norm.includes('X670') || norm.includes('X870')) socket = 'AM5'
    else if (norm.includes('H610') || norm.includes('H670') || norm.includes('B660') ||
             norm.includes('B760') || norm.includes('Z690') || norm.includes('Z790') ||
             norm.includes('H770') || norm.includes('W680')) socket = 'LGA1700'
    else if (norm.includes('H410') || norm.includes('H470') || norm.includes('H510') ||
             norm.includes('B460') || norm.includes('B560') || norm.includes('Z490') ||
             norm.includes('Z590')) socket = 'LGA1200'
  }

  // --- 3. DETECCIÓN DE RAM, SLOTS Y FORMATO ---
  let ramType = null
  if (/\bDDR5\b/.test(norm) || /\bD5\b/.test(norm)) ramType = 'DDR5'
  else if (/\bDDR4\b/.test(norm) || /\bD4\b/.test(norm)) ramType = 'DDR4'
  
  if (!ramType) {
    if (socket === 'AM5') ramType = 'DDR5'
    if (socket === 'AM4' || socket === 'LGA1200') ramType = 'DDR4'
  }

  let ramSlots = 4, m2Slots = 2, sataSlots = 4
  if (norm.includes('H610') || norm.includes('A320') || norm.includes('A520') || norm.includes('A620') || norm.includes('ITX') || norm.includes('2X DDR') || norm.includes('2 SLOTS') || norm.includes('2DIMM')) { 
    ramSlots = 2; m2Slots = 1 
  }
  
  let esM2 = norm.includes('M.2') || norm.includes('NVME') || norm.includes('2280')
  let esSata = norm.includes('SATA') || norm.includes('2.5') || norm.includes('3.5') || norm.includes('HDD') || norm.includes('RIGIDO') || (!esM2 && (norm.includes('SSD') || norm.includes('DISCO')))
  
  let formato = 'ATX'
  if (norm.includes('MINI-ITX') || norm.includes('ITX')) formato = 'ITX'
  else if (norm.includes('MICRO-ATX') || norm.includes('MATX') || norm.includes('M-ATX') || norm.includes('H610') || norm.includes('A520') || norm.includes('B660M') || norm.includes('B760M') || norm.includes('B550M') || norm.includes('B650M')) formato = 'MICRO-ATX'

  // --- 4. WATTS Y GRÁFICOS ---
  let wattsFuente = 0
  const matchWatts = norm.match(/(\d{3,4})\s*W/)
  if (matchWatts) wattsFuente = parseInt(matchWatts[1], 10)

  let wattsGpuRequeridos = 450
  if (norm.includes('4090') || norm.includes('3090') || norm.includes('7900 XTX')) wattsGpuRequeridos = 850
  else if (norm.includes('4080') || norm.includes('3080') || norm.includes('7900 XT')) wattsGpuRequeridos = 750
  else if (norm.includes('4070') || norm.includes('3070') || norm.includes('6800') || norm.includes('7800')) wattsGpuRequeridos = 650
  else if (norm.includes('4060') || norm.includes('3060') || norm.includes('6700') || norm.includes('7600')) wattsGpuRequeridos = 550

  const tieneGraficosIntegrados = norm.includes('3000G') || norm.includes('5600G') || norm.includes('5700G') || norm.includes('4600G') || norm.includes('3200G') || norm.includes('VEGA') || norm.includes('UHD') || (!norm.endsWith('F') && !norm.includes(' KF') && (norm.includes('I3') || norm.includes('I5') || norm.includes('I7') || norm.includes('I9')))

  return { socket, ramType, ramSlots, m2Slots, sataSlots, esM2, esSata, formato, wattsFuente, wattsGpuRequeridos, tieneGraficosIntegrados }
}

function obtenerTresDetalles(prod, categoriaClave) {
  const nombre = prod?.nombre || ''
  const norm = nombre.toUpperCase()
  const specs = extraerEspecificaciones(nombre)
  switch (categoriaClave) {
    case 'procesador': {
      const matchFreq = norm.match(/(\d+[.,]?\d*)\s*(GHZ|MHZ)/)
      let freq = matchFreq ? `${matchFreq[1]} ${matchFreq[2]}` : null
      if (!freq) {
        if (norm.includes('3000G')) freq = '3.5 GHz'
        else if (norm.includes('5600G')) freq = '3.9 GHz'
        else if (norm.includes('5600X')) freq = '3.7 GHz'
        else if (norm.includes('12400')) freq = '2.5 GHz'
        else if (norm.includes('13400')) freq = '2.5 GHz'
        else freq = '3.6 GHz Base'
      }
      let graficos = 'Sin Gráficos Integrados'
      if (norm.includes('3000G')) graficos = 'Radeon Vega 3'
      else if (norm.includes('5600G') || norm.includes('5700G')) graficos = 'Radeon Vega 7'
      else if (norm.includes('4600G') || norm.includes('3200G')) graficos = 'Radeon Vega 6'
      else if (norm.includes('VEGA 8')) graficos = 'Radeon Vega 8'
      else if (norm.includes('UHD 770')) graficos = 'Intel UHD Graphics 770'
      else if (norm.includes('UHD 730')) graficos = 'Intel UHD Graphics 730'
      else if (norm.includes('UHD 630')) graficos = 'Intel UHD Graphics 630'
      else if (!norm.endsWith('F') && !norm.includes(' KF') && !norm.includes(' X3D') && (norm.includes('I3') || norm.includes('I5') || norm.includes('I7') || norm.includes('I9'))) graficos = 'Intel UHD Graphics'
      else if (norm.includes('G ') || norm.endsWith('G')) graficos = 'Radeon Graphics'
      return [`Socket: ${specs.socket || 'No detectado'}`, `Frecuencia: ${freq}`, `Gráficos: ${graficos}`]
    }
     case 'motherboard': {
   return [
     // 🚨 FIX: Si no detecta el socket, dice "No especificado" en lugar de "Estándar"
     `Socket: ${specs.socket || 'No especificado'}`,
     `Formato: ${specs.formato}`,
     `Memorias: ${specs.ramType || 'DDR4'} (${specs.ramSlots} Slots) | M.2: ${specs.m2Slots}x | SATA: ${specs.sataSlots}x`
   ]
 }
    case 'ram': {
      const matchGb = norm.match(/(\d+)\s*GB/); const gb = matchGb ? `${matchGb[1]}GB` : 'Capacidad Estándar'
      const matchMhz = norm.match(/(\d{4})\s*MHZ/); const mhz = matchMhz ? `${matchMhz[1]} MHz` : ''
      return [`Capacidad: ${gb}`, `Tipo: ${specs.ramType || 'DDR4'}`, `Velocidad: ${mhz || '3200 MHz'}`]
    }
    case 'almacenamiento': {
      const tipo = specs.esM2 ? 'M.2 NVMe PCIe' : 'SATA 2.5" / 3.5"'
      const matchCap = norm.match(/(\d+)\s*(TB|GB)/); const cap = matchCap ? `${matchCap[1]} ${matchCap[2]}` : 'Capacidad Alta'
      return [`Tipo: ${tipo}`, `Capacidad: ${cap}`, `Interfaz: ${specs.esM2 ? 'Puerto M.2 Dedicated' : 'Puerto SATA III'}`]
    }
    case 'placaDeVideo': {
      const matchVram = norm.match(/(\d+)\s*GB/); const vram = matchVram ? `${matchVram[1]} GB VRAM` : 'Memoria Dedicada'
      return [`VRAM: ${vram}`, `Fuente Sugerida: ${specs.wattsGpuRequeridos}W Mínimo`, `Conexión: PCI-Express x16`]
    }
    case 'fuente': {
      const watts = specs.wattsFuente ? `${specs.wattsFuente}W Reales` : 'Potencia Certificada'
      const cert = norm.includes('GOLD') ? '80 Plus Gold' : norm.includes('BRONZE') ? '80 Plus Bronze' : '80 Plus Standard'
      return [`Potencia: ${watts}`, `Certificación: ${cert}`, `Formato: ATX Estándar`]
    }
    case 'gabinete': {
      const ventana = norm.includes('VIDRIO') || norm.includes('TEMPERED') ? 'Vidrio Templado' : 'Acrílico / Metálico'
      return [`Soporte Mother: ${specs.formato} / Micro-ATX`, `Panel Lateral: ${ventana}`, `Soporte Fuente: ATX Inferior`]
    }
    default: return []
  }
}

function evaluarCompatibilidad(producto, categoriaClave, seleccionados) {
  if (!producto) return 'compatible'
  const specsCand = extraerEspecificaciones(producto.nombre || '')
  if (categoriaClave === 'motherboard' && seleccionados.procesador) {
    const specsCpu = extraerEspecificaciones(seleccionados.procesador.nombre || '')
    if (specsCpu.socket && specsCand.socket) return specsCpu.socket === specsCand.socket ? 'compatible' : 'incompatible'
  }
  if (categoriaClave === 'procesador' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre || '')
    if (specsMb.socket && specsCand.socket) return specsMb.socket === specsCand.socket ? 'compatible' : 'incompatible'
  }
  if (categoriaClave === 'ram' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre || '')
    if (specsMb.ramType && specsCand.ramType) return specsMb.ramType === specsCand.ramType ? 'compatible' : 'incompatible'
  }
  if (categoriaClave === 'placaDeVideo' && seleccionados.fuente) {
    const specsFuente = extraerEspecificaciones(seleccionados.fuente.nombre || '')
    if (specsFuente.wattsFuente > 0 && specsFuente.wattsFuente < specsCand.wattsGpuRequeridos) return 'incompatible'
  }
  if (categoriaClave === 'fuente' && seleccionados.placaDeVideo) {
    const specsGpu = extraerEspecificaciones(seleccionados.placaDeVideo.nombre || '')
    if (specsCand.wattsFuente > 0 && specsCand.wattsFuente < specsGpu.wattsGpuRequeridos) return 'incompatible'
  }
  if (categoriaClave === 'gabinete' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre || '')
    if (specsMb.formato === 'ATX' && specsCand.formato === 'ITX') return 'incompatible'
  }
  return 'compatible'
}

export default function ArmadoPC() {
  const [pasoWizard, setPasoWizard] = useState(0)
  const [usoSeleccionado, setUsoSeleccionado] = useState(null)
  const [varianteSeleccionada, setVarianteSeleccionada] = useState(null)
  const [presupuesto, setPresupuesto] = useState(1500000)
  const [permiteExcederPresupuesto, setPermiteExcederPresupuesto] = useState(null)
  const [montoExceso, setMontoExceso] = useState(0)
  const [errorAlerta, setErrorAlerta] = useState(null)
  const [armando, setArmando] = useState(false)
  const [mensajeProgreso, setMensajeProgreso] = useState('')
  const [historialProgreso, setHistorialProgreso] = useState([])
  const [armadoGuardadoFeedback, setArmadoGuardadoFeedback] = useState('')
  const [categoriaActiva, setCategoriaActiva] = useState('procesador')
  const [seleccion, setSeleccion] = useState({ ram: [], almacenamiento: [] })
  const [cacheOpciones, setCacheOpciones] = useState({})
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function cargarOpciones() {
      if (cacheOpciones[categoriaActiva]) return
      setCargando(true)
      setError(null)
      try {
        const res = await fetch(`/api/armado/opciones?categoria=${categoriaActiva}`)
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Error al cargar opciones')
        const vistos = new Set()
        const opcionesUnicas = (data.opciones || []).filter((o) => {
          if (!o || !o.id) return false
          if (vistos.has(o.id)) return false
          vistos.add(o.id)
          return true
        })
        const opcionesFiltradas = categoriaActiva === 'almacenamiento' ? opcionesUnicas.filter((o) => !esPendriveOMemoriaUSB(o.nombre || '')) : opcionesUnicas
        setCacheOpciones((prev) => ({ ...prev, [categoriaActiva]: opcionesFiltradas }))
      } catch (err) {
        setError(err.message || 'No pudimos cargar los productos.')
      } finally {
        setCargando(false)
      }
    }
    cargarOpciones()
  }, [categoriaActiva])

  const cargarTodasLasCategorias = async () => {
    setCargando(true)
    const nuevoCache = { ...cacheOpciones }
    for (const cat of CATEGORIAS) {
      if (!nuevoCache[cat.clave]) {
        try {
          const res = await fetch(`/api/armado/opciones?categoria=${cat.clave}`)
          const data = await res.json()
          if (res.ok) {
            const vistos = new Set()
            const opcionesUnicas = (data.opciones || []).filter((o) => { if (!o || !o.id || vistos.has(o.id)) return false; vistos.add(o.id); return true })
            nuevoCache[cat.clave] = cat.clave === 'almacenamiento' ? opcionesUnicas.filter((o) => !esPendriveOMemoriaUSB(o.nombre || '')) : opcionesUnicas
          }
        } catch (e) { console.error(e) }
      }
    }
    setCacheOpciones(nuevoCache)
    setCargando(false)
    return nuevoCache
  }

  const armarAutoPC = async () => {
    setErrorAlerta(null)
    setHistorialProgreso([])
    setArmando(true)
    setMensajeProgreso('Cargando catálogo de productos...')
    try {
      const dataCompleta = await cargarTodasLasCategorias()
      const resultado = await ejecutarAutoArmador({
        dataCompleta, uso: usoSeleccionado, variante: varianteSeleccionada, presupuesto: Number(presupuesto),
        permiteExceder: permiteExcederPresupuesto === true, montoExceso: Number(montoExceso) || 0,
        onProgreso: (mensaje) => { setMensajeProgreso(mensaje); setHistorialProgreso((prev) => [...prev, mensaje]) },
      })
      if (resultado.exito) { setSeleccion(resultado.combo); setPasoWizard(null) } 
      else { setErrorAlerta(resultado.mensajeError) }
    } finally { setArmando(false); setMensajeProgreso('') }
  }

  const specsMother = seleccion.motherboard ? extraerEspecificaciones(seleccion.motherboard.nombre || '') : { ramSlots: 4, m2Slots: 2, sataSlots: 4 }
  const ramsSeleccionadas = seleccion.ram || []
  const limiteRamAlcanzado = ramsSeleccionadas.length >= specsMother.ramSlots
  const discosSeleccionados = seleccion.almacenamiento || []
  const m2Usados = discosSeleccionados.filter(d => extraerEspecificaciones(d?.nombre || '').esM2).length
  const sataUsados = discosSeleccionados.filter(d => extraerEspecificaciones(d?.nombre || '').esSata).length

  const agregarRam = (prod) => { if (limiteRamAlcanzado) return; setSeleccion((prev) => ({ ...prev, ram: [...(prev.ram || []), prod] })) }
  const quitarRam = (prodId) => { setSeleccion((prev) => { const rams = prev.ram || []; const idx = rams.findLastIndex((r) => r.id === prodId); if (idx === -1) return prev; const copia = [...rams]; copia.splice(idx, 1); return { ...prev, ram: copia } }) }
  const agregarAlmacenamiento = (prod) => { const specs = extraerEspecificaciones(prod?.nombre || ''); if (specs.esM2 && m2Usados >= specsMother.m2Slots) return; if (specs.esSata && sataUsados >= specsMother.sataSlots) return; setSeleccion((prev) => ({ ...prev, almacenamiento: [...(prev.almacenamiento || []), prod] })) }
  const quitarAlmacenamiento = (prodId) => { setSeleccion((prev) => { const discos = prev.almacenamiento || []; const idx = discos.findLastIndex((d) => d.id === prodId); if (idx === -1) return prev; const copia = [...discos]; copia.splice(idx, 1); return { ...prev, almacenamiento: copia } }) }
  
  const seleccionarProductoUnico = (prod) => { setSeleccion((prev) => { if (prev[categoriaActiva]?.id === prod.id) { const copia = { ...prev }; delete copia[categoriaActiva]; return copia } return { ...prev, [categoriaActiva]: prod } }) }
  const limpiarCategoria = (e, clave) => { e.stopPropagation(); setSeleccion((prev) => { const copia = { ...prev }; if (clave === 'ram') copia.ram = []; else if (clave === 'almacenamiento') copia.almacenamiento = []; else delete copia[clave]; return copia }) }

  const total = CATEGORIAS.reduce((acc, cat) => {
    if (cat.clave === 'ram') return acc + (seleccion.ram || []).reduce((s, r) => s + (r.precio || 0), 0)
    if (cat.clave === 'almacenamiento') return acc + (seleccion.almacenamiento || []).reduce((s, d) => s + (d.precio || 0), 0)
    return acc + (seleccion[cat.clave]?.precio || 0)
  }, 0)

  // ✅ CORREGIDO: Typo de sintaxis en la arrow function
  function armarMensajeWhatsApp() {
    const lineas = CATEGORIAS.map((cat) => {
      if (cat.clave === 'ram') {
        const rams = seleccion.ram || []
        if (rams.length === 0) return `${cat.label}: Sin elegir`
        return `${cat.label}: ${rams.map((r) => `${r.nombre} ($${formatearPrecio(r.precio)})`).join(' + ')}`
      }
      if (cat.clave === 'almacenamiento') {
        const discos = seleccion.almacenamiento || []
        if (discos.length === 0) return `${cat.label}: Sin elegir`
        return `${cat.label}: ${discos.map((d) => `${d.nombre} ($${formatearPrecio(d.precio)})`).join(' + ')}`
      }
      const item = seleccion[cat.clave]
      return item ? `${cat.label}: ${item.nombre} - $${formatearPrecio(item.precio)} (${item.tienda || 'Stock'})` : `${cat.label}: Sin elegir`
    })
    const mensaje = `Hola! Armé esta PC en PolTech y quiero coordinar la compra:\n\n${lineas.join('\n')}\n\nTotal estimado: $${formatearPrecio(total)}`
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`
  }

  const handleGuardarArmado = () => { if (total === 0) return; guardarArmadoActual(seleccion, total); setArmadoGuardadoFeedback('✅ ¡Guardado!'); setTimeout(() => setArmadoGuardadoFeedback(''), 2000) }

  const opcionesActuales = cacheOpciones[categoriaActiva] || []
  const opcionesOrdenadas = [...opcionesActuales].sort((a, b) => {
    const esRam = categoriaActiva === 'ram'; const esAlm = categoriaActiva === 'almacenamiento'
    const elegA = esRam ? (seleccion.ram || []).some((r) => r.id === a.id) : esAlm ? (seleccion.almacenamiento || []).some((d) => d.id === a.id) : seleccion[categoriaActiva]?.id === a.id
    const elegB = esRam ? (seleccion.ram || []).some((r) => r.id === b.id) : esAlm ? (seleccion.almacenamiento || []).some((d) => d.id === b.id) : seleccion[categoriaActiva]?.id === b.id
    if (elegA && !elegB) return -1; if (!elegA && elegB) return 1
    const compA = evaluarCompatibilidad(a, categoriaActiva, seleccion); const compB = evaluarCompatibilidad(b, categoriaActiva, seleccion)
    const prioridad = { compatible: 1, incompatible: 2 }
    return prioridad[compA] - prioridad[compB]
  })

  return (
    <>
      <div className="relative z-[60]"><Header /></div>
      {pasoWizard !== null && (
        <div className="fixed inset-0 z-50 bg-[#000000] flex items-center justify-center p-4">
          <div className="bg-[#09090b] border border-line rounded-2xl max-w-xl w-full p-6 text-ink shadow-2xl relative">
            {pasoWizard === 0 && (
              <div>
                <h2 className="text-2xl font-bold font-display text-center mb-2">¿Cómo deseas armar tu PC?</h2>
                <p className="text-muted text-xs text-center mb-6">Selecciona la modalidad que mejor se adapte a ti.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button onClick={() => setPasoWizard(1)} className="flex flex-col text-left p-5 bg-[#121824] border border-blue/40 rounded-xl hover:border-blue transition-all group">
                    <span className="font-bold text-blue text-base mb-1 group-hover:underline">OPCIÓN A: Auto-armado de PC</span>
                    <span className="text-xs text-muted leading-relaxed">Eliges para qué la quieres, un presupuesto general y automáticamente se arma la PC ideal y compatible.</span>
                  </button>
                  <button onClick={() => setPasoWizard(null)} className="flex flex-col text-left p-5 bg-[#121217] border border-line rounded-xl hover:border-white/40 transition-all group">
                    <span className="font-bold text-ink text-base mb-1 group-hover:underline">OPCIÓN B: Armado de cero</span>
                    <span className="text-xs text-muted leading-relaxed">Eliges tú los componentes uno a uno con nuestro sistema con validación de compatibilidad.</span>
                  </button>
                </div>
              </div>
            )}
            {pasoWizard === 1 && (
              <div>
                <h2 className="text-xl font-bold font-display text-center mb-2">¿Para qué la vas a usar?</h2>
                <p className="text-muted text-xs text-center mb-6">Selecciona el uso principal del equipo.</p>
                <div className="flex flex-col gap-3">
                  {[{ key: 'trabajo', title: 'Opción A: Trabajo' }, { key: 'estudio', title: 'Opción B: Estudio' }, { key: 'gaming', title: 'Opción C: Gaming' }].map((u) => (
                    <button key={u.key} onClick={() => { setUsoSeleccionado(u.key); setVarianteSeleccionada(null); setPasoWizard(2) }} className="p-4 bg-[#121217] border border-line rounded-xl hover:border-blue hover:text-blue transition-all font-semibold text-left">{u.title}</button>
                  ))}
                </div>
              </div>
            )}
            {pasoWizard === 2 && (
              <div>
                <h2 className="text-xl font-bold font-display text-center mb-2">Selecciona el perfil específico</h2>
                <p className="text-muted text-xs text-center mb-6">Elegí la opción que mejor describe tu uso.</p>
                <div className="flex flex-col gap-2.5 mb-6">
                  {(VARIANTES_USO[usoSeleccionado] || []).map((variante) => (
                    <button key={variante.id} onClick={() => { setVarianteSeleccionada(variante.id); setPasoWizard(3) }} className={`p-3 text-left rounded-lg border transition-all font-medium text-xs ${ varianteSeleccionada === variante.id ? 'bg-[#121824] border-blue text-ink' : 'bg-[#121217] border-line hover:border-line/80' }`}>{variante.label}</button>
                  ))}
                </div>
                <div className="flex gap-3 justify-end"><button onClick={() => setPasoWizard(1)} className="px-4 py-2 border border-line rounded-lg text-xs font-mono text-muted hover:text-ink">Atrás</button></div>
              </div>
            )}
            {pasoWizard === 3 && (
              <div>
                <h2 className="text-xl font-bold font-display text-center mb-2">Ingresa tu Presupuesto</h2>
                <p className="text-muted text-xs text-center mb-6">Buscaremos los componentes más baratos e idóneos.</p>
                {errorAlerta && (<div className="mb-4 p-3.5 bg-red-950/40 border border-red-600/50 rounded-xl text-red-300 font-mono text-xs text-center">⚠️ {errorAlerta}</div>)}
                <div className="space-y-6 mb-6">
                  <div>
                    <div className="flex justify-between font-mono text-xs mb-2"><span className="text-muted">Deslizar Presupuesto:</span><span className="text-ok font-bold">${formatearPrecio(Number(presupuesto))} ARS</span></div>
                    <input type="range" min="0" max="10000000" step="50000" value={presupuesto} onChange={(e) => setPresupuesto(Number(e.target.value))} className="w-full accent-ok bg-line h-2 rounded-lg cursor-pointer" />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-muted mb-2">O ingresalo manualmente (ARS):</label>
                    <input type="number" value={presupuesto} onChange={(e) => setPresupuesto(Number(e.target.value))} className="w-full bg-[#121217] border border-line rounded-lg p-2.5 font-mono text-sm text-ink focus:border-blue outline-none" />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-muted mb-2">¿Se puede exceder este límite de presupuesto?</label>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setPermiteExcederPresupuesto(true)} className={`flex-1 px-4 py-2 rounded-lg text-xs font-mono font-bold border transition-colors ${ permiteExcederPresupuesto === true ? 'bg-blue text-black border-blue' : 'bg-[#121217] text-muted border-line hover:text-ink' }`}>Sí</button>
                      <button type="button" onClick={() => { setPermiteExcederPresupuesto(false); setMontoExceso(0) }} className={`flex-1 px-4 py-2 rounded-lg text-xs font-mono font-bold border transition-colors ${ permiteExcederPresupuesto === false ? 'bg-blue text-black border-blue' : 'bg-[#121217] text-muted border-line hover:text-ink' }`}>No</button>
                    </div>
                  </div>
                  {permiteExcederPresupuesto === true && (
                    <div>
                      <label className="block font-mono text-xs text-muted mb-2">¿Cuánto más se puede exceder? (ARS)</label>
                      <input type="number" min="0" value={montoExceso} onChange={(e) => setMontoExceso(Number(e.target.value))} className="w-full bg-[#121217] border border-line rounded-lg p-2.5 font-mono text-sm text-ink focus:border-blue outline-none" placeholder="Ej: 100000" />
                    </div>
                  )}
                </div>
                <div className="flex gap-3 justify-end">
                  <button onClick={() => setPasoWizard(2)} disabled={armando} className="px-4 py-2 border border-line rounded-lg text-xs font-mono text-muted hover:text-ink disabled:opacity-40">Atrás</button>
                  <button onClick={armarAutoPC} disabled={armando || cargando} className="px-5 py-2.5 bg-ok text-black rounded-lg text-xs font-mono font-bold hover:bg-ok/90 disabled:opacity-50 min-w-[200px]">{armando ? (mensajeProgreso || 'Buscando componentes...') : 'Generar PC Ideal'}</button>
                </div>
                {armando && historialProgreso.length > 0 && (
                  <div className="mt-4 max-h-40 overflow-y-auto flex flex-col-reverse gap-1.5 pr-1">
                    {[...historialProgreso].reverse().map((mensaje, i) => (<div key={`${mensaje}-${historialProgreso.length - i}`} className="font-mono text-[11px] text-muted bg-[#121217] border border-line/60 rounded-lg px-3 py-1.5">{mensaje}</div>))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      <main className="max-w-[1280px] mx-auto px-6 py-8 pb-24">
        <div className="flex flex-col lg:flex-row gap-4 mb-8 items-start">
          <nav className="flex-1 bg-[#09090b] border border-line rounded-xl p-3 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 shadow-lg w-full">
            {CATEGORIAS.map((cat) => {
              const esRam = cat.clave === 'ram'; const esAlm = cat.clave === 'almacenamiento'
              const prodElegido = !esRam && !esAlm ? seleccion[cat.clave] : null
              const cantRam = seleccion.ram?.length || 0; const cantAlm = seleccion.almacenamiento?.length || 0
              const tieneSeleccion = prodElegido || (esRam && cantRam > 0) || (esAlm && cantAlm > 0)
              const esActiva = categoriaActiva === cat.clave
              return (
                <button key={cat.clave} onClick={() => setCategoriaActiva(cat.clave)} className={`flex flex-col items-center justify-between p-2.5 rounded-lg border text-center transition-all h-[95px] relative group ${ esActiva ? 'bg-[#121824] border-blue text-ink' : 'bg-[#121217] border-line/60 text-muted hover:border-line hover:text-ink' }`}>
                  {tieneSeleccion && (<span onClick={(e) => limpiarCategoria(e, cat.clave)} title="Quitar selección" className="absolute top-1 right-1 w-4 h-4 bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded-full text-[10px] flex items-center justify-center font-bold z-10">✕</span>)}
                  {tieneSeleccion ? (
                    <div className="flex flex-col items-center w-full overflow-hidden">
                      <div className="w-8 h-8 mb-1 flex items-center justify-center bg-white/10 rounded p-1">
                        {prodElegido?.imagen ? (
                          <img src={prodElegido.imagen} alt="" className="max-h-full max-w-full object-contain mix-blend-multiply" onError={(e) => { e.target.onerror = null; e.target.style.display = 'none' }} />
                        ) : (ICONOS[cat.clave])}
                      </div>
                      <span className="text-[10px] font-medium text-ink line-clamp-1 w-full px-1">{esRam ? `${cantRam}x RAM` : esAlm ? `${cantAlm}x Discos` : prodElegido?.nombre}</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full my-auto text-muted"><div className="mb-1 opacity-70">{ICONOS[cat.clave]}</div></div>
                  )}
                  <span className="text-[10px] font-mono text-muted/70 uppercase tracking-tight mt-auto">{cat.label}</span>
                </button>
              )
            })}
          </nav>
          <aside className="w-full lg:w-[300px] bg-[#0c1810] border border-ok/40 rounded-xl p-5 shadow-lg flex flex-col justify-between shrink-0 gap-3">
            <div><span className="font-mono text-[11px] text-ok uppercase tracking-wider block">Total Estimado</span><div className="font-display font-bold text-3xl text-ok">${formatearPrecio(total)}</div></div>
            <div className="flex flex-col gap-2">
              <a href={total > 0 ? armarMensajeWhatsApp() : undefined} target="_blank" rel="noopener noreferrer" aria-disabled={total === 0} className={`block text-center font-mono text-xs px-3 py-2 rounded-lg transition-colors font-semibold ${ total > 0 ? 'bg-ok text-black hover:bg-ok/90' : 'bg-ok/10 text-ok/40 pointer-events-none cursor-not-allowed' }`}>Pedir por WhatsApp</a>
              <button onClick={handleGuardarArmado} disabled={total === 0} className={`block w-full text-center font-mono text-xs px-3 py-2 rounded-lg transition-colors font-semibold border ${ total > 0 ? 'border-ok/40 text-ok hover:bg-ok/10' : 'border-ok/10 text-ok/30 cursor-not-allowed' }`}>{armadoGuardadoFeedback || ' Guardar armado'}</button>
              <p className="font-mono text-[10px] text-muted/70 text-center leading-snug">️ Se guarda en las cookies del navegador: si las borrás, podrías perder este armado.</p>
              <a href="/mis-armados" className="block text-center font-mono text-[11px] text-muted hover:text-ink underline underline-offset-2">Ver armados guardados</a>
            </div>
          </aside>
        </div>
        <section className="bg-[#09090b] border border-line rounded-xl p-6 min-h-[500px]">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-line">
            <h2 className="font-display text-xl font-semibold text-ink">Seleccionar {CATEGORIAS.find((c) => c.clave === categoriaActiva)?.label}</h2>
            <div className="flex items-center gap-3">
              <button onClick={() => setPasoWizard(0)} className="font-mono text-xs text-blue hover:underline bg-blue/10 px-3 py-1.5 rounded-lg border border-blue/30">🪄 Asistente Auto-Armado</button>
              {cargando && (<span className="font-mono text-xs text-muted animate-pulse">Cargando opciones...</span>)}
            </div>
          </div>
          {categoriaActiva === 'ram' && limiteRamAlcanzado && (<div className="mb-6 p-3.5 bg-amber-950/40 border border-amber-600/50 rounded-xl text-amber-300 font-mono text-xs">⚠️ Máximo de RAM alcanzado ({specsMother.ramSlots} de {specsMother.ramSlots} slots ocupados).</div>)}
          {categoriaActiva === 'almacenamiento' && (m2Usados >= specsMother.m2Slots || sataUsados >= specsMother.sataSlots) && (
            <div className="mb-6 p-3.5 bg-amber-950/40 border border-amber-600/50 rounded-xl text-amber-300 font-mono text-xs flex flex-col gap-1">
              {m2Usados >= specsMother.m2Slots && <span>⚠️ Slots M.2 NVMe completos ({m2Usados}/{specsMother.m2Slots}).</span>}
              {sataUsados >= specsMother.sataSlots && <span>⚠️ Slots SATA 2.5"/3.5" completos ({sataUsados}/{specsMother.sataSlots}).</span>}
            </div>
          )}
          {error && <p className="text-red-400 text-sm py-4">{error}</p>}
          {!cargando && !error && opcionesOrdenadas.length === 0 && (<p className="text-muted text-sm text-center py-12">No se encontraron opciones para esta categoría.</p>)}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {opcionesOrdenadas.map((prod) => {
              const compatibilidad = evaluarCompatibilidad(prod, categoriaActiva, seleccion)
              const esIncompatible = compatibilidad === 'incompatible'
              const esRam = categoriaActiva === 'ram'; const esAlm = categoriaActiva === 'almacenamiento'
              const cantRamSeleccionada = esRam ? (seleccion.ram || []).filter((r) => r.id === prod.id).length : 0
              const cantAlmSeleccionada = esAlm ? (seleccion.almacenamiento || []).filter((d) => d.id === prod.id).length : 0
              const estaElegido = esRam ? cantRamSeleccionada > 0 : esAlm ? cantAlmSeleccionada > 0 : seleccion[categoriaActiva]?.id === prod.id
              const detalles = obtenerTresDetalles(prod, categoriaActiva)
              const specsProd = extraerEspecificaciones(prod?.nombre || '')
              const bloqueoStorage = esAlm && ((specsProd.esM2 && m2Usados >= specsMother.m2Slots) || (specsProd.esSata && sataUsados >= specsMother.sataSlots))
              return (
                <article key={prod.id} className={`relative border rounded-xl p-4 transition-all flex flex-col justify-between ${ estaElegido ? 'bg-[#101a2d] border-blue shadow-md' : esIncompatible ? 'bg-[#0a0a0c] border-line/30 opacity-40' : 'bg-[#0e0e12] border-line hover:border-bluedim' }`}>
                  <div>
                    <div className="w-full h-36 bg-white rounded-lg mb-3 overflow-hidden flex items-center justify-center p-2 border border-line/20 relative">
                      {prod.imagen ? (
                        <img src={prod.imagen} alt={prod.nombre || 'Producto'} className="max-h-full max-w-full object-contain mix-blend-multiply" onError={(e) => { e.target.onerror = null; // Prevenir loop infinito
    e.target.style.display = 'none'; // Ocultar imagen rota
    const fallback = e.target.parentElement.querySelector('.fallback-text') || 
                     e.target.nextSibling;
    if (fallback) fallback.style.display = 'block';
  }} />
                      ) : null}
                      <span className="fallback-text font-mono text-[10px] text-zinc-400 uppercase" style={{ display: prod.imagen ? 'none' : 'block' }}>Sin imagen</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                      <span className="font-mono text-[10px] text-muted uppercase tracking-wide">{prod.tienda || 'Disponible'}</span>
                      {estaElegido && (<span className="inline-flex items-center gap-1 font-mono text-[10px] text-blue bg-blue/10 px-2 py-0.5 rounded border border-blue/30 font-semibold">✓ Seleccionado</span>)}
                      {esIncompatible && (<span className="inline-flex items-center gap-1 font-mono text-[10px] text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-800/40 font-semibold"> No compatible</span>)}
                    </div>
                    <h3 className="font-display text-[13px] text-ink leading-snug line-clamp-2 mb-3 font-medium">{prod.nombre}</h3>
                    <ul className="my-2 py-1 flex flex-col gap-1.5">
                      {detalles.map((det, i) => (<li key={i} className="text-[11px] font-mono text-muted flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue/70 shrink-0"></span><span className="truncate">{det}</span></li>))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-line/40 flex items-center justify-between mt-3">
                    <span className="font-mono text-[16px] text-ink font-semibold">${formatearPrecio(prod.precio)}</span>
                    {esRam || esAlm ? (
                      <div className="flex items-center gap-2">
                        {(cantRamSeleccionada > 0 || cantAlmSeleccionada > 0) && (<button onClick={() => (esRam ? quitarRam(prod.id) : quitarAlmacenamiento(prod.id))} className="font-mono text-xs px-2.5 py-1 rounded bg-red-500/20 text-red-400 hover:bg-red-500/30">-</button>)}
                        {(cantRamSeleccionada > 0 || cantAlmSeleccionada > 0) && (<span className="font-mono text-xs text-ink font-bold">x{esRam ? cantRamSeleccionada : cantAlmSeleccionada}</span>)}
                        <button disabled={esIncompatible || (esRam && limiteRamAlcanzado) || bloqueoStorage} onClick={() => (esRam ? agregarRam(prod) : agregarAlmacenamiento(prod))} className={`font-mono text-xs px-3 py-1.5 rounded-lg transition-colors ${ esIncompatible || (esRam && limiteRamAlcanzado) || bloqueoStorage ? 'bg-line/10 text-muted cursor-not-allowed' : 'bg-blue/10 text-blue hover:bg-blue hover:text-black font-semibold' }`}>+ Agregar</button>
                      </div>
                    ) : (
                      <button disabled={esIncompatible} onClick={() => seleccionarProductoUnico(prod)} className={`font-mono text-xs px-3 py-1.5 rounded-lg transition-colors ${ estaElegido ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : esIncompatible ? 'bg-line/10 text-muted cursor-not-allowed' : 'bg-blue/10 text-blue hover:bg-blue hover:text-black font-semibold' }`}>{estaElegido ? 'Quitar' : 'Seleccionar'}</button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </main>
    </>
  )
}

### Comparadorprecios.jsx

// src/pages/Comparadorprecios.jsx
import { useState, useEffect } from 'react'
import Header from '../components/Header.jsx'

function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(onClose, 4000)
    return () => clearTimeout(id)
  }, [toast, onClose])
  if (!toast) return null
  const isErr = toast.type === 'err'
  return (
    <div className="fixed bottom-5 left-5 z-[100] max-w-[360px] animate-[fadeIn_.2s_ease]">
      <div className={`flex items-start gap-3 rounded-lg border px-4 py-3.5 shadow-xl ${ isErr ? 'bg-[#2a1414] border-[#f18a8a]/40 text-[#f18a8a]' : 'bg-bg border-line text-ink' }`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px] flex-shrink-0 mt-0.5">
          {isErr ? ( <><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></> ) : ( <path d="M20 6L9 17l-5-5" /> )}
        </svg>
        <p className="text-[12.5px] leading-snug font-mono uppercase tracking-wide font-semibold">{toast.message}</p>
        <button onClick={onClose} aria-label="Cerrar" className="ml-auto text-muted hover:text-ink transition-colors leading-none text-lg">×</button>
      </div>
    </div>
  )
}

const RESULTADOS_POR_PAGINA = 12

export default function ComparadorPrecios() {
  const [busqueda, setBusqueda] = useState('')
  const [terminoActivo, setTerminoActivo] = useState('')
  const [orden, setOrden] = useState('asc')
  const [pagina, setPagina] = useState(1)
  const [resultados, setResultados] = useState([])
  const [totalPaginas, setTotalPaginas] = useState(1)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)
  const [yaBusco, setYaBusco] = useState(false)
  const [toast, setToast] = useState(null)

  async function buscarPrecios(termino, paginaAConsultar, ordenAConsultar) {
    if (!termino.trim()) return
    if (cargando) {
      setToast({ type: 'err', message: 'PROCESANDO SOLICITUD ANTERIOR, NO SATURAR' })
      return
    }
    setCargando(true)
    setError(null)
    try {
      const params = new URLSearchParams({ q: termino, page: String(paginaAConsultar), order: ordenAConsultar })
      const res = await fetch(`/api/comparador/buscar?${params.toString()}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Error al buscar precios')
      setResultados(data.resultados || [])
      setTotalPaginas(data.totalPaginas || 1)
    } catch (err) {
      setError(err.message || 'No pudimos buscar los precios. Probá de nuevo en un rato.')
      setResultados([])
    } finally {
      setCargando(false)
      setYaBusco(true)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    setTerminoActivo(busqueda)
    setPagina(1)
    buscarPrecios(busqueda, 1, orden)
  }

  function handleCambiarOrden(nuevoOrden) {
    setOrden(nuevoOrden)
    setPagina(1)
    if (terminoActivo) buscarPrecios(terminoActivo, 1, nuevoOrden)
  }

  function handleCambiarPagina(nuevaPagina) {
    setPagina(nuevaPagina)
    buscarPrecios(terminoActivo, nuevaPagina, orden)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Header />
      <main className="max-w-[1120px] mx-auto px-7 py-12">
        <section className="mb-10">
          <h1 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3">Comparador de Precios</h1>
          <p className="text-muted text-[15px] max-w-[560px]">Buscá un componente y te mostramos los precios de varias tiendas, ordenados de menor a mayor, con link directo para comprar.</p>
        </section>

        <section className="mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscá un componente: SSD, SSD 1TB, RTX 4060..." className="flex-1 border border-line rounded-md px-4 py-3 bg-bg text-ink text-[15px] placeholder:text-muted focus:outline-none focus:border-blue transition-colors" />
            <button type="submit" disabled={cargando || !busqueda.trim()} className="border border-blue text-blue font-mono text-[12.5px] tracking-wide px-6 py-3 rounded-md hover:bg-blue hover:text-[#081026] transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
              {cargando ? 'Buscando…' : 'Buscar'}
            </button>
          </form>
        </section>

        {yaBusco && (
          <section className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-muted text-[13px]">Ordenar por:</span>
              <button onClick={() => handleCambiarOrden('asc')} className={`text-[13px] px-3 py-1.5 rounded-md border transition-colors ${ orden === 'asc' ? 'border-blue text-blue' : 'border-line text-muted hover:text-ink' }`}>Menor a mayor precio</button>
              <button onClick={() => handleCambiarOrden('desc')} className={`text-[13px] px-3 py-1.5 rounded-md border transition-colors ${ orden === 'desc' ? 'border-blue text-blue' : 'border-line text-muted hover:text-ink' }`}>Mayor a menor precio</button>
            </div>
            {cargando && (
              <span className="text-muted text-[13px] font-mono animate-blink flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-muted inline-block"></span> Cargando...
              </span>
            )}
          </section>
        )}

        {error && <p className="text-[14px] text-red-400 mb-6">{error}</p>}
        {!error && yaBusco && !cargando && resultados.length === 0 && (
          <p className="text-muted text-[14px] mb-6">No encontramos resultados para "{terminoActivo}". Probá con otro término.</p>
        )}

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {resultados.map((producto, idx) => (
            <article key={producto.id || idx} className="border border-line rounded-md p-4 bg-bg flex flex-col justify-between">
              <div>
                <div className="w-full h-44 bg-[#0a0a0e] rounded mb-3 overflow-hidden flex items-center justify-center p-2 border border-line/40 relative">
                  {producto.imagen ? (
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
    e.target.onerror = null; // Prevenir loop infinito
    e.target.style.display = 'none'; // Ocultar imagen rota
    const fallback = e.target.parentElement.querySelector('.fallback-text') || 
                     e.target.nextSibling;
    if (fallback) fallback.style.display = 'block';
  }}
                    />
                  ) : null}
                  <span className="fallback-text font-mono text-[11px] text-muted uppercase" style={{ display: producto.imagen ? 'none' : 'block' }}>
                    Sin imagen
                  </span>
                </div>
                <span className="font-mono text-[11px] text-muted uppercase tracking-wide mb-1 block">{producto.tienda}</span>
                <h3 className="font-display text-[14px] text-ink leading-snug mb-3 line-clamp-2">{producto.nombre}</h3>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-line/50 mt-2">
                <span className="font-mono text-[17px] text-ink font-semibold">${producto.precio.toLocaleString('es-AR')}</span>
<a
  href={producto.url || producto.link || '#'} // ✅ Agregado || '#' como último respaldo
  target="_blank"
  rel="noopener noreferrer"
  className="font-mono text-[12px] text-blue hover:underline"
>
  Ver oferta →
</a>              </div>
            </article>
          ))}
        </section>

        {yaBusco && totalPaginas > 1 && (
          <section className="flex items-center justify-center gap-2">
            <button onClick={() => handleCambiarPagina(pagina - 1)} disabled={pagina <= 1 || cargando} className="text-[13px] px-3 py-1.5 rounded-md border border-line text-muted hover:text-ink transition-colors disabled:opacity-30 disabled:cursor-not-allowed">Anterior</button>
            <span className="text-muted text-[13px] px-2">Página {pagina} de {totalPaginas}</span>
            <button onClick={() => handleCambiarPagina(pagina + 1)} disabled={pagina >= totalPaginas || cargando} className="text-[13px] px-3 py-1.5 rounded-md border border-line text-muted hover:text-ink transition-colors disabled:opacity-30 disabled:cursor-not-allowed">Siguiente</button>
          </section>
        )}
      </main>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}

### Gracias.jsx

import { Link } from "react-router-dom";

export default function Gracias() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl text-ink mb-4">
          ¡Gracias por confiar en nosotros!
        </h1>
        <p className="text-muted mb-8">
          Nos pondremos en contacto lo antes posible.
        </p>
        <Link
          to="/"
          className="inline-block border border-line px-6 py-3 rounded-lg text-blue hover:bg-blue/10 transition"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}

### Home.jsx

import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import Promos from '../components/Promos.jsx'
import Zonas, { barrios } from '../components/Zonas.jsx'
import RedesSociales from '../components/RedesSociales.jsx'
import CookieBanner from '../components/CookieBanner.jsx'
import Footer from '../components/Footer.jsx'
import Seo, { SITE_URL } from '../components/Seo.jsx'

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'PolTech',
  image: `${SITE_URL}/og-image.jpg`,
  description:
    'Reparación, limpieza, armado y mantenimiento de PCs a domicilio o en taller, en el noroeste de la Ciudad de Buenos Aires.',
  url: `${SITE_URL}/`,
  telephone: '+5491139580738',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ciudad Autónoma de Buenos Aires',
    addressRegion: 'CABA',
    addressCountry: 'AR',
  },
  areaServed: barrios.map((name) => ({ '@type': 'Place', name })),
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '19:00',
  },
  sameAs: [
    'https://www.instagram.com/poltech.arg/',
    'https://www.tiktok.com/@poltech.arg'
  ],
}

export default function Home() {
  return (
    <>
      <Seo
        title="PolTech | Reparación y mantenimiento de PCs en Buenos Aires"
        description="Reparación, limpieza, armado y mantenimiento de PCs en Villa del Parque, Villa Devoto, Floresta y otros barrios de Buenos Aires. Presupuesto sin cargo."
        path="/"
        schema={localBusinessSchema}
      />
      <Header />
      <main>
        <Hero />
        <Services />
        <div className="max-w-[1120px] mx-auto px-7"><div className="section-line" /></div>
        <Promos />
        <div className="max-w-[1120px] mx-auto px-7"><div className="section-line" /></div>
        <Zonas />
        <div className="max-w-[1120px] mx-auto px-7"><div className="section-line" /></div>
        <RedesSociales />
      </main>
      <Footer />
      <CookieBanner />
    </>
  )
}

### MisArmados.jsx

import { useState, useEffect } from 'react'
import Header from '../components/Header.jsx'
import { obtenerArmadosGuardados, eliminarArmadoGuardado } from '../utils/armadosGuardados'

const WHATSAPP_NUMERO = '5491139580738'

const ETIQUETAS = {
  procesador: 'Procesador',
  motherboard: 'Motherboard',
  ram: 'Memoria RAM',
  almacenamiento: 'Almacenamiento',
  placaDeVideo: 'Placa de Video',
  gabinete: 'Gabinete',
  fuente: 'Fuente',
}

function formatearPrecio(precio) {
  return typeof precio === 'number' ? precio.toLocaleString('es-AR') : '0'
}

function armarMensajeWhatsApp(armado) {
  const lineas = Object.entries(ETIQUETAS).map(([clave, label]) => {
    const valor = armado.componentes?.[clave]
    if (Array.isArray(valor)) {
      if (valor.length === 0) return `${label}: Sin elegir`
      return `${label}: ${valor.map((v) => `${v.nombre} ($${formatearPrecio(v.precio)})`).join(' + ')}`
    }
    return valor ? `${label}: ${valor.nombre} - $${formatearPrecio(valor.precio)}` : `${label}: Sin elegir`
  })
  const mensaje = `Hola! Quiero retomar este armado que guardé en PolTech:\n\n${lineas.join(
    '\n'
  )}\n\nTotal estimado: $${formatearPrecio(armado.total)}`
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`
}

export default function MisArmados() {
  const [armados, setArmados] = useState([])
  const [cargado, setCargado] = useState(false)

  useEffect(() => {
    setArmados(obtenerArmadosGuardados())
    setCargado(true)
  }, [])

  const handleEliminar = (id) => {
    const restantes = eliminarArmadoGuardado(id)
    setArmados(restantes)
  }

  return (
    <>
      <Header />

      <main className="max-w-[900px] mx-auto px-6 py-8 pb-24">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-2xl font-bold text-ink">Mis Armados Guardados</h1>
          <a
            href="/armado-pc"
            className="font-mono text-xs text-blue hover:underline bg-blue/10 px-3 py-1.5 rounded-lg border border-blue/30"
          >
            ‹ Volver al armador
          </a>
        </div>

        <div className="mb-6 p-3.5 bg-amber-950/40 border border-amber-600/50 rounded-xl text-amber-300 font-mono text-xs">
          ⚠️ Atención: estos armados se guardan en las cookies de tu navegador. Si las borrás (o usás otro navegador/dispositivo), vas a perder esta lista.
        </div>

        {cargado && armados.length === 0 && (
          <div className="bg-[#09090b] border border-line rounded-xl p-10 text-center">
            <p className="text-muted text-sm">
              Todavía no guardaste ningún armado. Armá una PC y tocá "Guardar armado" para verla acá.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-4">
          {armados.map((armado) => (
            <div key={armado.id} className="bg-[#09090b] border border-line rounded-xl p-5">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-line">
                <div>
                  <h2 className="font-display text-base font-semibold text-ink">{armado.nombre}</h2>
                  <span className="font-mono text-[11px] text-muted">
                    {new Date(armado.fecha).toLocaleString('es-AR')}
                  </span>
                </div>
                <div className="font-display font-bold text-xl text-ok">${formatearPrecio(armado.total)}</div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 mb-4">
                {Object.entries(ETIQUETAS).map(([clave, label]) => {
                  const valor = armado.componentes?.[clave]
                  const texto = Array.isArray(valor)
                    ? valor.length > 0
                      ? valor.map((v) => v.nombre).join(' + ')
                      : 'Sin elegir'
                    : valor
                    ? valor.nombre
                    : 'Sin elegir'

                  return (
                    <li key={clave} className="text-xs font-mono text-muted flex gap-2">
                      <span className="text-ink/70 shrink-0">{label}:</span>
                      <span className="truncate">{texto}</span>
                    </li>
                  )
                })}
              </ul>

              <div className="flex gap-3">
                <a
                  href={armarMensajeWhatsApp(armado)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs px-3 py-1.5 rounded-lg bg-ok text-black hover:bg-ok/90 font-semibold"
                >
                  Pedir por WhatsApp
                </a>
                <button
                  onClick={() => handleEliminar(armado.id)}
                  className="font-mono text-xs px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 font-semibold"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}

### PersonalDesarrolloWeb.jsx

import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function PersonalDesarrolloWeb() {
  return (
    <>
      <Seo title="Desarrollo Web | Panel Interno" description="Herramientas de desarrollo web." path="/personal/desarrollo-web" noindex={true} />
      <div className="min-h-screen bg-bg text-ink p-8">
        <div className="max-w-4xl mx-auto">
          <Link to="/personal/inicio" className="inline-flex items-center gap-2 text-sm text-muted hover:text-blue mb-8 transition-colors">
            ← Volver al Panel Principal
          </Link>

          <h1 className="font-display text-3xl font-bold text-blue mb-2">Desarrollo Web</h1>
          <p className="text-muted mb-8">Herramientas y recursos para la captación de clientes de sitios web.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Opción A: Portafolio */}
            <div className="bg-elev border border-line rounded-xl p-8 opacity-60 cursor-not-allowed">
              <h3 className="font-display text-xl font-semibold text-ink mb-2">Portafolio de Proyectos</h3>
              <p className="text-sm text-muted mb-4">Demostración de sitios web y sistemas desarrollados (PolTech y clientes).</p>
              <span className="font-mono text-xs bg-line/20 text-muted px-2 py-1 rounded">En construcción</span>
            </div>

            {/* Opción B: Prospectos */}
            <Link to="/personal/prospectos" className="group bg-elev border border-line rounded-xl p-8 hover:border-green-500 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/5">
              <h3 className="font-display text-xl font-semibold text-ink mb-2 group-hover:text-green-400">Ver Prospecto de Clientes</h3>
              <p className="text-sm text-muted mb-4">Accedé a la base de datos de negocios en CABA/GBA sin sitio web para contactar.</p>
              <span className="font-mono text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded border border-green-500/20">Disponible →</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

### PersonalInicio.jsx

import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function PersonalInicio() {
  const handleLogout = () => {
    localStorage.removeItem('poltech_personal_auth')
    window.location.href = '/personal'
  }

  return (
    <>
      <Seo title="Panel Interno | PolTech" description="Panel de control privado." path="/personal/inicio" noindex={true} />
      <div className="min-h-screen bg-bg text-ink p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-10 border-b border-line pb-4">
            <h1 className="font-display text-3xl font-bold text-blue">Panel Interno PolTech</h1>
            <button onClick={handleLogout} className="text-xs font-mono text-muted hover:text-red-400 border border-line px-3 py-1.5 rounded transition-colors">
              Cerrar Sesión
            </button>
          </div>

          <h2 className="font-mono text-sm text-muted uppercase tracking-wider mb-6">Seleccioná un área de trabajo:</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Opción 1: Desarrollo Web */}
            <Link to="/personal/desarrollo-web" className="group bg-elev border border-line rounded-xl p-8 hover:border-blue transition-all duration-300 hover:shadow-lg hover:shadow-blue/5">
              <div className="w-12 h-12 bg-blue/10 rounded-lg flex items-center justify-center text-blue mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                </div>
              <h3 className="font-display text-xl font-semibold text-ink mb-2">Desarrollo Web</h3>
              <p className="text-sm text-muted">Accedé al portafolio, la lista de prospectos y las herramientas de venta para clientes externos.</p>
            </Link>

            {/* Opción 2: Reparación y Mantenimiento */}
            <Link to="/personal/reparacion" className="group bg-elev border border-line rounded-xl p-8 hover:border-copper transition-all duration-300 hover:shadow-lg hover:shadow-copper/5">
              <div className="w-12 h-12 bg-copper/10 rounded-lg flex items-center justify-center text-copper mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-ink mb-2">Reparación y Mantenimiento</h3>
              <p className="text-sm text-muted">Gestión de turnos, historial de clientes de PolTech y métricas del taller. (Próximamente)</p>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

### PersonalLogin.jsx

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function PersonalLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setCargando(true)
    setError('')

    try {
      const res = await fetch('/api/personal/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })

      const data = await res.json()

      if (res.ok) {
        navigate('/personal/inicio')
      } else {
        setError(data.error || 'Contraseña incorrecta')
        setPassword('')
      }
    } catch (err) {
      setError('Error de conexión. Intentá de nuevo.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <>
      <Seo title="Acceso Privado | PolTech" description="Área de acceso restringido." path="/personal" noindex={true} />
      <div className="min-h-screen bg-bg flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-elev border border-line rounded-2xl p-8 shadow-2xl">
          <h1 className="font-display text-2xl text-ink mb-2 text-center">Acceso Restringido</h1>
          <p className="text-muted text-sm text-center mb-6">Esta área es solo para uso interno de PolTech.</p>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError('') }}
              placeholder="Contraseña"
              className="w-full bg-bg border border-line rounded-lg px-4 py-3 text-ink focus:border-blue outline-none transition-colors"
              autoFocus
              disabled={cargando}
            />
            {error && (
              <p className="text-red-400 text-xs font-mono text-center bg-red-950/30 p-2 rounded border border-red-900/50">{error}</p>
            )}
            <button
              type="submit"
              disabled={cargando}
              className="w-full bg-blue text-black font-mono font-bold text-sm uppercase tracking-wider py-3 rounded-lg hover:bg-blue/90 transition-colors disabled:opacity-50"
            >
              {cargando ? 'Verificando...' : 'Ingresar'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

### PersonalPortafolio.jsx

import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function PersonalPortafolio() {
  const handleLogout = () => {
    localStorage.removeItem('poltech_personal_auth')
    window.location.href = '/personal'
  }

  return (
    <>
      {/* También protegemos esta página del SEO */}
      <Seo 
        title="Portafolio Interno | PolTech" 
        description="Panel de control y portafolio privado." 
        path="/personal/portafolio" 
        noindex={true} 
      />
      <div className="min-h-screen bg-bg text-ink p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8 border-b border-line pb-4">
            <h1 className="font-display text-3xl font-bold text-blue">Portafolio Interno PolTech</h1>
            <button 
              onClick={handleLogout}
              className="text-xs font-mono text-muted hover:text-red-400 border border-line px-3 py-1.5 rounded transition-colors"
            >
              Cerrar Sesión
            </button>
            <Link to="/" className="text-xs font-mono text-muted hover:text-ink border border-line px-3 py-1.5 rounded transition-colors ml-2">
              Ir al sitio público
            </Link>
          </div>

          <div className="bg-elev border border-line rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">Bienvenido, Dante.</h2>
            <p className="text-muted mb-6">
              Esta página no está indexada en Google y requiere contraseña para ser vista. 
              Aquí puedes mostrar tus proyectos, tu Excel de prospectos, o demos privadas a clientes.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-bg border border-line p-4 rounded-lg">
                <h3 className="font-mono text-sm text-copper mb-2">PROYECTO 1</h3>
                <p className="text-sm text-muted">Sistema de Auto-armado de PC con validación de compatibilidad en tiempo real.</p>
              </div>
              <div className="bg-bg border border-line p-4 rounded-lg">
                <h3 className="font-mono text-sm text-copper mb-2">PROYECTO 2</h3>
                <p className="text-sm text-muted">Scraper de precios en tiempo real para FullH4rd, Maximus y Venex.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

### PersonalProspectos.jsx

import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function PersonalProspectos() {
  const [prospectos, setProspectos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  
  // Filtros
  const [filtroRubro, setFiltroRubro] = useState('')
  const [filtroPotencial, setFiltroPotencial] = useState('')
  const [filtroID, setFiltroID] = useState('')
  
  // Ordenamiento
  const [ordenID, setOrdenID] = useState('asc') // 'asc' o 'desc'
  
  // Upload Excel
  const [subiendo, setSubiendo] = useState(false)
  const [uploadResult, setUploadResult] = useState(null)
  
  // Form manual
  const [mostrarForm, setMostrarForm] = useState(false)
  const [nuevoProspecto, setNuevoProspecto] = useState({
    nombre: '',
    rubro: '',
    zona: '',
    localidad: '',
    direccion: '',
    contacto: '',
    potencialWeb: 'Tal vez necesite una'
  })

  useEffect(() => {
    cargarProspectos()
  }, [])

  async function handleUploadExcel(e) {
    const file = e.target.files[0]
    if (!file) return

    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      alert('Por favor subí un archivo Excel (.xlsx o .xls)')
      return
    }

    setSubiendo(true)
    setUploadResult(null)

    try {
      const reader = new FileReader()
      reader.onload = async (event) => {
        try {
          const base64File = event.target.result
          const res = await fetch('/api/prospectos/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ base64File })
          })
          const data = await res.json()
          if (!res.ok) throw new Error(data.error)
          
          setUploadResult({ type: 'success', message: data.mensaje, detalles: data.detalles })
          await cargarProspectos()
          e.target.value = ''
        } catch (err) {
          setUploadResult({ type: 'error', message: err.message })
        } finally {
          setSubiendo(false)
        }
      }
      reader.onerror = () => {
        setUploadResult({ type: 'error', message: 'Error al leer el archivo' })
        setSubiendo(false)
      }
      reader.readAsDataURL(file)
    } catch (err) {
      setUploadResult({ type: 'error', message: err.message })
      setSubiendo(false)
    }
  }

  async function cargarProspectos() {
    try {
      const res = await fetch('/api/prospectos')
      if (!res.ok) throw new Error('Error al cargar prospectos')
      const data = await res.json()
      setProspectos(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  async function handleEliminar(id) {
    if (!confirm('¿Estás seguro de eliminar este prospecto?')) return
    try {
      const res = await fetch('/api/prospectos/eliminar', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      })
      if (!res.ok) throw new Error('Error al eliminar')
      cargarProspectos()
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  // ✅ NUEVO: Toggle de contactado
  async function handleToggleContactado(id) {
    try {
      const res = await fetch('/api/prospectos/toggle-contactado', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      })
      if (!res.ok) throw new Error('Error al actualizar')
      cargarProspectos()
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  async function handleAgregar(e) {
    e.preventDefault()
    try {
      const res = await fetch('/api/prospectos/agregar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoProspecto)
      })
      if (!res.ok) throw new Error('Error al agregar')
      
      setMostrarForm(false)
      setNuevoProspecto({
        nombre: '', rubro: '', zona: '', localidad: '',
        direccion: '', contacto: '', potencialWeb: 'Tal vez necesite una'
      })
      cargarProspectos()
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  // Filtros y ordenamiento
  const rubrosUnicos = [...new Set(prospectos.map(p => p.rubro))].sort()
  
  const prospectosFiltrados = prospectos
    .filter(p => {
      const matchRubro = !filtroRubro || p.rubro === filtroRubro
      const matchPotencial = !filtroPotencial || p.potencialWeb === filtroPotencial
      const matchID = !filtroID || p.id.toLowerCase().includes(filtroID.toLowerCase())
      return matchRubro && matchPotencial && matchID
    })
    .sort((a, b) => {
      // Ordenar por ID (numérico si es posible, sino alfabético)
      const idA = parseInt(a.id) || a.id
      const idB = parseInt(b.id) || b.id
      
      if (typeof idA === 'number' && typeof idB === 'number') {
        return ordenID === 'asc' ? idA - idB : idB - idA
      }
      return ordenID === 'asc' 
        ? String(idA).localeCompare(String(idB))
        : String(idB).localeCompare(String(idA))
    })

  if (cargando) {
    return (
      <div className="min-h-screen bg-bg text-ink p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-blue border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted font-mono text-sm">Cargando prospectos...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Seo title="Prospectos de Clientes | Panel Interno" description="Gestión de prospectos." path="/personal/prospectos" noindex={true} />
      
      <div className="min-h-screen bg-bg text-ink p-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <Link to="/personal/desarrollo-web" className="text-sm text-muted hover:text-blue mb-2 inline-block">
                ← Volver
              </Link>
              <h1 className="font-display text-3xl font-bold text-blue">Prospectos de Clientes</h1>
              <p className="text-muted mt-2">
                {prospectosFiltrados.length} de {prospectos.length} negocios sin sitio web
              </p>
            </div>
            
            <div className="flex gap-3">
              <label className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-mono text-sm font-bold cursor-pointer transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                {subiendo ? 'Subiendo...' : 'Subir Excel'}
                <input type="file" accept=".xlsx,.xls" onChange={handleUploadExcel} disabled={subiendo} className="hidden" />
              </label>

              <button onClick={() => setMostrarForm(!mostrarForm)} className="bg-blue text-black px-4 py-2 rounded-lg font-mono text-sm font-bold hover:bg-blue/90 transition">
                {mostrarForm ? 'Cancelar' : '+ Agregar Prospecto'}
              </button>
            </div>
          </div>

          {/* Upload result */}
          {uploadResult && (
            <div className={`mb-6 p-4 rounded-lg border ${uploadResult.type === 'success' ? 'bg-green-950/40 border-green-600/50 text-green-300' : 'bg-red-950/40 border-red-600/50 text-red-300'}`}>
              <p className="font-mono text-sm font-bold mb-2">{uploadResult.message}</p>
              {uploadResult.detalles && (
                <div className="text-xs space-y-1">
                  <p>Total de filas: {uploadResult.detalles.totalFilas}</p>
                  <p>Procesados: {uploadResult.detalles.procesados}</p>
                  <p>Nuevos: {uploadResult.detalles.nuevos}</p>
                  <p>Duplicados: {uploadResult.detalles.duplicados}</p>
                  {uploadResult.detalles.errores > 0 && <p className="text-amber-400">Errores: {uploadResult.detalles.errores}</p>}
                </div>
              )}
              <button onClick={() => setUploadResult(null)} className="mt-3 text-xs underline hover:no-underline">Cerrar</button>
            </div>
          )}

          {/* Form manual */}
          {mostrarForm && (
            <form onSubmit={handleAgregar} className="bg-elev border border-line rounded-xl p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Nombre del negocio *</label>
                <input type="text" required value={nuevoProspecto.nombre} onChange={e => setNuevoProspecto({...nuevoProspecto, nombre: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Rubro *</label>
                <input type="text" required value={nuevoProspecto.rubro} onChange={e => setNuevoProspecto({...nuevoProspecto, rubro: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Localidad</label>
                <input type="text" value={nuevoProspecto.localidad} onChange={e => setNuevoProspecto({...nuevoProspecto, localidad: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Zona</label>
                <select value={nuevoProspecto.zona} onChange={e => setNuevoProspecto({...nuevoProspecto, zona: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none">
                  <option value="">Seleccionar...</option>
                  <option value="CABA">CABA</option>
                  <option value="GBA Oeste">GBA Oeste</option>
                  <option value="GBA Sur">GBA Sur</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-mono text-muted mb-1">Dirección</label>
                <input type="text" value={nuevoProspecto.direccion} onChange={e => setNuevoProspecto({...nuevoProspecto, direccion: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-mono text-muted mb-1">Link / Contacto</label>
                <input type="text" value={nuevoProspecto.contacto} onChange={e => setNuevoProspecto({...nuevoProspecto, contacto: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none" placeholder="https://..., 011..., @instagram..." />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Potencial Web</label>
                <select value={nuevoProspecto.potencialWeb} onChange={e => setNuevoProspecto({...nuevoProspecto, potencialWeb: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none">
                  <option value="Seguro necesita web">Seguro necesita web</option>
                  <option value="Tal vez necesite una">Tal vez necesite una</option>
                  <option value="Probable que no">Probable que no</option>
                </select>
              </div>
              <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                <button type="button" onClick={() => setMostrarForm(false)} className="px-4 py-2 border border-line rounded text-sm text-muted hover:text-ink">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-blue text-black rounded text-sm font-bold hover:bg-blue/90">Guardar Prospecto</button>
              </div>
            </form>
          )}

          {/* Filtros y Ordenamiento */}
          <div className="bg-elev border border-line rounded-xl p-4 mb-6 flex flex-wrap gap-4 items-end">
            <div>
              <label className="block text-xs font-mono text-muted mb-1">Buscar por ID:</label>
              <input
                type="text"
                value={filtroID}
                onChange={e => setFiltroID(e.target.value)}
                placeholder="Ej: 21, 12..."
                className="bg-bg border border-line rounded px-3 py-1.5 text-sm focus:border-blue outline-none w-32"
              />
            </div>
            
            <div>
              <label className="block text-xs font-mono text-muted mb-1">Filtrar por Rubro:</label>
              <select value={filtroRubro} onChange={e => setFiltroRubro(e.target.value)} className="bg-bg border border-line rounded px-3 py-1.5 text-sm focus:border-blue outline-none">
                <option value="">Todos</option>
                {rubrosUnicos.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-mono text-muted mb-1">Filtrar por Potencial Web:</label>
              <select value={filtroPotencial} onChange={e => setFiltroPotencial(e.target.value)} className="bg-bg border border-line rounded px-3 py-1.5 text-sm focus:border-blue outline-none">
                <option value="">Todos</option>
                <option value="Seguro necesita web">Seguro necesita web</option>
                <option value="Tal vez necesite una">Tal vez necesite una</option>
                <option value="Probable que no">Probable que no</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-muted mb-1">Ordenar por ID:</label>
              <div className="flex gap-1">
                <button
                  onClick={() => setOrdenID('asc')}
                  className={`px-3 py-1.5 rounded text-sm font-mono transition-colors ${
                    ordenID === 'asc' ? 'bg-blue text-black' : 'bg-bg border border-line text-muted hover:text-ink'
                  }`}
                >
                  ↑ Asc
                </button>
                <button
                  onClick={() => setOrdenID('desc')}
                  className={`px-3 py-1.5 rounded text-sm font-mono transition-colors ${
                    ordenID === 'desc' ? 'bg-blue text-black' : 'bg-bg border border-line text-muted hover:text-ink'
                  }`}
                >
                  ↓ Desc
                </button>
              </div>
            </div>
            
            {(filtroRubro || filtroPotencial || filtroID) && (
              <button
                onClick={() => { setFiltroRubro(''); setFiltroPotencial(''); setFiltroID('') }}
                className="text-xs text-muted hover:text-ink underline self-end ml-auto"
              >
                Limpiar filtros
              </button>
            )}
          </div>

          {/* Error */}
          {error && <div className="bg-red-950/40 border border-red-600/50 rounded-xl p-4 mb-6 text-red-300 text-sm">Error: {error}</div>}

          {/* Tabla */}
          <div className="bg-elev border border-line rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-bg border-b border-line">
                  <tr>
                    <th className="text-left text-xs font-mono text-muted p-4">ID</th>
                    <th className="text-left text-xs font-mono text-muted p-4">Nombre</th>
                    <th className="text-left text-xs font-mono text-muted p-4">Rubro</th>
                    <th className="text-left text-xs font-mono text-muted p-4">Link / Contacto</th>
                    <th className="text-left text-xs font-mono text-muted p-4">Potencial Web</th>
                    <th className="text-right text-xs font-mono text-muted p-4">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {prospectosFiltrados.map((p) => (
                    <tr key={p.id} className={`hover:bg-bg/50 transition ${p.contactado ? 'opacity-60' : ''}`}>
                      <td className="p-4 text-sm font-mono text-muted">{p.id}</td>
                      <td className="p-4">
                        <div className={`font-semibold ${p.contactado ? 'line-through text-muted' : 'text-ink'}`}>
                          {p.nombre}
                        </div>
                        {p.localidad && (
                          <div className="text-xs text-muted">{p.localidad}</div>
                        )}
                      </td>
                      <td className={`p-4 text-sm ${p.contactado ? 'line-through text-muted' : 'text-muted'}`}>
                        {p.rubro}
                      </td>
                      <td className="p-4 text-sm">
                        {p.contacto ? (
                          p.contacto.startsWith('http') ? (
                            <a href={p.contacto} target="_blank" rel="noopener noreferrer" className={`break-all ${p.contactado ? 'line-through' : ''} text-blue hover:underline`}>
                              {p.contacto}
                            </a>
                          ) : (
                            <span className={`text-muted break-all ${p.contactado ? 'line-through' : ''}`}>
                              {p.contacto}
                            </span>
                          )
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td className="p-4">
                        <span className={`text-xs font-mono px-2 py-1 rounded ${
                          p.potencialWeb === 'Seguro necesita web' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                          p.potencialWeb === 'Tal vez necesite una' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                          'bg-red-500/10 text-red-400 border border-red-500/20'
                        } ${p.contactado ? 'line-through opacity-60' : ''}`}>
                          {p.potencialWeb}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {/* ✅ NUEVO: Botón de contactado */}
                          <button
                            onClick={() => handleToggleContactado(p.id)}
                            title={p.contactado ? 'Marcar como no contactado' : 'Marcar como contactado'}
                            className={`px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                              p.contactado 
                                ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30'
                                : 'bg-bg border border-line text-muted hover:text-ink hover:border-blue'
                            }`}
                          >
                            {p.contactado ? '✓ Contactado' : 'Marcar contactado'}
                          </button>
                          
                          <button
                            onClick={() => handleEliminar(p.id)}
                            className="text-xs text-red-400 hover:text-red-300 font-mono px-2 py-1.5"
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {prospectosFiltrados.length === 0 && (
              <div className="p-8 text-center text-muted text-sm">
                No se encontraron prospectos con los filtros seleccionados.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

### PersonalReparacion.jsx

import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function PersonalReparacion() {
  return (
    <>
      <Seo title="Reparación PC | Panel Interno" description="Gestión de taller." path="/personal/reparacion" noindex={true} />
      <div className="min-h-screen bg-bg text-ink p-8 flex items-center justify-center">
        <div className="max-w-md text-center">
          <div className="w-16 h-16 bg-copper/10 rounded-full flex items-center justify-center text-copper mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          </div>
          <h1 className="font-display text-2xl font-bold text-ink mb-3">Módulo en Desarrollo</h1>
          <p className="text-muted mb-8">La sección de gestión de Reparación y Mantenimiento de PC estará disponible próximamente con el sistema de turnos y métricas.</p>
          <Link to="/personal/inicio" className="inline-block border border-line px-6 py-3 rounded-lg text-blue hover:bg-blue/10 transition font-mono text-sm">
            ← Volver al Panel Principal
          </Link>
        </div>
      </div>
    </>
  )
}

### Reservar.jsx

import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Seo from '../components/Seo.jsx'
// El envío del turno ahora pasa por /api/reservar (función serverless),
// que es quien tiene la Access Key de Web3Forms guardada del lado del servidor.
// Ver api/reservar.js.

const todayStr = new Date().toISOString().split('T')[0]

const initialForm = { email: '', phone: '', neighborhood: '', description: '', date: '', hour: '', minute: '' }

// Nombres legibles de cada campo, para el mensaje de error
const fieldLabels = {
  email: 'Email',
  phone: 'Teléfono',
  neighborhood: 'Barrio',
  date: 'Fecha de turno',
  hour: 'Hora',
  description: 'Descripción del problema',
}

// Horario de atención: 9 a 19hs, en punto o cada 15 minutos — siempre en formato 24hs,
// sin importar la configuración regional de la compu de quien completa el formulario.
const HOURS = Array.from({ length: 11 }, (_, i) => String(i + 9).padStart(2, '0')) // 09..19
const MINUTES = ['00', '15', '30', '45']

// --- Toast (cartelito abajo a la derecha) ---
function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(onClose, 5000)
    return () => clearTimeout(id)
  }, [toast, onClose])

  if (!toast) return null

  const isErr = toast.type === 'err'

  return (
    <div className="fixed bottom-5 right-5 z-[100] max-w-[340px] animate-[fadeIn_.2s_ease]">
      <div
        className={`flex items-start gap-3 rounded-lg border px-4 py-3.5 ${
          isErr ? 'bg-[#2a1414] border-[#f18a8a]/40' : 'bg-elev border-ok/40'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`w-[18px] h-[18px] flex-shrink-0 mt-0.5 ${isErr ? 'text-[#f18a8a]' : 'text-ok'}`}
        >
          {isErr ? (
            <>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5M12 16h.01" />
            </>
          ) : (
            <path d="M20 6L9 17l-5-5" />
          )}
        </svg>
        <p className="text-[13.5px] leading-snug font-mono">{toast.message}</p>
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="ml-auto text-muted hover:text-ink transition-colors leading-none text-lg"
        >
          ×
        </button>
      </div>
    </div>
  )
}

// Formato de email básico
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

// Teléfono argentino: solo dígitos (se ignoran espacios, guiones, +, paréntesis).
// Acepta local (10 dígitos, ej 1123456789), con código de país 54 (12 dígitos)
// o con el 9 de celular incluido, 54 9 ... (13 dígitos). Siempre debe empezar
// con 54 si trae código de país.
const isValidArgentinePhone = (value) => {
  const digits = value.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) return false
  if (digits.length > 10 && !digits.startsWith('54')) return false
  return true
}

// Límite de 1 turno por día, guardado en este navegador/dispositivo.
// Nota: esto NO es un límite por IP real (eso requeriría un backend propio),
// es un freno simple del lado del cliente para evitar el caso más común
// de alguien mandando varias solicitudes seguidas sin querer.
const BOOKING_STORAGE_KEY = 'poltech_last_booking_date'

function getLastBookingDate() {
  try {
    return localStorage.getItem(BOOKING_STORAGE_KEY)
  } catch {
    return null
  }
}

function setLastBookingDate(dateStr) {
  try {
    localStorage.setItem(BOOKING_STORAGE_KEY, dateStr)
  } catch {
    // localStorage no disponible (modo privado, etc.) — no bloqueamos el envío por esto
  }
}

export default function Reservar() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [toast, setToast] = useState(null)
  const [sending, setSending] = useState(false)
  const [alreadyBookedToday, setAlreadyBookedToday] = useState(false)

  useEffect(() => {
    setAlreadyBookedToday(getLastBookingDate() === todayStr)
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (getLastBookingDate() === todayStr) {
      setAlreadyBookedToday(true)
      setToast({
        type: 'err',
        message: 'Ya enviaste un turno hoy desde este dispositivo. Probá mañana o escribinos por WhatsApp.',
      })
      return
    }

    // Validación propia: campo por campo, mostrando el nombre del que falta
    for (const key of ['email', 'phone', 'neighborhood', 'date', 'hour', 'description']) {
      if (!form[key] || !form[key].trim()) {
        setToast({ type: 'err', message: `ERROR: No has completado el campo \`${fieldLabels[key]}\`` })
        return
      }
    }

    if (!isValidEmail(form.email)) {
      setToast({ type: 'err', message: 'ERROR: El campo `Email` no es un email válido' })
      return
    }

    if (!isValidArgentinePhone(form.phone)) {
      setToast({
        type: 'err',
        message: 'ERROR: El campo `Teléfono` no es un número de Argentina válido o está incompleto',
      })
      return
    }

    if (form.date < todayStr) {
      setToast({ type: 'err', message: 'Elegí una fecha a partir de hoy.' })
      return
    }

    setSending(true)

    const horaTurno = `${form.hour}:${form.minute || '00'}`

    try {
      const res = await fetch('/api/reservar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          phone: form.phone,
          neighborhood: form.neighborhood,
          date: form.date,
          time: horaTurno,
          description: form.description,
        }),
      })
      const result = await res.json()

            if (result.success) {
        setLastBookingDate(todayStr)

        // Google Analytics: avisamos que se generó un lead (turno reservado)
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'generate_lead', {
            event_category: 'reserva',
            event_label: 'formulario_reservar',
          })
        }

        navigate('/gracias')
      } else {
        setToast({
          type: 'err',
          message: result.message || 'No pudimos enviarlo. Probá de nuevo o escribinos por WhatsApp.',
        })
      }
    } catch (err) {
      setToast({ type: 'err', message: 'Error de conexión. Probá de nuevo o escribinos por WhatsApp.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <Seo
        title="Reservar turno | PolTech — Reparación de PCs en Buenos Aires"
        description="Reservá tu turno online para reparación, limpieza o mantenimiento de tu PC en Buenos Aires. Te confirmamos por email o WhatsApp antes de la fecha elegida."
        path="/reservar"
      />
      <Header />

      <main>
      <section className="max-w-[1120px] mx-auto px-7 pt-16 pb-2">
        <Link to="/" className="inline-flex items-center gap-2 text-[13.5px] text-muted hover:text-ink transition-colors no-underline mb-6">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[15px] h-[15px]">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Volver al inicio
        </Link>
        <h1 className="font-display font-bold text-[36px] md:text-[56px] tracking-tight">Reservá tu turno</h1>
        <p className="text-muted mt-3.5 text-[15.5px] max-w-[520px] leading-relaxed">
          Contanos qué le pasa a tu equipo y cuándo te queda cómodo. Te confirmamos por
          email o WhatsApp antes de esa fecha.
        </p>
      </section>

      <section className="max-w-[1120px] mx-auto px-7 my-10 mb-24">
        <div className="border border-line rounded-lg p-8 md:p-12 grid md:grid-cols-[0.9fr_1.1fr] gap-11">
          <div>
            <h2 className="font-display font-semibold text-[15px]">Datos del turno</h2>
            <p className="text-muted mt-3.5 text-[15px] leading-relaxed">
              Completá el formulario con tu contacto, la fecha que preferís y una breve
              descripción del problema.
            </p>
            <div className="mt-6 flex gap-2.5 items-start text-[12.5px] text-muted border-t border-line pt-5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[15px] h-[15px] text-blue flex-shrink-0 mt-0.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 3" />
              </svg>
              <span>Atendemos de lunes a sábado, de 9 a 19hs. Te confirmamos horario exacto por email o WhatsApp.</span>
            </div>
            <div className="mt-3.5 flex gap-2.5 items-start text-[12.5px] text-muted">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[15px] h-[15px] text-blue flex-shrink-0 mt-0.5">
                <path d="M12 9v4M12 17h.01" />
                <circle cx="12" cy="12" r="9" />
              </svg>
              <span>Por dispositivo se permite un turno por día. Si necesitás cambiar algo del que ya enviaste, escribinos directamente por WhatsApp.</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="grid gap-[18px]">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="field-label">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="tu@email.com"
                value={form.email}
                onChange={handleChange}
                className="field-input"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="field-label">Teléfono</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="11 1234-5678"
                value={form.phone}
                onChange={handleChange}
                className="field-input"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="neighborhood" className="field-label">Barrio</label>
              <input
                id="neighborhood"
                name="neighborhood"
                type="text"
                placeholder="Ej: Villa del Parque"
                value={form.neighborhood}
                onChange={handleChange}
                className="field-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="date" className="field-label">Fecha de turno</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  min={todayStr}
                  value={form.date}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="field-label">Hora (24hs)</span>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    id="hour"
                    name="hour"
                    value={form.hour}
                    onChange={handleChange}
                    className="field-input appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Hora</option>
                    {HOURS.map((h) => (
                      <option key={h} value={h}>{h}</option>
                    ))}
                  </select>
                  <select
                    id="minute"
                    name="minute"
                    value={form.minute}
                    onChange={handleChange}
                    className="field-input appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Min.</option>
                    {MINUTES.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="description" className="field-label">Descripción del problema</label>
              <textarea
                id="description"
                name="description"
                rows={4}
                placeholder="Ej: la PC no enciende, la notebook tarda mucho en arrancar..."
                value={form.description}
                onChange={handleChange}
                className="field-input resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={sending || alreadyBookedToday}
              className="btn-primary justify-center mt-1 disabled:opacity-60 disabled:cursor-default disabled:translate-y-0"
            >
              {sending ? 'Enviando...' : alreadyBookedToday ? 'Ya reservaste hoy' : 'Confirmar turno'}
            </button>
          </form>
        </div>
      </section>
      </main>

      <Footer />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}

## src/utils

### armadosGuardados.js

// src/utils/armadosGuardados.js
// Guarda un historial de armados de PC en una cookie del navegador.
//
// Nota importante: las cookies tienen un límite de tamaño (~4KB en la mayoría
// de los navegadores). Por eso acá solo se guarda lo esencial de cada
// componente (nombre y precio), no el objeto completo (imagen, tienda, id,
// etc). Con eso alcanza para mostrar el resumen del armado y volver a pedirlo
// por WhatsApp. Se limita además la cantidad de armados guardados para no
// pasarse del límite.

import { getCookie, setCookie } from './cookies'

const COOKIE_KEY = 'poltech_armados_guardados'
const MAX_ARMADOS_GUARDADOS = 8

function resumirProducto(prod) {
  if (!prod) return null
  return { nombre: prod.nombre || 'Sin nombre', precio: prod.precio || 0 }
}

function resumirLista(lista) {
  return (lista || []).map(resumirProducto).filter(Boolean)
}

export function obtenerArmadosGuardados() {
  const raw = getCookie(COOKIE_KEY)
  if (!raw) return []
  try {
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

// Recibe el objeto "seleccion" tal cual se usa en ArmadoPC.jsx y lo guarda resumido.
export function guardarArmadoActual(seleccion, total, nombreArmado = '') {
  const armado = {
    id: `${Date.now()}`,
    fecha: new Date().toISOString(),
    nombre: nombreArmado || `Armado del ${new Date().toLocaleDateString('es-AR')}`,
    total: total || 0,
    componentes: {
      procesador: resumirProducto(seleccion.procesador),
      motherboard: resumirProducto(seleccion.motherboard),
      ram: resumirLista(seleccion.ram),
      almacenamiento: resumirLista(seleccion.almacenamiento),
      placaDeVideo: resumirProducto(seleccion.placaDeVideo),
      gabinete: resumirProducto(seleccion.gabinete),
      fuente: resumirProducto(seleccion.fuente),
    },
  }

  const actuales = obtenerArmadosGuardados()
  const nuevos = [armado, ...actuales].slice(0, MAX_ARMADOS_GUARDADOS)
  setCookie(COOKIE_KEY, JSON.stringify(nuevos))
  return nuevos
}

export function eliminarArmadoGuardado(id) {
  const actuales = obtenerArmadosGuardados()
  const nuevos = actuales.filter((a) => a.id !== id)
  setCookie(COOKIE_KEY, JSON.stringify(nuevos))
  return nuevos
}

### autoArmadorEngine.js

// src/utils/autoArmadorEngine.js

function extraerEspecificaciones(nombre = '') {
  const norm = (nombre || '').toUpperCase()
  let socket = null

  // 🚨 FIX 1: Búsqueda directa de la palabra del socket (muchas tiendas lo ponen explícito)
  if (norm.includes('AM5') || norm.includes('SOCKET AM5')) socket = 'AM5'
  else if (norm.includes('AM4') || norm.includes('SOCKET AM4')) socket = 'AM4'
  else if (norm.includes('LGA1851')) socket = 'LGA1851'
  else if (norm.includes('LGA1700')) socket = 'LGA1700'
  else if (norm.includes('LGA1200')) socket = 'LGA1200'
  else if (norm.includes('LGA1151')) socket = 'LGA1151'
  
  // Si no lo encontró directo, usamos las reglas de procesadores
  if (!socket) {
    const ryzenMatch = norm.match(/RYZEN\s+[3579]\s+(\d{4})/)
    if (ryzenMatch) {
      const primerDigito = parseInt(ryzenMatch[1].charAt(0))
      socket = primerDigito >= 7 ? 'AM5' : 'AM4'
    } else if (norm.includes('ATHLON')) {
      socket = 'AM4'
    } else if (norm.includes('ULTRA')) {
      socket = 'LGA1851'
    } else {
      const intelMatch = norm.match(/I[3579][\s-]*(\d{2})\d{3}/)
      if (intelMatch) {
        const generacion = parseInt(intelMatch[1])
        if (generacion === 10 || generacion === 11) socket = 'LGA1200'
        else if (generacion >= 12 && generacion <= 14) socket = 'LGA1700'
      } else if (norm.includes('PENTIUM') || norm.includes('CELERON')) {
        const pentiumMatch = norm.match(/G(\d{4})/)
        if (pentiumMatch) {
          const modelo = parseInt(pentiumMatch[1])
          socket = modelo >= 7000 ? 'LGA1700' : 'LGA1200'
        }
      }
    }
  }

  if (!socket) {
    if (norm.includes('A320') || norm.includes('A420') || norm.includes('A520') || norm.includes('B350') || norm.includes('B450') || norm.includes('B550') || norm.includes('X370') || norm.includes('X470') || norm.includes('X570')) socket = 'AM4'
    else if (norm.includes('A620') || norm.includes('B650') || norm.includes('B840') || norm.includes('B850') || norm.includes('X670') || norm.includes('X870')) socket = 'AM5'
    else if (norm.includes('H610') || norm.includes('H670') || norm.includes('B660') || norm.includes('B760') || norm.includes('Z690') || norm.includes('Z790') || norm.includes('H770') || norm.includes('W680')) socket = 'LGA1700'
    else if (norm.includes('H410') || norm.includes('H470') || norm.includes('H510') || norm.includes('B460') || norm.includes('B560') || norm.includes('Z490') || norm.includes('Z590')) socket = 'LGA1200'
  }

  // --- 2. FALLBACK POR CHIPSET (Para Motherboards) ---
  if (!socket) {
    if (norm.includes('A320') || norm.includes('A420') || norm.includes('A520') ||
        norm.includes('B350') || norm.includes('B450') || norm.includes('B550') ||
        norm.includes('X370') || norm.includes('X470') || norm.includes('X570')) socket = 'AM4'
    else if (norm.includes('A620') || norm.includes('B650') || norm.includes('B840') ||
             norm.includes('B850') || norm.includes('X670') || norm.includes('X870')) socket = 'AM5'
    else if (norm.includes('H610') || norm.includes('H670') || norm.includes('B660') ||
             norm.includes('B760') || norm.includes('Z690') || norm.includes('Z790') ||
             norm.includes('H770') || norm.includes('W680')) socket = 'LGA1700'
    else if (norm.includes('H410') || norm.includes('H470') || norm.includes('H510') ||
             norm.includes('B460') || norm.includes('B560') || norm.includes('Z490') ||
             norm.includes('Z590')) socket = 'LGA1200'
  }

  // --- 3. DETECCIÓN DE RAM, SLOTS Y FORMATO ---
  let ramType = null
  if (/\bDDR5\b/.test(norm) || /\bD5\b/.test(norm)) ramType = 'DDR5'
  else if (/\bDDR4\b/.test(norm) || /\bD4\b/.test(norm)) ramType = 'DDR4'
  
  if (!ramType) {
    if (socket === 'AM5') ramType = 'DDR5'
    if (socket === 'AM4' || socket === 'LGA1200') ramType = 'DDR4'
  }

  let ramSlots = 4, m2Slots = 2, sataSlots = 4
  if (norm.includes('H610') || norm.includes('A320') || norm.includes('A520') || norm.includes('A620') || norm.includes('ITX') || norm.includes('2X DDR') || norm.includes('2 SLOTS') || norm.includes('2DIMM')) { 
    ramSlots = 2; m2Slots = 1 
  }
  
  let esM2 = norm.includes('M.2') || norm.includes('NVME') || norm.includes('2280')
  let esSata = norm.includes('SATA') || norm.includes('2.5') || norm.includes('3.5') || norm.includes('HDD') || norm.includes('RIGIDO') || (!esM2 && (norm.includes('SSD') || norm.includes('DISCO')))
  
  let formato = 'ATX'
  if (norm.includes('MINI-ITX') || norm.includes('ITX')) formato = 'ITX'
  else if (norm.includes('MICRO-ATX') || norm.includes('MATX') || norm.includes('M-ATX') || norm.includes('H610') || norm.includes('A520') || norm.includes('B660M') || norm.includes('B760M') || norm.includes('B550M') || norm.includes('B650M')) formato = 'MICRO-ATX'

  // --- 4. WATTS Y GRÁFICOS ---
  let wattsFuente = 0
  const matchWatts = norm.match(/(\d{3,4})\s*W/)
  if (matchWatts) wattsFuente = parseInt(matchWatts[1], 10)

  let wattsGpuRequeridos = 450
  if (norm.includes('4090') || norm.includes('3090') || norm.includes('7900 XTX')) wattsGpuRequeridos = 850
  else if (norm.includes('4080') || norm.includes('3080') || norm.includes('7900 XT')) wattsGpuRequeridos = 750
  else if (norm.includes('4070') || norm.includes('3070') || norm.includes('6800') || norm.includes('7800')) wattsGpuRequeridos = 650
  else if (norm.includes('4060') || norm.includes('3060') || norm.includes('6700') || norm.includes('7600')) wattsGpuRequeridos = 550

  const tieneGraficosIntegrados = norm.includes('3000G') || norm.includes('5600G') || norm.includes('5700G') || norm.includes('4600G') || norm.includes('3200G') || norm.includes('VEGA') || norm.includes('UHD') || (!norm.endsWith('F') && !norm.includes(' KF') && (norm.includes('I3') || norm.includes('I5') || norm.includes('I7') || norm.includes('I9')))

  return { socket, ramType, ramSlots, m2Slots, sataSlots, esM2, esSata, formato, wattsFuente, wattsGpuRequeridos, tieneGraficosIntegrados }
}

export function evaluarCompatibilidad(producto, categoriaClave, seleccionados) {
  if (!producto) return 'compatible'
  const specsCand = extraerEspecificaciones(producto.nombre || '')

  if (categoriaClave === 'motherboard' && seleccionados.procesador) {
    const specsCpu = extraerEspecificaciones(seleccionados.procesador.nombre || '')
    if (specsCpu.socket && specsCand.socket && specsCpu.socket !== specsCand.socket) return 'incompatible'
  }
  if (categoriaClave === 'procesador' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre || '')
    if (specsMb.socket && specsCand.socket && specsMb.socket !== specsCand.socket) return 'incompatible'
  }
  if (categoriaClave === 'ram' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre || '')
    if (specsMb.ramType && specsCand.ramType && specsMb.ramType !== specsCand.ramType) return 'incompatible'
  }
  if (categoriaClave === 'placaDeVideo' && seleccionados.fuente) {
    const specsFuente = extraerEspecificaciones(seleccionados.fuente.nombre || '')
    if (specsFuente.wattsFuente > 0 && specsFuente.wattsFuente < specsCand.wattsGpuRequeridos) return 'incompatible'
  }
  if (categoriaClave === 'fuente' && seleccionados.placaDeVideo) {
    const specsGpu = extraerEspecificaciones(seleccionados.placaDeVideo.nombre || '')
    if (specsCand.wattsFuente > 0 && specsCand.wattsFuente < specsGpu.wattsGpuRequeridos) return 'incompatible'
  }
  if (categoriaClave === 'gabinete' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre || '')
    if (specsMb.formato === 'ATX' && specsCand.formato === 'ITX') return 'incompatible'
  }

  return 'compatible'
}

// Distribución basada en el documento, reasignando el % de Cooler a Motherboard/Gabinete para cuadrar en 100%
const DISTRIBUCION_PERFILES = {
  // GAMING
  'gaming-esports': { procesador: 0.25, placaDeVideo: 0.30, ram: 0.15, almacenamiento: 0.10, motherboard: 0.12, fuente: 0.05, gabinete: 0.03 },
  'gaming-fhd': { procesador: 0.23, placaDeVideo: 0.40, ram: 0.12, almacenamiento: 0.09, motherboard: 0.09, fuente: 0.05, gabinete: 0.02 },
  'gaming-aaa': { procesador: 0.20, placaDeVideo: 0.45, ram: 0.12, almacenamiento: 0.09, motherboard: 0.07, fuente: 0.05, gabinete: 0.02 },
  'gaming-competitivo': { procesador: 0.28, placaDeVideo: 0.40, ram: 0.12, almacenamiento: 0.08, motherboard: 0.06, fuente: 0.04, gabinete: 0.02 },
  'gaming-1440p': { procesador: 0.20, placaDeVideo: 0.50, ram: 0.10, almacenamiento: 0.08, motherboard: 0.06, fuente: 0.04, gabinete: 0.02 },
  'gaming-4k': { procesador: 0.18, placaDeVideo: 0.55, ram: 0.10, almacenamiento: 0.08, motherboard: 0.04, fuente: 0.04, gabinete: 0.01 },
  'gaming-streaming': { procesador: 0.25, placaDeVideo: 0.45, ram: 0.14, almacenamiento: 0.07, motherboard: 0.05, fuente: 0.02, gabinete: 0.02 },

  // ESTUDIO
  'estudio-basico': { procesador: 0.25, placaDeVideo: 0.05, ram: 0.15, almacenamiento: 0.15, motherboard: 0.18, fuente: 0.08, gabinete: 0.14 },
  'estudio-avanzado': { procesador: 0.25, placaDeVideo: 0.10, ram: 0.18, almacenamiento: 0.15, motherboard: 0.15, fuente: 0.07, gabinete: 0.10 },
  'estudio-tecnico': { procesador: 0.27, placaDeVideo: 0.12, ram: 0.20, almacenamiento: 0.15, motherboard: 0.12, fuente: 0.06, gabinete: 0.08 },
  'estudio-profesional': { procesador: 0.28, placaDeVideo: 0.15, ram: 0.20, almacenamiento: 0.15, motherboard: 0.10, fuente: 0.06, gabinete: 0.06 },

  // TRABAJO
  'trabajo-oficina': { procesador: 0.25, placaDeVideo: 0.05, ram: 0.20, almacenamiento: 0.18, motherboard: 0.14, fuente: 0.07, gabinete: 0.11 },
  'trabajo-pesados': { procesador: 0.25, placaDeVideo: 0.30, ram: 0.15, almacenamiento: 0.10, motherboard: 0.10, fuente: 0.06, gabinete: 0.04 },
  'trabajo-empresarial': { procesador: 0.25, placaDeVideo: 0.05, ram: 0.25, almacenamiento: 0.20, motherboard: 0.13, fuente: 0.06, gabinete: 0.06 },
  'trabajo-profesional': { procesador: 0.25, placaDeVideo: 0.30, ram: 0.20, almacenamiento: 0.12, motherboard: 0.09, fuente: 0.06, gabinete: 0.04 },
  'trabajo-mixto': { procesador: 0.25, placaDeVideo: 0.22, ram: 0.20, almacenamiento: 0.15, motherboard: 0.08, fuente: 0.06, gabinete: 0.04 },
}

const ordenarDesc = (lista) => [...(lista || [])].sort((a, b) => (b.precio || 0) - (a.precio || 0))
const ordenarAsc = (lista) => [...(lista || [])].sort((a, b) => (a.precio || 0) - (b.precio || 0))

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Misma lógica que en ArmadoPC.jsx: nunca elegir un pendrive/memoria USB como "almacenamiento"
function esPendriveOMemoriaUSB(nombre = '') {
  const norm = (nombre || '').toUpperCase()
  const esDiscoReal = /(SSD|HDD|NVME|M\.2|DISCO\s*(R[IÍ]GIDO|S[OÓ]LIDO)|SATA\s*(2\.5|3\.5))/.test(norm)
  if (esDiscoReal) return false
  return /(PENDRIVE|PEN\s*DRIVE|MEMORIA\s*USB|USB\s*FLASH|FLASH\s*DRIVE|DATATRAVELER|CRUZER|JETFLASH|LAPIZ\s*(DE\s*)?MEMORIA|MEMORIA\s*FLASH)/.test(norm)
}

function costoItem(item) {
  return item?.precio || 0
}

// Suma el costo total de un combo (contempla arrays en ram/almacenamiento)
function calcularCostoCombo(combo) {
  const costoRam = (combo.ram || []).reduce((acc, r) => acc + costoItem(r), 0)
  const costoAlm = (combo.almacenamiento || []).reduce((acc, a) => acc + costoItem(a), 0)
  return (
    costoItem(combo.procesador) +
    costoItem(combo.motherboard) +
    costoRam +
    costoAlm +
    costoItem(combo.gabinete) +
    costoItem(combo.fuente) +
    costoItem(combo.placaDeVideo)
  )
}

// Arma el combo más barato posible que sea compatible, para saber el piso real de presupuesto
function calcularComboMinimo(dataCompleta, uso) {
  const cpuMin = ordenarAsc(dataCompleta.procesador)[0]
  const mbMin =
    ordenarAsc(dataCompleta.motherboard).find(
      (m) => evaluarCompatibilidad(m, 'motherboard', { procesador: cpuMin }) === 'compatible'
    ) || ordenarAsc(dataCompleta.motherboard)[0]
  const ramMin =
    ordenarAsc(dataCompleta.ram).find(
      (r) => evaluarCompatibilidad(r, 'ram', { motherboard: mbMin }) === 'compatible'
    ) || ordenarAsc(dataCompleta.ram)[0]
  const almMin = ordenarAsc((dataCompleta.almacenamiento || []).filter((a) => !esPendriveOMemoriaUSB(a?.nombre || '')))[0]
  const ftMin = ordenarAsc(dataCompleta.fuente)[0]
  const gabMin =
    ordenarAsc(dataCompleta.gabinete).find(
      (g) => evaluarCompatibilidad(g, 'gabinete', { motherboard: mbMin }) === 'compatible'
    ) || ordenarAsc(dataCompleta.gabinete)[0]

  const necesitaGpu = uso === 'gaming' || !extraerEspecificaciones(cpuMin?.nombre || '').tieneGraficosIntegrados
  const gpuMin = necesitaGpu ? ordenarAsc(dataCompleta.placaDeVideo)[0] : null

  const combo = {
    procesador: cpuMin,
    motherboard: mbMin,
    ram: ramMin ? [ramMin] : [],
    almacenamiento: almMin ? [almMin] : [],
    gabinete: gabMin,
    fuente: ftMin,
    placaDeVideo: gpuMin || null,
  }

  return { combo, total: calcularCostoCombo(combo) }
}

// Intenta bajar el costo del combo reemplazando componentes por alternativas más baratas
// y compatibles, empezando por las categorías de menor prioridad según el perfil elegido.
function catalogoDeCategoria(dataCompleta, cat) {
  const lista = dataCompleta[cat] || []
  return cat === 'almacenamiento' ? lista.filter((a) => !esPendriveOMemoriaUSB(a?.nombre || '')) : lista
}

function ajustarComboAPresupuesto(combo, dataCompleta, dist, limite) {
  let total = calcularCostoCombo(combo)
  if (total <= limite) return total

  const categoriasPorPrioridadAsc = Object.entries(dist)
    .sort((a, b) => a[1] - b[1])
    .map(([cat]) => cat)

  for (const cat of categoriasPorPrioridadAsc) {
    if (total <= limite) break

    if (cat === 'ram' || cat === 'almacenamiento') {
      const items = combo[cat] || []
      for (let i = 0; i < items.length; i++) {
        if (total <= limite) break
        const actual = items[i]
        const reqCompat = cat === 'ram' ? { motherboard: combo.motherboard } : {}
        const alternativa = ordenarAsc(catalogoDeCategoria(dataCompleta, cat)).find(
          (opt) =>
            opt.id !== actual?.id &&
            costoItem(opt) < costoItem(actual) &&
            evaluarCompatibilidad(opt, cat, reqCompat) === 'compatible'
        )
        if (alternativa) {
          total = total - costoItem(actual) + costoItem(alternativa)
          items[i] = alternativa
        }
      }
      combo[cat] = items
    } else if (cat === 'placaDeVideo') {
      // La GPU solo se toca si existe en el combo, y siempre respetando la fuente ya elegida
      const actual = combo.placaDeVideo
      if (actual) {
        const alternativa = ordenarAsc(dataCompleta.placaDeVideo).find(
          (opt) =>
            opt.id !== actual.id &&
            costoItem(opt) < costoItem(actual) &&
            evaluarCompatibilidad(opt, 'placaDeVideo', { fuente: combo.fuente }) === 'compatible'
        )
        if (alternativa) {
          total = total - costoItem(actual) + costoItem(alternativa)
          combo.placaDeVideo = alternativa
        }
      }
    } else {
      const actual = combo[cat]
      if (!actual) continue
      const reqCompat =
        cat === 'motherboard'
          ? { procesador: combo.procesador }
          : cat === 'procesador'
          ? { motherboard: combo.motherboard }
          : cat === 'gabinete'
          ? { motherboard: combo.motherboard }
          : cat === 'fuente'
          ? { placaDeVideo: combo.placaDeVideo }
          : {}
      const alternativa = ordenarAsc(dataCompleta[cat]).find(
        (opt) =>
          opt.id !== actual.id &&
          costoItem(opt) < costoItem(actual) &&
          evaluarCompatibilidad(opt, cat, reqCompat) === 'compatible'
      )
      if (alternativa) {
        total = total - costoItem(actual) + costoItem(alternativa)
        combo[cat] = alternativa
      }
    }
  }

  return total
}

// Última verificación: chequea que TODO el combo sea internamente compatible.
// Es una red de seguridad además de los chequeos que ya se hacen al seleccionar cada pieza.
function validarCompatibilidadCombo(combo) {
  if (evaluarCompatibilidad(combo.motherboard, 'motherboard', { procesador: combo.procesador }) === 'incompatible') return false
  if (combo.motherboard && (combo.ram || []).some((r) => evaluarCompatibilidad(r, 'ram', { motherboard: combo.motherboard }) === 'incompatible')) return false
  if (evaluarCompatibilidad(combo.gabinete, 'gabinete', { motherboard: combo.motherboard }) === 'incompatible') return false
  if (combo.placaDeVideo && evaluarCompatibilidad(combo.fuente, 'fuente', { placaDeVideo: combo.placaDeVideo }) === 'incompatible') return false
  return true
}

// Si por algún motivo el combo quedó con alguna incompatibilidad (defensa extra), se repara
// reemplazando el componente involucrado por el más barato que sí sea compatible.
function repararCompatibilidad(combo, dataCompleta) {
  if (evaluarCompatibilidad(combo.motherboard, 'motherboard', { procesador: combo.procesador }) === 'incompatible') {
    combo.motherboard =
      ordenarAsc(dataCompleta.motherboard).find(
        (m) => evaluarCompatibilidad(m, 'motherboard', { procesador: combo.procesador }) === 'compatible'
      ) || combo.motherboard
  }
  if ((combo.ram || []).some((r) => evaluarCompatibilidad(r, 'ram', { motherboard: combo.motherboard }) === 'incompatible')) {
    const ramCompatible = ordenarAsc(dataCompleta.ram).find(
      (r) => evaluarCompatibilidad(r, 'ram', { motherboard: combo.motherboard }) === 'compatible'
    )
    if (ramCompatible) combo.ram = combo.ram.map(() => ramCompatible)
  }
  if (evaluarCompatibilidad(combo.gabinete, 'gabinete', { motherboard: combo.motherboard }) === 'incompatible') {
    combo.gabinete =
      ordenarAsc(dataCompleta.gabinete).find(
        (g) => evaluarCompatibilidad(g, 'gabinete', { motherboard: combo.motherboard }) === 'compatible'
      ) || combo.gabinete
  }
  if (combo.placaDeVideo && evaluarCompatibilidad(combo.fuente, 'fuente', { placaDeVideo: combo.placaDeVideo }) === 'incompatible') {
    combo.fuente =
      ordenarAsc(dataCompleta.fuente).find(
        (f) => evaluarCompatibilidad(f, 'fuente', { placaDeVideo: combo.placaDeVideo }) === 'compatible'
      ) || combo.fuente
  }
  return calcularCostoCombo(combo)
}

export async function ejecutarAutoArmador({
  dataCompleta,
  uso,
  variante,
  presupuesto,
  permiteExceder = false,
  montoExceso = 0,
  onProgreso = null,
  delayMs = 450,
}) {
  const notificar = async (mensaje) => {
    if (onProgreso) onProgreso(mensaje)
    if (delayMs > 0) await sleep(delayMs)
  }

  const dist = DISTRIBUCION_PERFILES[variante] || DISTRIBUCION_PERFILES['trabajo-mixto']
  const limiteMaximo = Number(presupuesto || 0) + (permiteExceder ? Number(montoExceso || 0) : 0)

  const cpus = ordenarDesc(dataCompleta.procesador)
  const mbs = ordenarDesc(dataCompleta.motherboard)
  const rams = ordenarDesc(dataCompleta.ram)
  const alms = ordenarDesc((dataCompleta.almacenamiento || []).filter((a) => !esPendriveOMemoriaUSB(a?.nombre || '')))
  const gpus = ordenarDesc(dataCompleta.placaDeVideo)
  const gabs = ordenarDesc(dataCompleta.gabinete)
  const fts = ordenarDesc(dataCompleta.fuente)

  await notificar('Verificando presupuesto mínimo necesario...')

  // Piso real de presupuesto: el combo compatible más barato posible
  const { total: presupuestoMinimo } = calcularComboMinimo(dataCompleta, uso)

  if (presupuestoMinimo > limiteMaximo) {
    return {
      exito: false,
      mensajeError: `Presupuesto insuficiente para armar un equipo compatible con este perfil. Se necesitan al menos $${Math.ceil(
        presupuestoMinimo
      ).toLocaleString('es-AR')} ARS. Podés aumentar el presupuesto, permitir un mayor excedente o elegir un perfil menos exigente.`,
    }
  }

  const seleccionarComponente = (lista, presupuestoMaximo, reqCompat = {}) => {
    const cumpleCompatibilidad = (item) => {
      for (const [cat, seleccionado] of Object.entries(reqCompat)) {
        if (evaluarCompatibilidad(item, cat, seleccionado) === 'incompatible') return false
      }
      return true
    }

    // 1. Preferir el mejor (más caro) que entre en el % de presupuesto asignado Y sea compatible
    const dentroDePresupuesto = lista.find((item) => item.precio <= presupuestoMaximo && cumpleCompatibilidad(item))
    if (dentroDePresupuesto) return dentroDePresupuesto

    // 2. Si nada entra en ese % pero SÍ hay opciones compatibles más caras, usar la más barata de esas
    //    (nunca el fallback puede romper compatibilidad, aunque sea más barato)
    const masBaratoCompatible = ordenarAsc(lista).find((item) => cumpleCompatibilidad(item))
    if (masBaratoCompatible) return masBaratoCompatible

    // 3. No hay ninguna opción compatible en todo el catálogo para esta categoría
    return null
  }

  const comboSeleccionado = {}

  await notificar('Buscando procesador...')
  const cpu = seleccionarComponente(cpus, presupuesto * dist.procesador)
  comboSeleccionado.procesador = cpu
  await notificar(cpu ? `Procesador encontrado: ${cpu.nombre} ✅` : 'No se encontró un procesador disponible')

  // En estudio general, no sobregastar en GPU si no aporta beneficios
  const requiereGpuDedicada =
    uso === 'gaming' || dist.placaDeVideo > 0.15 || !extraerEspecificaciones(cpu?.nombre || '').tieneGraficosIntegrados

  let gpu = null
  if (requiereGpuDedicada) {
    await notificar('Buscando placa de video...')
    gpu = seleccionarComponente(gpus, presupuesto * dist.placaDeVideo)
    await notificar(gpu ? `Placa de video encontrada: ${gpu.nombre} ✅` : 'No se encontró una placa de video disponible')
  } else {
    await notificar('Placa de video no necesaria (gráficos integrados) ✅')
  }
  comboSeleccionado.placaDeVideo = gpu

  await notificar('Buscando motherboard compatible...')
  const mb = seleccionarComponente(mbs, presupuesto * dist.motherboard, { motherboard: { procesador: cpu } })
  comboSeleccionado.motherboard = mb
  await notificar(mb ? `Motherboard encontrada: ${mb.nombre} ✅` : 'No se encontró una motherboard compatible')

  await notificar('Buscando memoria RAM compatible...')
  const ram = seleccionarComponente(rams, presupuesto * dist.ram, { ram: { motherboard: mb } })
  comboSeleccionado.ram = ram ? [ram] : []
  await notificar(ram ? `Memoria RAM encontrada: ${ram.nombre} ✅` : 'No se encontró memoria RAM compatible')

  await notificar('Buscando almacenamiento...')
  const alm = seleccionarComponente(alms, presupuesto * dist.almacenamiento)
  comboSeleccionado.almacenamiento = alm ? [alm] : []
  await notificar(alm ? `Almacenamiento encontrado: ${alm.nombre} ✅` : 'No se encontró almacenamiento disponible')

  await notificar('Buscando gabinete compatible...')
  const gab = seleccionarComponente(gabs, presupuesto * dist.gabinete, { gabinete: { motherboard: mb } })
  comboSeleccionado.gabinete = gab
  await notificar(gab ? `Gabinete encontrado: ${gab.nombre} ✅` : 'No se encontró un gabinete compatible')

  await notificar('Buscando fuente de poder adecuada...')
  const ft = seleccionarComponente(fts, presupuesto * dist.fuente, { fuente: { placaDeVideo: gpu } })
  comboSeleccionado.fuente = ft
  await notificar(ft ? `Fuente encontrada: ${ft.nombre} ✅` : 'No se encontró una fuente adecuada')

  await notificar('Verificando compatibilidad y presupuesto final...')

  // Chequeo real del total: los "fallback al más barato" pueden hacer que el combo
  // termine costando más que el presupuesto pedido, incluso cuando cada % individual cerraba.
  let totalFinal = calcularCostoCombo(comboSeleccionado)

  if (totalFinal > limiteMaximo) {
    await notificar('Ajustando componentes para entrar en el presupuesto...')
    totalFinal = ajustarComboAPresupuesto(comboSeleccionado, dataCompleta, dist, limiteMaximo)
  }

  // Red de seguridad final: nunca se entrega una PC con componentes incompatibles entre sí,
  // ni aunque eso implique recalcular el total.
  if (!validarCompatibilidadCombo(comboSeleccionado)) {
    totalFinal = repararCompatibilidad(comboSeleccionado, dataCompleta)
  }

  if (totalFinal > limiteMaximo) {
    const excedente = Math.ceil(totalFinal - Number(presupuesto || 0))
    return {
      exito: false,
      mensajeError: permiteExceder
        ? `No se pudo armar una PC compatible dentro del presupuesto + excedente permitido (se necesitaría exceder por al menos $${excedente.toLocaleString(
            'es-AR'
          )} ARS). Probá aumentar el presupuesto, permitir un excedente mayor o cambiar de perfil.`
        : `El presupuesto ingresado no alcanza para este perfil (faltarían aprox. $${excedente.toLocaleString(
            'es-AR'
          )} ARS). Podés aumentar el presupuesto o habilitar la opción de exceder el límite.`,
    }
  }

  await notificar('¡PC armada con éxito! 🎉')

  return { exito: true, combo: comboSeleccionado, total: totalFinal }
}

### cookies.js

// src/utils/cookies.js
// Utilidades genéricas de cookies, sin dependencias externas.

export function setCookie(nombre, valor, dias = 365) {
  if (typeof document === 'undefined') return
  const fecha = new Date()
  fecha.setTime(fecha.getTime() + dias * 24 * 60 * 60 * 1000)
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; expires=${fecha.toUTCString()}; path=/; SameSite=Lax`
}

export function getCookie(nombre) {
  if (typeof document === 'undefined') return null
  const partes = document.cookie ? document.cookie.split('; ') : []
  for (const parte of partes) {
    const [clave, ...resto] = parte.split('=')
    if (clave === nombre) return decodeURIComponent(resto.join('='))
  }
  return null
}

export function deleteCookie(nombre) {
  if (typeof document === 'undefined') return
  document.cookie = `${nombre}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax`
}

## lib/

### analytics.js

export function trackPageview(path) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('config', 'G-98SSF2ZCC1', {
    page_path: path,
  });
}

### compatibilidad.js

/**
 * Extrae especificaciones clave del nombre del producto mediante expresiones regulares.
 */
export function extraerEspecificaciones(nombre = '') {
  const normalizado = nombre.toUpperCase();

  // Detección de Socket
  let socket = null;
  if (normalizado.includes('AM4') || /RYZEN\s+[3579]\s+([1-5]\d{3})/.test(normalizado)) {
    socket = 'AM4';
  } else if (normalizado.includes('AM5') || /RYZEN\s+[3579]\s+([7-9]\d{3})/.test(normalizado)) {
    socket = 'AM5';
  } else if (
    normalizado.includes('1700') ||
    normalizado.includes('LGA1700') ||
    /I[3579]-1[234]\d{3}/.test(normalizado)
  ) {
    socket = 'LGA1700';
  } else if (normalizado.includes('1200') || /I[3579]-10\d{3}/.test(normalizado)) {
    socket = 'LGA1200';
  }

  // Detección de Tipo de RAM
  let ramType = null;
  if (normalizado.includes('DDR5')) {
    ramType = 'DDR5';
  } else if (normalizado.includes('DDR4')) {
    ramType = 'DDR4';
  }

  return { socket, ramType };
}

/**
 * Evalúa la compatibilidad de un producto candidate respecto a los seleccionados
 * Retorna: 'compatible' | 'incompatible' | 'desconocido'
 */
export function evaluarCompatibilidad(producto, categoria, seleccionados) {
  const specsCand = extraerEspecificaciones(producto.nombre);

  // 1. Validar Motherboard respecto a Procesador seleccionado
  if (categoria === 'motherboard' && seleccionados.procesador) {
    const specsCpu = extraerEspecificaciones(seleccionados.procesador.nombre);
    if (specsCpu.socket && specsCand.socket) {
      if (specsCpu.socket !== specsCand.socket) return 'incompatible';
    } else {
      return 'desconocido';
    }
  }

  // 2. Validar Procesador respecto a Motherboard seleccionada
  if (categoria === 'procesador' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre);
    if (specsMb.socket && specsCand.socket) {
      if (specsMb.socket !== specsCand.socket) return 'incompatible';
    } else {
      return 'desconocido';
    }
  }

  // 3. Validar Memoria RAM respecto a Motherboard seleccionada
  if (categoria === 'ram' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre);
    if (specsMb.ramType && specsCand.ramType) {
      if (specsMb.ramType !== specsCand.ramType) return 'incompatible';
    } else {
      return 'desconocido';
    }
  }

  return 'compatible';
}

## lib/scrapers

### Compragamer.js

// lib/scrapers/Compragamer.js
const CATALOGO_URL = 'https://static.compragamer.com/productos'
export const TIENDA = 'CompraGamer'

const ID_CATEGORIAS_EXCLUIDAS = new Set([3])

const PATRONES_CATEGORIA = {
  procesador: /^(PROCESADOR|CPU)\b|\bRYZEN\s?\d|\bCORE\s?I[3579]\b|\bATHLON\b|\bPENTIUM\b|\bCELERON\b/i,
  motherboard: /^(MOTHERBOARD|MOTHER|PLACA MADRE)\b/i,
  ram: /^(MEMORIA RAM|MEMORIA DDR|RAM)\b|DDR[345]-?\s?\d{3,5}\s?MHZ?\b/i,
  almacenamiento: /^(DISCO (R[IÍ]GIDO|S[OÓ]LIDO)|SSD|HDD|UNIDAD (SSD|SOLIDA))\b|\bNVME\b|\bM.2\b/i,
  placaDeVideo: /^(PLACA DE VIDEO|GPU|TARJETA DE VIDEO)\b|\bRTX\s?\d{3,4}|\bGTX\s?\d{3,4}|\bRX\s?\d{3,4}|\bRADEON\b|\bGEFORCE\b/i,
  gabinete: /^(GABINETE|CASE)\b/i,
  fuente: /^(FUENTE( DE ALIMENTACI[OÓ]N| DE PODER)?|PSU)\b/i,
}

let catalogoCacheado = null
let catalogoCacheadoEn = 0
const TTL_CACHE_MS = 5 * 60 * 1000

export async function obtenerCatalogoCompraGamer({ forzarRefresh = false } = {}) {
  const ahora = Date.now()
  if (!forzarRefresh && catalogoCacheado && ahora - catalogoCacheadoEn < TTL_CACHE_MS) {
    return catalogoCacheado
  }
  const res = await fetch(CATALOGO_URL, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
  })
  if (!res.ok) throw new Error(`CompraGamer: no se pudo obtener el catálogo (status ${res.status})`)
  const data = await res.json()
  catalogoCacheado = Array.isArray(data) ? data : []
  catalogoCacheadoEn = ahora
  return catalogoCacheado
}

function estaDisponible(producto) {
  return producto.vendible === 1 && (producto.stock || 0) > 0 && producto.codigo === 'disponible'
}

// ✅ CORREGIDO: Construcción correcta de la URL de la imagen
function extraerImagenCompraGamer(p) {
  const imagenes = p.imagenes
  if (!Array.isArray(imagenes) || imagenes.length === 0) return null
  
  const ordenadas = [...imagenes].sort((a, b) => (a.orden ?? 99) - (b.orden ?? 99))
  const primera = ordenadas[0]
  if (!primera) return null
  
  let urlImagen = null
  
  if (primera && typeof primera === 'object' && primera.nombre) {
    urlImagen = primera.nombre
  } else if (typeof primera === 'string') {
    urlImagen = primera
  } else if (primera && typeof primera === 'object') {
    urlImagen = primera.url || primera.src || primera.path || primera.imagen || null
  }
  
  if (!urlImagen) return null
  if (urlImagen.startsWith('http')) return urlImagen
  
  // ✅ FORMATO CORRECTO:
  // El JSON trae algo como: "28938_Disco_S__lido_SSD..."
  // La URL real es: "compragamer_Imganen_general_28938_Disco_S__lido_SSD...-grn.jpg"
  return `https://imagenes.compragamer.com/productos/compragamer_Imganen_general_${urlImagen}-grn.jpg`
}

export function parsearProductosCompraGamer(catalogoCompleto, categoriaClave) {
  const patron = PATRONES_CATEGORIA[categoriaClave]
  if (!patron) throw new Error(`Categoría desconocida para CompraGamer: ${categoriaClave}`)

  return catalogoCompleto
    .filter((p) => {
      if (ID_CATEGORIAS_EXCLUIDAS.has(p.id_categoria)) return false
      if (!estaDisponible(p)) return false

      // 🚨 FIX: Evitar que procesadores con gráficos integrados (ej: Athlon 3000G + Radeon Vega)
      // aparezcan en la categoría de Placas de Video solo porque dicen "Radeon".
      if (categoriaClave === 'placaDeVideo') {
        const esCPU = /^(PROCESADOR|CPU|MICRO)\b/i.test(p.nombre)
        const esAPU = /\bATHLON\b|\bRYZEN\s+[3579]\s+\d{3,4}G\b/i.test(p.nombre)
        if (esCPU || esAPU) return false
      }

      return patron.test((p.nombre || '').trim())
    })
    .map((p) => {
      const nombreSlug = (p.nombre || '').trim()
        .replace(/ó/g, '_').replace(/é/g, '_').replace(/í/g, '_').replace(/á/g, '_').replace(/ú/g, '_')
        .replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')
      
      const urlProducto = `https://compragamer.com/producto/${nombreSlug}_${p.id_producto}?criterio=${encodeURIComponent(p.nombre)}`
      
      return {
        id: `cg-${p.id_producto}`,
        nombre: p.nombre,
        precio: p.precioEspecial,
        precioLista: p.precioLista,
        imagen: extraerImagenCompraGamer(p),
        url: urlProducto,
        tienda: 'CompraGamer',
      }
    })
}

export async function scrapearCategoriaCompraGamer(categoriaClave) {
  try {
    const catalogo = await obtenerCatalogoCompraGamer()
    return parsearProductosCompraGamer(catalogo, categoriaClave)
  } catch (err) {
    console.error(`CompraGamer: error scrapeando categoría "${categoriaClave}":`, err)
    return []
  }
}

### Fullh4rd.js

// lib/scrapers/Fullh4rd.js
import puppeteerExtra from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';

puppeteerExtra.use(StealthPlugin());

async function lanzarBrowserFullH4rd() {
  return puppeteerExtra.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
  });
}

const BASE_URL = "https://fullh4rd.com.ar";
const UA_CHROME = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

const CATEGORIAS_FULLH4RD = {
  procesadorAMD4: { id: 192, slug: "amd-am4" },
  procesadorAMD5: { id: 390, slug: "amd-am5" },
  procesadorIntel1700: { id: 384, slug: "intel-1700" },
  motherboardAM4: { id: 198, slug: "mb-amd-am4" },
  motherboardAM5: { id: 389, slug: "mb-amd-am5" },
  memoriasDDR4: { id: 272, slug: "memoria-dim-ddr4-3200-mhz" },
  memoriasDDR5: { id: 386, slug: "memoria-dim-ddr5" },
  discosSSD: { id: 185, slug: "discos-ssd" },
  discosSATA: { id: 19, slug: "discos-sata" },
  placasVideoNvidia: { id: 124, slug: "nvidia" },
  placasVideoRadeon: { id: 115, slug: "radeon" },
  gabinetes: { id: 65, slug: "gabinetes-sin-fuente" },
  fuentes: { id: 211, slug: "fuentes-certificadas" },
};

function parsePrecioARS(texto) {
  if (!texto) return null;
  const match = texto.match(/[\d.,]+/);
  if (!match) return null;
  let limpio = match[0];
  if (limpio.includes(",") && limpio.includes(".")) {
    limpio = limpio.replace(/\./g, "").replace(",", ".");
  } else if (limpio.includes(".")) {
    limpio = limpio.replace(/\./g, "");
  } else if (limpio.includes(",")) {
    limpio = limpio.replace(",", ".");
  }
  const num = parseFloat(limpio);
  return isNaN(num) ? null : num;
}

async function prepararPagina(browser) {
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const type = req.resourceType();
    // 🚀 OPTIMIZACIÓN: Bloquear CSS, imágenes, fuentes y media. Solo dejamos HTML y JS esencial.
    if (['stylesheet', 'image', 'font', 'media'].includes(type)) {
      req.abort();
    } else {
      req.continue();
    }
  });
  return page;
}

// ✅ CORREGIDO: Extrae productos de una página de CATEGORÍA
function extraerDeCategoria() {
  const items = [];
  const idsVistos = new Set();
  document.querySelectorAll('div.item').forEach((el) => {
    const link = el.querySelector('a')?.getAttribute('href');
    const nombre = el.querySelector('h3')?.innerText?.trim();
    const priceEl = el.querySelector('.price');
    const promoEl = priceEl?.querySelector('.price-promo');
    const promoTexto = promoEl?.innerText?.trim() || '';
    let precioActualTexto = priceEl?.innerText?.trim() || '';
    if (promoTexto) precioActualTexto = precioActualTexto.replace(promoTexto, '').trim();
    
    const imgEl = el.querySelector('img');
    const atributos = ['data-src', 'data-lazy-src', 'data-lazy', 'data-original', 'src'];
    let imagen = '';
    
    for (const attr of atributos) {
      const val = imgEl?.getAttribute(attr);
      if (val && !val.startsWith('data:') && val.length > 10) {
        // ✅ CORREGIDO: Ignorar la imagen por defecto de "no hay imagen" de FullH4rd
        if (val.includes('noimage') || val.includes('placeholder') || val.includes('sin-imagen')) {
          continue;
        }
        imagen = val;
        break;
      }
    }
    
    if (imagen && !imagen.startsWith('http')) {
      imagen = imagen.startsWith('/') ? `https://fullh4rd.com.ar${imagen}` : `https://fullh4rd.com.ar/${imagen}`;
    }
    
    if (nombre && precioActualTexto && link) {
      const idMatch = link.match(/\/prod\/(\d+)\//);
      const id = idMatch ? `fullh4rd-${idMatch[1]}` : `fullh4rd-${Math.random().toString(36).substr(2, 9)}`;
      if (idsVistos.has(id)) return;
      idsVistos.add(id);
      items.push({
        tienda: "FullH4rd",
        id,
        nombre,
        imagen: imagen || null, // Si sigue vacío, será null y el frontend mostrará "Sin imagen" correctamente
        precioTexto: precioActualTexto,
        precioListaTexto: promoTexto || null,
        url: link.startsWith('http') ? link : `https://fullh4rd.com.ar${link}`,
      });
    }
  });
  return items;
}

// ✅ CORREGIDO: Extrae productos de una página de BÚSQUEDA
function extraerDeBusqueda() {
  const items = [];
  const idsVistos = new Set();
  document.querySelectorAll('article.results-card').forEach((el) => {
    const linkEl = el.querySelector('.results-card__title-link') || el.querySelector('a[href*="/prod/"]');
    const link = linkEl?.getAttribute('href');
    const nombre = el.querySelector('.results-card__title-link')?.innerText?.trim();
    const precioActualTexto = el.querySelector('.results-card__price-current')?.innerText?.trim() || '';
    const precioListaTexto = el.querySelector('.results-card__price-list')?.innerText?.trim() || '';
    
    // Buscar imagen con múltiples atributos de lazy-load; descartar data-URIs y placeholders
const imgEl = el.querySelector('.results-card__image, img');
const atributos = ['data-src', 'data-lazy-src', 'data-lazy', 'data-original', 'src'];
let imagen = '';

for (const attr of atributos) {
  const val = imgEl?.getAttribute(attr);
  if (!val) continue;
  
  // Descartar data-URIs (base64 placeholders)
  if (val.startsWith('data:')) continue;
  
  // ✅ CORREGIDO: Descartar la imagen por defecto de FullH4rd
  if (val.includes('noimage') || val.includes('placeholder') || val.includes('sin-imagen')) {
    continue;
  }
  
  // Descartar URLs muy cortas (probablemente inválidas)
  if (val.length < 10) continue;
  
  imagen = val;
  break;
}

if (imagen && !imagen.startsWith('http')) {
  imagen = imagen.startsWith('/') ? `https://fullh4rd.com.ar${imagen}` : `https://fullh4rd.com.ar/${imagen}`;
}
    
    if (nombre && precioActualTexto && link) {
      const idMatch = link.match(/\/prod\/(\d+)\//);
      const id = idMatch ? `fullh4rd-${idMatch[1]}` : `fullh4rd-${Math.random().toString(36).substr(2, 9)}`;
      if (idsVistos.has(id)) return;
      idsVistos.add(id);
      items.push({
        tienda: "FullH4rd",
        id,
        nombre,
        imagen: imagen || null,
        precioTexto: precioActualTexto,
        precioListaTexto: precioListaTexto || null,
        url: link.startsWith('http') ? link : `https://fullh4rd.com.ar${link}`,
      });
    }
  });
  return items;
}

async function navegarYExtraer(url, selectorEspera, funcionExtractora, browserExistente = null) {
  let browser = browserExistente;
  let esBrowserPropio = false;
  try {
    if (!browser) {
      browser = await lanzarBrowserFullH4rd();
      esBrowserPropio = true;
    }
    const page = await prepararPagina(browser);
    
    // 🚀 OPTIMIZACIÓN: domcontentloaded es MUCHO más rápido que networkidle2
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 10000 });
    
    // Esperamos solo al contenedor de productos, no a toda la red
    await page.waitForSelector(selectorEspera, { timeout: 4000 }).catch(() => null);
    
    const productos = await page.evaluate(funcionExtractora);
    await page.close();
    
    return productos.map((p) => ({
      ...p,
      precio: parsePrecioARS(p.precioTexto),
      precioLista: parsePrecioARS(p.precioListaTexto),
      moneda: "ARS",
      precioTexto: undefined,
      precioListaTexto: undefined,
    }));
  } catch (error) {
    console.error(`Error en FullH4rd (${url}):`, error.message);
    return [];
  } finally {
    if (esBrowserPropio && browser) await browser.close();
  }
}

async function fetchFullH4rdCategoryPage(categoria, page = 1, browser = null) {
  const url = `${BASE_URL}/cat/${categoria.id}/${categoria.slug}/${page}`;
  const productos = await navegarYExtraer(url, 'div.item', extraerDeCategoria, browser);
  return { productos, totalProductos: null };
}

async function buscarEnFullH4rd(query, browser = null) {
  const url = `${BASE_URL}/buscar?q=${encodeURIComponent(query.trim())}`;
  return navegarYExtraer(url, 'article.results-card', extraerDeBusqueda, browser);
}

export {
  CATEGORIAS_FULLH4RD,
  fetchFullH4rdCategoryPage,
  buscarEnFullH4rd,
  lanzarBrowserFullH4rd,
  parsePrecioARS,
};

### Index.js

// src/utils/scrapers/index.js
// Punto de entrada único para las tiendas nuevas del comparador/armador.
// Mexx quedó afuera: sus productos figuran todos como "no disponible", así
// que no tiene sentido scrapearla por ahora.

import { scrapearCategoriaVenex, CATEGORIAS_VENEX, TIENDA as TIENDA_VENEX } from './Venex.js'
import { scrapearCategoriaCompraGamer, TIENDA as TIENDA_COMPRAGAMER } from './Compragamer.js'

// Categorías que soporta el armador/comparador. CompraGamer no tiene URLs
// por categoría (es un único JSON con todo), así que sus categorías
// "soportadas" son simplemente todas las que puede reconocer por nombre.
const CATEGORIAS_ARMADOR = [
  'procesador',
  'motherboard',
  'ram',
  'almacenamiento',
  'placaDeVideo',
  'gabinete',
  'fuente',
]

export const TIENDAS_NUEVAS = [
  {
    nombre: TIENDA_VENEX,
    scrapear: scrapearCategoriaVenex,
    categoriasSoportadas: Object.keys(CATEGORIAS_VENEX),
  },
  {
    nombre: TIENDA_COMPRAGAMER,
    scrapear: scrapearCategoriaCompraGamer,
    categoriasSoportadas: CATEGORIAS_ARMADOR,
  },
]

// Trae los productos de UNA categoría en TODAS las tiendas nuevas a la vez.
// Usa Promise.allSettled para que si una tienda falla, las demás igual
// devuelvan resultados (no se cae todo por un problema puntual de una).
export async function scrapearCategoriaEnTiendasNuevas(categoriaClave) {
  const tiendasQueSoportan = TIENDAS_NUEVAS.filter((t) => t.categoriasSoportadas.includes(categoriaClave))

  const resultados = await Promise.allSettled(
    tiendasQueSoportan.map((t) => t.scrapear(categoriaClave))
  )

  const productos = []
  resultados.forEach((r, i) => {
    if (r.status === 'fulfilled') {
      productos.push(...r.value)
    } else {
      console.error(`${tiendasQueSoportan[i].nombre}: fallo scrapeando "${categoriaClave}":`, r.reason)
    }
  })

  return productos
}

// Busca por texto libre (para el Comparador de Precios) en TODAS las tiendas
// nuevas. Antes esto traía SIEMPRE las 7 categorías completas sin importar
// qué se buscara (por eso tardaba 8-16s) — ahora primero detectamos a qué
// categoría(s) pertenece el término buscado y solo traemos esas. Si no
// reconoce ninguna pista, cae a buscar en todas (mejor lento que vacío).
const PISTAS_CATEGORIA = {
  procesador: /procesador|ryzen|\bcore i[3579]\b|\bcpu\b|athlon|pentium|celeron/i,
  motherboard: /motherboard|\bmother\b|placa madre|chipset|\bb550\b|\bb650\b|\bx570\b|\bx670\b/i,
  ram: /\bram\b|ddr3|ddr4|ddr5|memoria/i,
  almacenamiento: /\bssd\b|\bhdd\b|nvme|disco|m\.2|almacenamiento|\brigido\b/i,
  placaDeVideo: /placa de video|\bgpu\b|rtx\s?\d{3,4}|gtx\s?\d{3,4}|rx\s?\d{3,4}|radeon|geforce|tarjeta de video/i,
  gabinete: /gabinete/i,
  fuente: /\bfuente\b|\bpsu\b|80 plus|80plus/i,
}

export async function buscarEnTiendasNuevas(termino) {
  const terminoNorm = (termino || '').trim().toLowerCase()
  if (!terminoNorm) return []

  let categoriasCandidatas = CATEGORIAS_ARMADOR.filter((cat) => PISTAS_CATEGORIA[cat]?.test(terminoNorm))
  if (categoriasCandidatas.length === 0) categoriasCandidatas = CATEGORIAS_ARMADOR

  const resultadosPorCategoria = await Promise.allSettled(
    categoriasCandidatas.map((cat) => scrapearCategoriaEnTiendasNuevas(cat))
  )

  const todos = resultadosPorCategoria
    .filter((r) => r.status === 'fulfilled')
    .flatMap((r) => r.value)

  return todos.filter((p) => (p.nombre || '').toLowerCase().includes(terminoNorm))
}

### Maximus.js

// lib/scrapers/Maximus.js
// Scraper para Maximus (maximus.com.ar).
//
// Maximus renderiza con Vue.js del lado del cliente, por lo que necesitamos
// Puppeteer (un browser headless real que ejecute JS) para obtener los
// productos renderizados.
//
// OPTIMIZACIÓN: en vez de lanzar su propio Chrome, acepta un browser
// ya existente como parámetro. buscar.js y opciones.js le pasan el mismo
// browser que ya lanzaron para FullH4rd — así solo hay UN Chrome corriendo
// para los dos scrapers, no dos. Esto ahorra 3-5s de overhead.

import puppeteer from 'puppeteer'

const BASE_URL = 'https://www.maximus.com.ar'
const UA_CHROME =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'

export const CATEGORIAS_MAXIMUS = {
  computadoras: 68,
  notebooks: 56,
  monitores: 59,
  gabinetes: 1,
  placasDeVideo: 48,
  accesorios: 5,
  procesadores: 52,
  motherboards: 47,
  memorias: 50,
  almacenamiento: 53,
  fuentes: 7,
}

async function prepararPaginaMaximus(browser) {
  const page = await browser.newPage()
  await page.setUserAgent(UA_CHROME)
  await page.setRequestInterception(true)

  page.on('request', (req) => {
    const resourceType = req.resourceType()
    // Bloqueamos fuentes y media; para imágenes respondemos vacío para
    // que Vue pueda establecer los atributos sin que el browser descargue.
    if (['font', 'media'].includes(resourceType)) {
      req.abort()
    } else if (resourceType === 'image') {
      req.respond({ status: 200, body: Buffer.alloc(0), contentType: 'image/png' })
    } else {
      req.continue()
    }
  })

  return page
}

async function extraerProductosDeUrl(url, browserExistente = null) {
  let browser = browserExistente
  let esBrowserPropio = false

  try {
    if (!browser) {
      browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
      })
      esBrowserPropio = true
    }

    const page = await prepararPaginaMaximus(browser)
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 })
    await page.waitForSelector('article.mxCardProduct', { timeout: 8000 }).catch(() => null)

    const resultados = await page.evaluate(() => {
      const items = []
      const idsVistos = new Set()
      const cards = document.querySelectorAll('article.mxCardProduct')

      cards.forEach((el) => {
        const nombre = el.querySelector('h3.mxCardProduct__title')?.innerText?.trim()
        const precioTexto = el.querySelector('div.mxCardProduct__price')?.innerText?.trim()
        const link = el.querySelector('a.mxCardProduct__link')?.getAttribute('href')

        // Imagen: probar múltiples atributos de lazy-load; descartar data-URIs
        const imgEl = el.querySelector('img')
        const atributos = ['data-src', 'data-lazy-src', 'data-lazy', 'data-original', 'src']
        let imagen = ''
        for (const attr of atributos) {
          const val = imgEl?.getAttribute(attr)
          if (val && !val.startsWith('data:') && val.length > 10) { imagen = val; break }
        }
        if (imagen && !imagen.startsWith('http')) {
          imagen = imagen.startsWith('/') ? `https://www.maximus.com.ar${imagen}` : `https://www.maximus.com.ar/${imagen}`
        }

        if (nombre && precioTexto) {
          const precioLimpio =
            parseFloat(precioTexto.replace(/\$/g, '').trim().replace(/\./g, '').replace(',', '.')) || 0

          const idMatch = link?.match(/ITEM=(\d+)/)
          const id = idMatch ? `maximus-${idMatch[1]}` : `maximus-${Math.random().toString(36).substr(2, 9)}`

          if (idsVistos.has(id)) return
          idsVistos.add(id)

          items.push({
            tienda: 'Maximus',
            id,
            nombre,
            precio: precioLimpio,
            moneda: 'ARS',
            imagen: imagen || null,
            url: link ? (link.startsWith('http') ? link : `https://www.maximus.com.ar/${link.replace(/^\//, '')}`) : '',
          })
        }
      })
      return items
    })

    await page.close()
    return resultados
  } catch (error) {
    console.error(`Error en Maximus (${url}):`, error.message)
    return []
  } finally {
    if (esBrowserPropio && browser) {
      await browser.close()
    }
  }
}

// Busca por texto libre — el browser puede ser compartido con FullH4rd
async function buscarEnMaximus(query, browser = null) {
  const url = `${BASE_URL}/Productos/maximus.aspx?/CAT=-1/SCAT=-1/M=-1/BUS=${encodeURIComponent(query.trim())}/OR=1/PAGE=1/`
  return extraerProductosDeUrl(url, browser)
}

// Trae productos por categoría (para el armador) — el browser puede ser compartido
async function obtenerCategoriaMaximus(catId, page = 1, browser = null) {
  const url = `${BASE_URL}/Productos/maximus.aspx?/CAT=${catId}/SCAT=-1/M=-1/OR=1/PAGE=${page}/`
  return extraerProductosDeUrl(url, browser)
}

export { buscarEnMaximus, obtenerCategoriaMaximus }

### Venex.js

// lib/scrapers/Venex.js
import * as cheerio from 'cheerio'

const BASE_URL = 'https://www.venex.com.ar'
export const TIENDA = 'Venex'

export const CATEGORIAS_VENEX = {
  procesador: ['componentes-de-pc/microprocesadores'],
  motherboard: ['componentes-de-pc/motherboards'],
  ram: ['componentes-de-pc/memorias-ram'],
  almacenamiento: ['componentes-de-pc/discos-solidos-ssd', 'componentes-de-pc/discos-duros-mecanicos'],
  placaDeVideo: ['componentes-de-pc/placas-de-video'],
  gabinete: ['componentes-de-pc/gabinetes'],
  fuente: ['componentes-de-pc/fuentes'],
}

function parsearPrecio(texto = '') {
  const match = texto.match(/\$\s*([\d.]+)/)
  if (!match) return null
  return parseInt(match[1].replace(/\./g, ''), 10)
}

export function parsearProductosVenex(html, categoriaClave) {
  const $ = cheerio.load(html)
  const productos = []
  const vistos = new Set()

  $('a[href$=".html"]').each((_, el) => {
    const href = $(el).attr('href')
    if (!href || (!href.includes('/componentes-de-pc/') && !href.match(/\.html$/))) return
    
    const url = href.startsWith('http') ? href : `${BASE_URL}${href}`
    if (vistos.has(url)) return

    // ✅ CORREGIDO: Búsqueda robusta del contenedor que tenga la imagen
    let card = $(el).closest('.product-box, .product-item, .item, .col-md-3, .col-sm-4, .col-xs-6, .col-lg-3')
    
    // Si el contenedor por clase no tiene imagen, subimos en el DOM hasta encontrar el primer ancestro que sí la tenga
    if (card.find('img').length === 0) {
      card = $(el).parents().filter((i, parent) => $(parent).find('img').length > 0).first()
    }

    const textoContenedor = card.text()
    const precio = parsearPrecio(textoContenedor)
    if (!precio) return

    let nombre = $(el).text().trim()
    if (!nombre) {
      nombre = card.find('h1, h2, h3, h4, .product-name, .product-title').first().text().trim()
    }
    if (!nombre || nombre.length < 3) return

    // Extraer la imagen del card encontrado
    const imgEl = card.find('img').first()
    const atributosCandidatos = [
      imgEl.attr('data-src'),
      imgEl.attr('data-lazy-src'),
      imgEl.attr('data-lazy'),
      imgEl.attr('data-original'),
      imgEl.attr('data-zoom-image'),
      imgEl.attr('data-original-src'),
      imgEl.attr('data-srcset')?.split(/[,\s]+/)[0],
      imgEl.attr('src'),
    ]

    let imagen = ''
    for (const candidato of atributosCandidatos) {
      if (!candidato) continue
      if (candidato.startsWith('data:')) continue
      if (/(\/|^)(blank|placeholder|loading|lazy|spacer|1x1|pixel|transparent)\.\w{2,4}$/i.test(candidato)) continue
      if (candidato.length < 10) continue
      
      imagen = candidato
      break
    }

    if (imagen && !imagen.startsWith('http')) {
      imagen = imagen.startsWith('/') ? `${BASE_URL}${imagen}` : `${BASE_URL}/${imagen}`
    }

    // Debug temporal (puedes borrar estas 2 líneas cuando funcione)
    if (!imagen && nombre) {
      console.warn(`[Venex] Sin imagen para: ${nombre}`)
    }

    vistos.add(url)
    productos.push({
      id: url.split('/').pop().replace('.html', ''),
      nombre,
      precio,
      imagen: imagen || null,
      url,
      tienda: 'Venex',
    })
  })
  return productos
}

async function scrapearSlugVenex(slug, categoriaClave, { maxPaginas = 15 } = {}) {
  const productos = []
  let pagina = 1
  while (pagina <= maxPaginas) {
    const url = `${BASE_URL}/${slug}?limit=96&page=${pagina}`
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
    })
    if (!res.ok) break
    const html = await res.text()
    const productosPagina = parsearProductosVenex(html, categoriaClave)
    if (productosPagina.length === 0) break
    productos.push(...productosPagina)
    if (productosPagina.length < 96) break
    pagina += 1
  }
  return productos
}

export async function scrapearCategoriaVenex(categoriaClave, opciones = {}) {
  const slugs = CATEGORIAS_VENEX[categoriaClave]
  if (!slugs) {
    console.error(`Venex: categoría desconocida "${categoriaClave}"`)
    return []
  }
  try {
    const resultadosPorSlug = await Promise.all(
      slugs.map((slug) => scrapearSlugVenex(slug, categoriaClave, opciones))
    )
    return resultadosPorSlug.flat()
  } catch (err) {
    console.error(`Venex: error scrapeando categoría "${categoriaClave}":`, err)
    return []
  }
}

## api/

### reservar.js

// api/reservar.js
//
// Función serverless (Vercel). Recibe los datos del formulario de turnos
// desde el frontend, los valida de nuevo del lado del servidor (nunca hay
// que confiar solo en la validación del navegador) y envía el email con
// Resend (https://resend.com), que a diferencia de Web3Forms sí está
// pensado para llamarse desde un servidor — la Access Key/API Key nunca
// viaja al navegador de quien completa el formulario.
//
// La clave se lee de una variable de entorno (RESEND_API_KEY), configurada
// en el panel de Vercel del proyecto, no en el repositorio.

const isValidEmail = (value) =>
  typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

const isValidArgentinePhone = (value) => {
  if (typeof value !== 'string') return false
  const digits = value.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) return false
  if (digits.length > 10 && !digits.startsWith('54')) return false
  return true
}

// Email donde vos recibís los turnos. Mientras el dominio poltech.ar no
// esté verificado en Resend, el remitente de prueba (onboarding@resend.dev)
// solo puede mandar a esta misma casilla (la que usaste para crear tu
// cuenta de Resend) — que es justo el caso de uso que necesitás.
const DESTINATION_EMAIL = 'poltech1412@gmail.com'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, message: 'Método no permitido' })
    return
  }

  const { email, phone, neighborhood, date, time, description } = req.body || {}

  if (!isValidEmail(email)) {
    res.status(400).json({ success: false, message: 'Email inválido' })
    return
  }

  if (!isValidArgentinePhone(phone)) {
    res.status(400).json({ success: false, message: 'Teléfono inválido' })
    return
  }

  if (!neighborhood || !String(neighborhood).trim()) {
    res.status(400).json({ success: false, message: 'Falta el barrio' })
    return
  }

  if (!date || !time || !description || !String(description).trim()) {
    res.status(400).json({ success: false, message: 'Faltan campos obligatorios' })
    return
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    res.status(500).json({
      success: false,
      message: 'Falta configurar RESEND_API_KEY en las variables de entorno del servidor.',
    })
    return
  }

  const html = `
    <h2>Nuevo turno solicitado — PolTech</h2>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Teléfono:</strong> ${phone}</p>
    <p><strong>Barrio:</strong> ${neighborhood}</p>
    <p><strong>Fecha:</strong> ${date}</p>
    <p><strong>Hora:</strong> ${time}</p>
    <p><strong>Descripción del problema:</strong><br>${String(description).replace(/\n/g, '<br>')}</p>
  `

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'PolTech <onboarding@resend.dev>',
        to: [DESTINATION_EMAIL],
        reply_to: email,
        subject: 'Nuevo turno solicitado — PolTech',
        html,
      }),
    })

    const contentType = resendRes.headers.get('content-type') || ''
    if (!contentType.includes('application/json')) {
      const text = await resendRes.text()
      console.error('Respuesta no JSON de Resend:', resendRes.status, text.slice(0, 500))
      res.status(502).json({
        success: false,
        message: `Respuesta inesperada de Resend (status ${resendRes.status})`,
      })
      return
    }

    const data = await resendRes.json()

    if (!resendRes.ok) {
      console.error('Error de Resend:', data)
      res.status(502).json({ success: false, message: data.message || 'Resend rechazó el envío.' })
      return
    }

    res.status(200).json({ success: true })
  } catch (err) {
    console.error('Error al contactar Resend:', err)
    res.status(500).json({ success: false, message: `Error al contactar Resend: ${err.message}` })
  }
}

## api/armado

### opciones.js

// OPTIMIZACIÓN: Maximus y FullH4rd ahora comparten un solo browser stealth.
// Antes se lanzaban dos Chrome en paralelo (uno normal para Maximus, uno con
// stealth para FullH4rd) — ahora es uno solo, ahorrando 3-5s de overhead.
// Se corrigen las rutas relativas a dos niveles (../../) y se unifican minúsculas
import { kv } from '@vercel/kv';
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
  if (!fuentes) return res.status(400).json({ error: `Categoría desconocida: ${categoria}` });

  const cacheKey = `armado:${categoria}:${order}`;
  
  // 🚀 Caché de 2 horas para las opciones del armador
  const cached = await kv.get(cacheKey);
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
        return scrapearCategoriaCompraGamer(categoria).catch(() => []);
      }
      return Promise.resolve([]);
    });

    const resultadosPorFuente = await Promise.all(promesas);
    let opciones = resultadosPorFuente.flat().filter((p) => typeof p.precio === "number");
    opciones.sort((a, b) => (order === "desc" ? b.precio - a.precio : a.precio - b.precio));

    // 🚀 Guardar en caché por 2 horas (7200 segundos)
    await kv.set(cacheKey, opciones, { ex: 7200 });

    return res.status(200).json({ opciones, _cached: false });
  } catch (err) {
    console.error("Error en /api/armado/opciones:", err);
    return res.status(500).json({ error: "No pudimos cargar las opciones." });
  } finally {
    if (browser) await browser.close();
  }
}

## api/comparador

### buscar.js

import { kv } from '@vercel/kv';
import { buscarEnFullH4rd, lanzarBrowserFullH4rd } from "../../lib/scrapers/Fullh4rd.js";
import { buscarEnMaximus } from "../../lib/scrapers/Maximus.js";
import { buscarEnTiendasNuevas } from "../../lib/scrapers/Index.js";

const RESULTADOS_POR_PAGINA = 12;
const TIMEOUT_SCRAPER_MS = 6000; // Reducido a 6s

function conTimeout(promesa, ms, valorPorDefecto, label) {
  let timer;
  const timeoutPromesa = new Promise((resolve) => {
    timer = setTimeout(() => {
      console.warn(`[buscar] Timeout (${ms}ms) para: ${label}`);
      resolve(valorPorDefecto);
    }, ms);
  });
  return Promise.race([promesa, timeoutPromesa]).finally(() => clearTimeout(timer));
}

function esResultadoRelevante(nombreProducto, query) {
  const queryLower = query.toLowerCase();
  const nombreLower = nombreProducto.toLowerCase();
  const buscaEquipoCompleto = /\b(pc|gamer|armada|equipo|notebook|laptop|combo)\b/i.test(queryLower);
  if (!buscaEquipoCompleto) {
    const esEquipoCompleto = /\b(pc gamer|pc armada|equipo|combo|notebook)\b/i.test(nombreLower);
    if (esEquipoCompleto) return false;
  }
  return true;
}

export default async function handler(req, res) {
  const { q, page = "1", order = "asc" } = req.query;
  if (!q || !q.trim()) return res.status(400).json({ error: "Falta el parámetro de búsqueda (q)" });

  const queryLimpia = q.trim().toLowerCase();
  const paginaActual = Math.max(1, parseInt(page, 10) || 1);
  const cacheKey = `search:${queryLimpia}:${order}`;

  // 🚀 OPTIMIZACIÓN 1: Caché persistente en Vercel KV (1 hora)
  const cached = await kv.get(cacheKey);
  if (cached) {
    return res.status(200).json({ ...cached, _cached: true });
  }

  let browser;
  try {
    browser = await lanzarBrowserFullH4rd();
    
    const [fullh4rd, maximus, tiendasNuevas] = await Promise.all([
      conTimeout(buscarEnFullH4rd(queryLimpia, browser).catch(() => []), TIMEOUT_SCRAPER_MS, [], 'FullH4rd'),
      conTimeout(buscarEnMaximus(queryLimpia, browser).catch(() => []), TIMEOUT_SCRAPER_MS, [], 'Maximus'),
      conTimeout(buscarEnTiendasNuevas(queryLimpia).catch(() => []), TIMEOUT_SCRAPER_MS, [], 'Venex/CompraGamer'),
    ]);

    let resultadosBase = [...fullh4rd, ...maximus, ...tiendasNuevas].filter(
      (r) => typeof r.precio === "number" && !isNaN(r.precio)
    );

    const resultadosFiltrados = resultadosBase.filter((prod) => esResultadoRelevante(prod.nombre, queryLimpia));
    resultadosFiltrados.sort((a, b) => order === "desc" ? b.precio - a.precio : a.precio - b.precio);

    const total = resultadosFiltrados.length;
    const totalPaginas = Math.max(1, Math.ceil(total / RESULTADOS_POR_PAGINA));
    const inicio = (paginaActual - 1) * RESULTADOS_POR_PAGINA;
    const pagina = resultadosFiltrados.slice(inicio, inicio + RESULTADOS_POR_PAGINA);

    const responseData = {
      resultados: pagina,
      total,
      totalPaginas,
      page: paginaActual,
      order,
      _cached: false,
    };

    // 🚀 Guardar en caché por 1 hora (3600 segundos)
    await kv.set(cacheKey, responseData, { ex: 3600 });

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json(responseData);

  } catch (err) {
    console.error("Error general en buscar:", err);
    return res.status(500).json({ error: "Error interno al buscar precios" });
  } finally {
    if (browser) await browser.close();
  }
}

## api/cron

### actualizar-precios.js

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

## api/personal

### login.js

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });

  const { password } = req.body;

  // Verificación segura en el backend
  if (password === process.env.PERSONAL_PASSWORD) {
    // 🚀 Cookie HttpOnly: El frontend NO puede leerla ni modificarla.
    // Secure: Solo se envía por HTTPS. SameSite=Strict: Previene ataques CSRF.
    res.setHeader(
      'Set-Cookie',
      `poltech_session=${process.env.PERSONAL_SECRET_KEY}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=86400`
    );
    return res.status(200).json({ success: true });
  }

  return res.status(401).json({ error: 'Contraseña incorrecta' });
}

### verify.js

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });

  const { password } = req.body;

  // Verificación segura en el backend
  if (password === process.env.PERSONAL_PASSWORD) {
    // 🚀 Cookie HttpOnly: El frontend NO puede leerla ni modificarla.
    // Secure: Solo se envía por HTTPS. SameSite=Strict: Previene ataques CSRF.
    res.setHeader(
      'Set-Cookie',
      `poltech_session=${process.env.PERSONAL_SECRET_KEY}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=86400`
    );
    return res.status(200).json({ success: true });
  }

  return res.status(401).json({ error: 'Contraseña incorrecta' });
}

## api/prospectos

### index.js

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método no permitido' })
  }

  // 🔍 DEBUG: Ver qué está leyendo el servidor
  console.log("=== DEBUG VARIABLES DE ENTORNO ===")
  console.log("KV_REST_API_URL existe:", !!process.env.KV_REST_API_URL)
  console.log("KV_REST_API_TOKEN existe:", !!process.env.KV_REST_API_TOKEN)
  console.log("==================================")

  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    return res.status(500).json({ 
      error: 'Faltan las variables KV. Revisá que en tu .env NO tengan el prefijo VITE_ y que estés corriendo "vercel dev".' 
    })
  }

  try {
    const { kv } = await import('@vercel/kv')
    const prospectos = await kv.get('prospectos') || []
    res.status(200).json(prospectos)
  } catch (error) {
    console.error('Error al cargar prospectos:', error)
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}

### limpiar.js

import { kv } from '@vercel/kv'

export default async function handler(req, res) {
  // ⚠️ PROTECCIÓN: Solo permite borrar si enviás una clave secreta en el body
  // Cambiá 'TU_CLAVE_SECRETA' por algo que solo vos sepas
  const { clave } = req.body
  
  if (clave !== 'TU_CLAVE_SECRETA') {
    return res.status(403).json({ error: 'No autorizado' })
  }

  try {
    await kv.set('prospectos', [])
    return res.status(200).json({ success: true, mensaje: 'Base de datos de prospectos limpiada correctamente.' })
  } catch (error) {
    return res.status(500).json({ error: 'Error al limpiar', detalle: error.message })
  }
}

### toggle-contactado.js

import { kv } from '@vercel/kv'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' })
  }

  try {
    const { id } = req.body

    if (!id) {
      return res.status(400).json({ error: 'ID es requerido' })
    }

    const prospectos = await kv.get('prospectos') || []
    const prospecto = prospectos.find(p => p.id === id)

    if (!prospecto) {
      return res.status(404).json({ error: 'Prospecto no encontrado' })
    }

    // Toggle del estado contactado
    prospecto.contactado = !prospecto.contactado
    prospecto.fechaContactado = prospecto.contactado ? new Date().toISOString() : null

    await kv.set('prospectos', prospectos)

    return res.status(200).json({ 
      success: true, 
      contactado: prospecto.contactado 
    })

  } catch (error) {
    console.error('Error al toggle contactado:', error)
    return res.status(500).json({ error: 'Error interno del servidor' })
  }
}

### upload.js

import { kv } from '@vercel/kv'
import XLSX from 'xlsx'

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '2mb',
    },
  },
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' })
  }

  try {
    const { base64File } = req.body
    if (!base64File) return res.status(400).json({ error: 'No se recibió el archivo' })

    const buffer = Buffer.from(base64File.split(',')[1], 'base64')
    const workbook = XLSX.read(buffer, { type: 'buffer' })
    const worksheet = workbook.Sheets[workbook.SheetNames[0]]
    const datos = XLSX.utils.sheet_to_json(worksheet, { header: 1 })

    if (datos.length < 2) {
      return res.status(400).json({ error: 'El archivo está vacío o no tiene datos válidos' })
    }

    const headers = datos[0].map(h => String(h).trim().toLowerCase())
    
    const colIndex = {
      id: headers.findIndex(h => h.includes('#') || h.includes('id')),
      nombre: headers.findIndex(h => h.includes('nombre') && h.includes('negocio')),
      rubro: headers.findIndex(h => h.includes('rubro')),
      localidad: headers.findIndex(h => h.includes('localidad')),
      zona: headers.findIndex(h => h.includes('zona')),
      direccion: headers.findIndex(h => h.includes('dirección') || h.includes('direccion')),
      contacto: headers.findIndex(h => h.includes('link') || h.includes('contacto') || h.includes('maps') || h.includes('whatsapp') || h.includes('teléfono')),
      potencialWeb: headers.findIndex(h => h.includes('potencial web') || h.includes('potencialweb')),
    }

    const prospectosExistentes = await kv.get('prospectos') || []
    const prospectosNuevos = []
    let procesados = 0
    let duplicados = 0
    let errores = 0

    for (let i = 1; i < datos.length; i++) {
      const fila = datos[i]
      if (!fila || fila.length === 0) continue

      try {
        const prospecto = {
  id: colIndex.id >= 0 ? String(fila[colIndex.id] || '').trim() : String(i),
  nombre: colIndex.nombre >= 0 ? String(fila[colIndex.nombre] || '').trim() : '',
  rubro: colIndex.rubro >= 0 ? String(fila[colIndex.rubro] || '').trim() : '',
  localidad: colIndex.localidad >= 0 ? String(fila[colIndex.localidad] || '').trim() : '',
  zona: colIndex.zona >= 0 ? String(fila[colIndex.zona] || '').trim() : '',
  direccion: colIndex.direccion >= 0 ? String(fila[colIndex.direccion] || '').trim() : '',
  contacto: colIndex.contacto >= 0 ? String(fila[colIndex.contacto] || '').trim() : '',
  potencialWeb: colIndex.potencialWeb >= 0 ? String(fila[colIndex.potencialWeb] || 'Tal vez necesite una').trim() : 'Tal vez necesite una',
  contactado: false, // ✅ NUEVO
  fechaContactado: null, // ✅ NUEVO
  fechaAgregado: new Date().toISOString()
}

        if (!prospecto.nombre || !prospecto.rubro) {
          errores++
          continue
        }

        // 🔍 DETECCIÓN INTELIGENTE DE DUPLICADOS:
        // Busca si ya existe por ID, o si no hay ID, busca por Nombre + Rubro (en minúsculas)
        const nombreNorm = prospecto.nombre.toLowerCase().trim()
        const rubroNorm = prospecto.rubro.toLowerCase().trim()
        
        const yaExiste = prospectosExistentes.find(p => 
          (prospecto.id && p.id === prospecto.id) || 
          (p.nombre.toLowerCase().trim() === nombreNorm && p.rubro.toLowerCase().trim() === rubroNorm)
        )

        if (yaExiste) {
          duplicados++
        } else {
          prospectosNuevos.push(prospecto)
          procesados++
        }
      } catch (err) {
        errores++
      }
    }

    if (prospectosNuevos.length === 0) {
      return res.status(400).json({ error: 'No se encontraron prospectos válidos nuevos.' })
    }

    // Guardar: existentes + los nuevos que no estaban
    await kv.set('prospectos', [...prospectosExistentes, ...prospectosNuevos])

    return res.status(200).json({
      success: true,
      mensaje: `Se cargaron ${prospectosNuevos.length} prospectos nuevos`,
      detalles: {
        totalFilas: datos.length - 1,
        procesados: procesados,
        nuevos: prospectosNuevos.length,
        duplicados: duplicados,
        errores: errores
      }
    })

  } catch (error) {
    console.error('Error al procesar Excel:', error)
    return res.status(500).json({ error: 'Error al procesar el archivo', detalle: error.message })
  }
}

## api/prospectos/agregar

### index.js

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' })
  }

  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    return res.status(500).json({ error: 'Faltan las variables de entorno de Vercel KV.' })
  }

  try {
    const { kv } = await import('@vercel/kv')
    const { nombre, rubro, zona, localidad, direccion, googleMaps, potencialWeb } = req.body

    if (!nombre || !rubro) {
      return res.status(400).json({ error: 'Nombre y rubro son obligatorios' })
    }

    const prospectos = await kv.get('prospectos') || []
    const maxId = prospectos.reduce((max, p) => Math.max(max, parseInt(p.id) || 0), 0)
    
    const nuevoProspecto = {
  id: nuevoId.toString(),
  nombre,
  rubro,
  zona: zona || '',
  localidad: localidad || '',
  direccion: direccion || '',
  contacto: contacto || '',
  potencialWeb: potencialWeb || 'Tal vez necesite una',
  contactado: false, // ✅ NUEVO
  fechaContactado: null, // ✅ NUEVO
  fechaAgregado: new Date().toISOString()
}

    prospectos.push(nuevoProspecto)
    await kv.set('prospectos', prospectos)

    res.status(201).json(nuevoProspecto)
  } catch (error) {
    console.error('Error al agregar prospecto:', error)
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}

## api/prospectos/eliminar

### index.js

export default async function handler(req, res) {
  if (req.method !== 'DELETE') {
    return res.status(405).json({ error: 'Método no permitido' })
  }

  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    return res.status(500).json({ error: 'Faltan las variables de entorno de Vercel KV.' })
  }

  try {
    const { kv } = await import('@vercel/kv')
    const { id } = req.body

    if (!id) {
      return res.status(400).json({ error: 'ID es requerido' })
    }

    const prospectos = await kv.get('prospectos') || []
    const prospectosFiltrados = prospectos.filter(p => p.id !== id)

    await kv.set('prospectos', prospectosFiltrados)
    res.status(200).json({ success: true, message: 'Prospecto eliminado' })
  } catch (error) {
    console.error('Error al eliminar prospecto:', error)
    res.status(500).json({ error: 'Error interno del servidor' })
  }
}