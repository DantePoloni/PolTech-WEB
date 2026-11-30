import { Link } from 'react-router-dom'

const services = [
  {
    title: 'Reparación y diagnóstico',
    desc: 'Si no enciende, se reinicia o muestra errores, revisamos hardware y software para encontrar la causa. También instalamos y configuramos sistemas operativos.',
  },
  {
    title: 'Mantenimiento',
    desc: 'Limpieza interna, cambio de pasta térmica y revisión de la refrigeración para cuidar los componentes y su funcionamiento.',
  },
  {
    title: 'Armado y mejoras',
    desc: 'Armamos tu PC, evaluamos actualizaciones y optimizamos su rendimiento según lo que necesitás hacer con ella.',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="bg-ice py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-6 items-end mb-12">
          <h2 className="section-title text-inkdark">
            ¿Qué necesita tu PC?
          </h2>
          <p className="text-slateink text-[15.5px] leading-relaxed md:text-right max-w-[380px] md:ml-auto">
            Desde una falla que no te deja trabajar hasta una mejora para seguir usando tu equipo.
          </p>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline">
          {services.map((s) => (
            <div
              key={s.title}
              className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-3 md:gap-8 items-center py-8"
            >
              <h3 className="font-display font-bold text-[19px] text-inkdark">
                {s.title}
              </h3>
              <p className="text-slateink text-[15px] leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            to="/servicios"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-[#0284C7] transition-colors no-underline"
          >
            Ver detalle de servicios ↗
          </Link>
        </div>
      </div>
    </section>
  )
}
