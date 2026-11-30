import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function TrabajosPC() {
  const [vista, setVista] = useState('despues')

  return (
    <section id="trabajos-pc" className="bg-white py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="section-title text-inkdark">
              Antes y después en el taller
            </h2>
            <p className="text-slateink mt-3 text-[15.5px] leading-relaxed max-w-[560px]">
              Así cambia un equipo después de una limpieza interna profunda, cambio de pasta térmica y orden de cables.
            </p>
          </div>

          <div className="inline-flex bg-ice border border-hairline rounded-xl p-1 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setVista('antes')}
              className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors ${
                vista === 'antes'
                  ? 'bg-navy text-white'
                  : 'text-slateink hover:text-inkdark'
              }`}
            >
              Antes (con polvo)
            </button>
            <button
              type="button"
              onClick={() => setVista('despues')}
              className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors ${
                vista === 'despues'
                  ? 'bg-navy text-white'
                  : 'text-slateink hover:text-inkdark'
              }`}
            >
              Después (mantenimiento)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-ice border border-hairline rounded-2xl overflow-hidden flex flex-col">
            <div className="relative aspect-[4/3] bg-navy overflow-hidden">
              <img
                src={vista === 'antes' ? '/pc-antes.jpg' : '/pc-despues.jpg'}
                alt={
                  vista === 'antes'
                    ? 'Interior de PC con polvo acumulado antes de realizar el mantenimiento'
                    : 'Interior de PC limpio y ordenado después del mantenimiento técnico en PolTech'
                }
                loading="lazy"
                className="w-full h-full object-cover block"
              />
              <span className="absolute top-4 left-4 bg-navy/85 backdrop-blur-sm text-white text-[12px] font-mono px-3 py-1.5 rounded-full">
                {vista === 'antes' ? 'Estado inicial' : 'Listo para entregar'}
              </span>
            </div>
            <div className="p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-lg text-inkdark">
                  {vista === 'antes'
                    ? 'Acumulación de polvo y pasta térmica seca'
                    : 'Limpieza completa, pasta nueva y cables ordenados'}
                </h3>
                <p className="text-slateink text-[14px] mt-1">
                  {vista === 'antes'
                    ? 'Disipadores tapados que suben la temperatura y hacen girar los ventiladores al máximo.'
                    : 'Mejor flujo de aire, temperaturas más bajas y funcionamiento silencioso.'}
                </p>
              </div>
              <Link to="/reservar" className="btn-primary no-underline shrink-0">
                Pedir mantenimiento ↗
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            <div className="bg-ice border border-hairline rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyanbrand">
                  Qué incluye el mantenimiento
                </span>
                <h3 className="font-display font-bold text-xl text-inkdark mt-2">
                  No es solo pasar aire comprimido
                </h3>
                <ul className="mt-4 space-y-2.5 text-[14px] text-slateink">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyanbrand mt-2 shrink-0" />
                    <span>Desarmado y limpieza de disipadores, ventiladores y filtros.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyanbrand mt-2 shrink-0" />
                    <span>Renovación de pasta térmica en procesador (y GPU si corresponde).</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyanbrand mt-2 shrink-0" />
                    <span>Orden básico de cables y control de temperaturas bajo carga.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-ice border border-hairline rounded-2xl overflow-hidden flex flex-col sm:flex-row lg:flex-col xl:flex-row">
              <img
                src="/cuidado-pc.jpg"
                alt="Mantenimiento preventivo y armado prolijo de computadoras"
                loading="lazy"
                className="w-full sm:w-44 lg:w-full xl:w-44 h-44 sm:h-auto lg:h-40 xl:h-auto object-cover shrink-0 block"
              />
              <div className="p-6 flex flex-col justify-center">
                <h3 className="font-display font-bold text-base text-inkdark">
                  Armado y upgrades a medida
                </h3>
                <p className="text-slateink text-[13.5px] leading-relaxed mt-1.5">
                  Cambios a SSD, ampliación de RAM o armado completo desde cero con pruebas de estabilidad.
                </p>
                <Link
                  to="/servicios"
                  className="text-[13.5px] font-semibold text-cyanbrand hover:underline mt-3 inline-block no-underline"
                >
                  Ver todos los servicios →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
