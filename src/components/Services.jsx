import { Link } from 'react-router-dom'

const services = [
  {
    numero: '01',
    categoria: 'Diagnóstico y Sistema',
    title: 'Reparación y diagnóstico',
    desc: 'Si no enciende, se reinicia o muestra errores, revisamos hardware y software para encontrar la causa. También instalamos sistemas operativos.',
    accent: 'bg-amber-500',
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    tags: ['Fallas de arranque', 'Windows y drivers'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    numero: '02',
    categoria: 'Cuidado Térmico',
    title: 'Mantenimiento',
    desc: 'Limpieza interna, cambio de pasta térmica y revisión de la refrigeración para cuidar los componentes y bajar temperaturas.',
    accent: 'bg-cyanbrand',
    badge: 'bg-sky-50 text-[#0284C7] border-sky-200',
    tags: ['Limpieza profunda', 'Pasta térmica'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    numero: '03',
    categoria: 'Hardware a Medida',
    title: 'Armado y mejoras',
    desc: 'Armamos tu PC desde cero, evaluamos actualizaciones y optimizamos su rendimiento según lo que necesitás hacer con ella.',
    accent: 'bg-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    tags: ['Armado de cero', 'Upgrades SSD / RAM / GPU'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" strokeLinecap="round" />
      </svg>
    ),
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s) => (
            <article
              key={s.title}
              className="relative overflow-hidden bg-white border border-hairline rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-slateink/30 transition-all duration-200"
            >
              <div aria-hidden="true" className={`absolute top-0 inset-x-0 h-1 ${s.accent}`} />

              <div>
                <div className="flex items-center justify-between gap-2 mb-5 pt-1">
                  <span className={`w-10 h-10 rounded-xl border flex items-center justify-center ${s.badge}`}>
                    {s.icon}
                  </span>
                  <span className="font-mono text-xs text-slateink/70 font-semibold">
                    {s.numero}
                  </span>
                </div>

                <h3 className="font-display font-bold text-[20px] text-inkdark mb-2.5">
                  {s.title}
                </h3>
                <p className="text-slateink text-[14.5px] leading-relaxed">
                  {s.desc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-hairline flex flex-wrap gap-1.5">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10.5px] bg-ice border border-hairline text-slateink px-2.5 py-1 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            to="/servicios"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-[#0284C7] transition-colors no-underline"
          >
            Ver todos los servicios ↗
          </Link>
        </div>
      </div>
    </section>
  )
}
