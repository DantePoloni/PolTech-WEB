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