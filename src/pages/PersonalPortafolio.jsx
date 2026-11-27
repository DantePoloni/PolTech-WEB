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