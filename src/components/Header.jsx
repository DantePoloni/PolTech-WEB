import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import poltechMark from '../assets/poltech-mark.svg'

const showArmado = import.meta.env.VITE_ENABLE_ARMADO === 'true'
const showComparador = import.meta.env.VITE_ENABLE_COMPARADOR === 'true'

const pageLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/portafolio', label: 'Desarrollo Web / Portafolio' },
  { to: '/reservar', label: 'Reservar turno' },
]

const toolLinks = [
  ...(showArmado
    ? [
        { to: '/armado-pc', label: 'Armado de PC' },
        { to: '/mis-armados', label: 'Mis armados' },
      ]
    : []),
  ...(showComparador
    ? [{ to: '/comparador-precios', label: 'Comparador de Precios' }]
    : []),
]

export default function Header() {
  const location = useLocation()
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [isDark, setIsDark] = useState(false)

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

  useEffect(() => {
    let rafId = null

    const checkTheme = () => {
      rafId = null
      const probeY = 48
      const darkSections = document.querySelectorAll('[data-header-theme="dark"]')
      let overDark = false

      for (const section of darkSections) {
        const rect = section.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom > probeY) {
          overDark = true
          break
        }
      }

      setIsDark(overDark)
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(checkTheme)
      }
    }

    checkTheme()
    const timer = setTimeout(checkTheme, 80)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      clearTimeout(timer)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [location.pathname])

  const useDarkButton = isDark && !menuAbierto

  const isRouteActive = (to) => {
    if (to === '/portafolio') {
      return location.pathname === '/portafolio' || location.pathname === '/desarrollo-web'
    }
    return location.pathname === to
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${
          isDark
            ? 'bg-navy/95 border-white/10'
            : 'bg-white/95 border-hairline'
        }`}
      >
        <div className="max-w-[1140px] mx-auto px-6 h-[72px] flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 no-underline shrink-0">
            <img
              src={poltechMark}
              alt="PolTech - reparación y mantenimiento de PCs"
              className={`w-9 h-9 rounded-xl block transition-all duration-300 ${
                isDark ? 'ring-1 ring-white/15' : ''
              }`}
            />
            <span
              className={`font-display font-bold text-[17px] tracking-tight transition-colors duration-300 ${
                isDark ? 'text-white' : 'text-inkdark'
              }`}
            >
              PolTech
            </span>
          </Link>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/reservar"
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[13.5px] font-semibold transition-colors duration-300 whitespace-nowrap no-underline ${
                isDark
                  ? 'bg-cyanbrand text-navy hover:bg-cyanglow'
                  : 'bg-navy text-white hover:bg-[#0B172A]'
              }`}
            >
              Consultar ↗
            </Link>

            <button
              type="button"
              onClick={() => setMenuAbierto((v) => !v)}
              aria-expanded={menuAbierto}
              aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
              className={`inline-flex items-center gap-2.5 h-10 px-3.5 rounded-lg border text-[13.5px] font-semibold transition-colors duration-300 relative z-50 ${
                useDarkButton
                  ? 'border-white/20 bg-white/10 hover:bg-white/15 text-white'
                  : 'border-hairline bg-white hover:bg-ice text-inkdark'
              }`}
            >
              <span className="hidden sm:inline">Menú</span>
              <span className="flex flex-col justify-center items-center gap-[4.5px] w-4 h-4">
                <span
                  className={`h-[1.5px] w-4 transition-all duration-300 ease-out origin-center ${
                    useDarkButton ? 'bg-white' : 'bg-inkdark'
                  } ${menuAbierto ? 'rotate-45 translate-y-[6px]' : ''}`}
                />
                <span
                  className={`h-[1.5px] w-4 transition-all duration-200 ease-out ${
                    useDarkButton ? 'bg-white' : 'bg-inkdark'
                  } ${menuAbierto ? 'opacity-0' : 'opacity-100'}`}
                />
                <span
                  className={`h-[1.5px] w-4 transition-all duration-300 ease-out origin-center ${
                    useDarkButton ? 'bg-white' : 'bg-inkdark'
                  } ${menuAbierto ? '-rotate-45 -translate-y-[6px]' : ''}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fondo oscuro traslúcido */}
      <div
        onClick={() => setMenuAbierto(false)}
        className={`fixed inset-0 bg-navy/40 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          menuAbierto ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Menú Lateral (Drawer) */}
      <aside
        aria-label="Menú principal"
        aria-hidden={!menuAbierto}
        data-lenis-prevent
        className={`fixed top-0 right-0 h-full w-[290px] sm:w-[340px] bg-white border-l border-hairline shadow-2xl z-50 px-6 pb-6 flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-in-out transform ${
          menuAbierto ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
      >
        <div>
          <div className="h-[72px] flex items-center justify-between border-b border-hairline mb-6">
            <span className="font-display font-bold text-[15px] text-inkdark tracking-tight">
              Menú
            </span>
            <button
              type="button"
              onClick={() => setMenuAbierto(false)}
              aria-label="Cerrar menú"
              className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border border-hairline bg-white hover:bg-ice text-inkdark text-[13.5px] font-semibold transition-colors"
            >
              <span>Cerrar</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <span className="font-mono text-[10.5px] text-slateink uppercase tracking-wider block mb-2 border-b border-hairline pb-2">
                Páginas
              </span>
              <nav className="flex flex-col">
                {pageLinks.map((item) => {
                  const isActive = isRouteActive(item.to)
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMenuAbierto(false)}
                      className={`flex items-center justify-between py-2.5 text-[15px] font-medium border-b border-hairline/60 no-underline transition-colors ${
                        isActive ? 'text-navy font-semibold' : 'text-slateink hover:text-inkdark'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className={`text-xs font-mono ${isActive ? 'text-cyanbrand' : 'text-slateink/70'}`}>
                        →
                      </span>
                    </Link>
                  )
                })}
              </nav>
            </div>

            {toolLinks.length > 0 && (
              <div>
                <span className="font-mono text-[10.5px] text-[#0284C7] uppercase tracking-wider block mb-2 border-b border-hairline pb-2 font-semibold">
                  Herramientas PC
                </span>
                <nav className="flex flex-col">
                  {toolLinks.map((item) => {
                    const isActive = isRouteActive(item.to)
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMenuAbierto(false)}
                        className={`flex items-center justify-between py-2.5 text-[15px] font-medium border-b border-hairline/60 no-underline transition-colors ${
                          isActive ? 'text-navy font-semibold' : 'text-slateink hover:text-inkdark'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className={`text-xs font-mono ${isActive ? 'text-cyanbrand' : 'text-slateink/70'}`}>
                          →
                        </span>
                      </Link>
                    )
                  })}
                </nav>
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-hairline mt-6">
          <Link
            to="/reservar"
            onClick={() => setMenuAbierto(false)}
            className="block w-full text-center bg-navy text-white font-semibold text-sm px-4 py-3 rounded-lg hover:bg-[#0B172A] transition-colors no-underline"
          >
            Consultar ↗
          </Link>
        </div>
      </aside>
    </>
  )
}
