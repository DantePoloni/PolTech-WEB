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
