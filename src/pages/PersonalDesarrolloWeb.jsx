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