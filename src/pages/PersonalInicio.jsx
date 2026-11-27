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