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