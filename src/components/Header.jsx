import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoIcon from '../assets/logo-icon.svg'

const navLinks = [
  { type: 'anchor', href: '#servicios', label: 'Servicios' },
  { type: 'anchor', href: '#promos', label: 'Promos' },
  { type: 'anchor', href: '#zonas', label: 'Zonas' },
  { type: 'anchor', href: '#proceso', label: 'Cómo funciona' },
  { type: 'route', href: '/comparador-precios', label: 'Comparador de Precios' },
  { type: 'route', href: '/armado-pc', label: 'Armado de PC' },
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
    <header className="sticky top-0 z-50 bg-bg border-b border-line">
      <div className="max-w-[1120px] mx-auto flex items-center justify-between px-7 py-4">
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <img src={logoIcon} alt="PolTech - reparación y mantenimiento de PCs" className="w-9 h-auto block" />
          <span className="font-display font-bold text-[16px]">
            Pol<em className="not-italic font-normal text-muted">Tech</em>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            to="/reservar"
            className="hidden sm:block border border-blue text-blue font-mono text-[12.5px] tracking-wide px-4 py-2 rounded-md no-underline hover:bg-blue hover:text-[#081026] transition-colors"
          >
            Pedir turno
          </Link>

          <button
            onClick={() => setMenuAbierto((v) => !v)}
            aria-expanded={menuAbierto}
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            className="flex flex-col justify-center gap-[5px] w-9 h-9 shrink-0"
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

      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out border-line ${
          menuAbierto ? 'max-h-[420px] opacity-100 border-t' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="max-w-[1120px] mx-auto px-7 py-2 flex flex-col">
          {navLinks.map((link, i) => {
            const contenido = (
              <span
                className="block py-3 text-[15px] text-muted hover:text-ink transition-all duration-300"
                style={{
                  transitionDelay: menuAbierto ? `${i * 40}ms` : '0ms',
                  opacity: menuAbierto ? 1 : 0,
                  transform: menuAbierto ? 'translateY(0)' : 'translateY(-4px)',
                }}
              >
                {link.label}
              </span>
            )

            if (link.type === 'route') {
              return (
                <Link key={link.href} to={link.href} className="border-b border-line last:border-b-0">
                  {contenido}
                </Link>
              )
            }

            return onHome ? (
              <a key={link.href} href={link.href} className="border-b border-line last:border-b-0">
                {contenido}
              </a>
            ) : (
              <Link key={link.href} to={`/${link.href}`} className="border-b border-line last:border-b-0">
                {contenido}
              </Link>
            )
          })}

          <Link
            to="/reservar"
            className="sm:hidden mt-3 mb-3 text-center border border-blue text-blue font-mono text-[12.5px] tracking-wide px-4 py-2.5 rounded-md no-underline hover:bg-blue hover:text-[#081026] transition-colors"
          >
            Pedir turno
          </Link>
        </nav>
      </div>
    </header>
  )
}