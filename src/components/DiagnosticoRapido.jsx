import { useState } from 'react'
import { Link } from 'react-router-dom'
import WhatsAppIcon from './WhatsAppIcon.jsx'

const OPCIONES = [
  {
    id: 'lenta',
    sintoma: 'Anda lenta o tarda en iniciar',
    servicio: 'Optimización, limpieza de sistema o upgrade a SSD',
    detalle:
      'Revisamos el estado del disco, la memoria RAM y los procesos al inicio. Si seguís con disco mecánico, pasar a un SSD cambia por completo la velocidad del equipo.',
    incluye: [
      'Chequeo de salud de disco y memoria RAM',
      'Instalación limpia de Windows y drivers oficiales',
      'Migración o respaldo de tus archivos importantes',
    ],
    waText: 'Hola! Mi PC anda lenta o tarda en iniciar y quiero consultar por una revisión.',
  },
  {
    id: 'calienta',
    sintoma: 'Calienta mucho o hace ruido',
    servicio: 'Limpieza interna profunda y cambio de pasta térmica',
    detalle:
      'El polvo acumulado y la pasta térmica seca hacen que el procesador y la placa de video bajen su rendimiento o se apaguen por temperatura.',
    incluye: [
      'Limpieza completa de coolers, disipadores y filtros',
      'Cambio de pasta térmica de alta conductividad',
      'Control de temperaturas y flujo de aire bajo carga',
    ],
    waText: 'Hola! Mi PC calienta mucho o hace ruido y quiero consultar por mantenimiento y pasta térmica.',
  },
  {
    id: 'no-enciende',
    sintoma: 'No da imagen o se apaga sola',
    servicio: 'Diagnóstico técnico de hardware',
    detalle:
      'Probamos fuente, memorias, placa madre y almacenamiento en banco de pruebas para detectar la falla exacta antes de cambiar cualquier componente.',
    incluye: [
      'Diagnóstico preciso en taller sin costo',
      'Presupuesto claro antes de avanzar con la reparación',
      'Pruebas de estabilidad antes de entregarte el equipo',
    ],
    waText: 'Hola! Mi PC no da imagen o se apaga sola y necesito un diagnóstico.',
  },
  {
    id: 'armar',
    sintoma: 'Quiero armar o mejorar mi PC',
    servicio: 'Armado a medida o asesoramiento de upgrade',
    detalle:
      'Armamos equipos nuevos para gaming, edición o trabajo buscando la mejor relación precio-rendimiento, o evaluamos qué mejora conviene en tu PC actual.',
    incluye: [
      'Selección de componentes 100% compatibles',
      'Armado prolijo con gestión de cables y BIOS actualizada',
      'Instalación de sistema y testeo de temperaturas',
    ],
    waText: 'Hola! Quiero armar o mejorar mi PC y necesito asesoramiento.',
  },
]

export default function DiagnosticoRapido() {
  const [seleccionada, setSeleccionada] = useState(OPCIONES[0].id)
  const actual = OPCIONES.find((o) => o.id === seleccionada) || OPCIONES[0]
  const waHref = `https://wa.me/5491139580738?text=${encodeURIComponent(actual.waText)}`

  return (
    <section id="diagnostico" className="bg-ice py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="mb-10 max-w-[620px]">
          <h2 className="section-title text-inkdark">
            ¿Qué le pasa a tu PC?
          </h2>
          <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
            Elegí el síntoma que más se parece a tu problema y te mostramos qué servicio conviene.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-3">
            {OPCIONES.map((op) => {
              const activa = op.id === actual.id
              return (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => setSeleccionada(op.id)}
                  className={`text-left rounded-xl px-5 py-4 border transition-all flex items-center justify-between gap-3 ${
                    activa
                      ? 'bg-navy text-white border-navy shadow-sm'
                      : 'bg-white text-inkdark border-hairline hover:border-cyanbrand'
                  }`}
                >
                  <span className="font-display font-semibold text-[15px] leading-snug">
                    {op.sintoma}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      activa ? 'text-cyanbrand translate-x-0.5' : 'text-slateink'
                    }`}
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-7 bg-white border border-hairline rounded-2xl p-7 md:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-block font-mono text-[11px] uppercase tracking-wider text-cyanbrand bg-ice border border-hairline rounded-full px-3 py-1 mb-4">
                Recomendado
              </span>
              <h3 className="font-display font-bold text-2xl text-inkdark leading-snug">
                {actual.servicio}
              </h3>
              <p className="text-slateink text-[15px] leading-relaxed mt-3">
                {actual.detalle}
              </p>

              <ul className="mt-5 space-y-2.5">
                {actual.incluye.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-inkdark">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyanbrand mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-6 border-t border-hairline flex flex-wrap items-center gap-3">
              <Link to="/reservar" className="btn-primary no-underline">
                Reservar turno ↗
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white px-5 py-2.5 rounded-lg text-[14px] font-semibold transition-colors no-underline"
              >
                <WhatsAppIcon className="w-[17px] h-[17px]" />
                Consultar por esto
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
