import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Seo, { SITE_URL } from '../components/Seo.jsx'
import Proceso from '../components/Proceso.jsx'
import Zonas from '../components/Zonas.jsx'
import ContactoBanner from '../components/ContactoBanner.jsx'

const WHATSAPP_URL =
  'https://wa.me/5491139580738?text=Hola!%20Quiero%20consultar%20por%20un%20servicio%20para%20mi%20PC'

const showArmado = import.meta.env.VITE_ENABLE_ARMADO === 'true'

const AREAS_SERVICIO = [
  {
    numero: '01',
    titulo: 'Diagnóstico y reparación',
    desc: 'Para equipos que no encienden, se reinician solos, tiran pantalla azul o rinden por debajo de lo normal.',
    incluye: [
      'Revisión integral de hardware y estabilidad',
      'Pruebas de estrés en CPU, GPU, RAM y fuente',
      'Presupuesto claro antes de reemplazar cualquier pieza',
    ],
    ctaLabel: 'Solicitar revisión ↗',
    to: '/reservar',
  },
  {
    numero: '02',
    titulo: 'Limpieza y mantenimiento',
    desc: 'Quitamos polvo acumulado, renovamos pasta térmica y revisamos el flujo de aire para bajar temperaturas y ruido.',
    incluye: [
      'Limpieza interna completa de gabinete y ventiladores',
      'Cambio de pasta térmica de buena conductividad',
      'Control de temperaturas y orden de cables',
    ],
    ctaLabel: 'Reservar limpieza ↗',
    to: '/reservar',
  },
  {
    numero: '03',
    titulo: 'Software y sistema operativo',
    desc: 'Puesta a punto desde cero o recuperación para que Windows, drivers y programas respondan rápido y sin errores.',
    incluye: [
      'Instalación limpia de sistema operativo y drivers oficiales',
      'Respaldo previo de archivos si el equipo lo permite',
      'Optimización de inicio, actualizaciones y estabilidad',
    ],
    ctaLabel: 'Consultar por software ↗',
    to: '/reservar',
  },
  {
    numero: '04',
    titulo: 'Armado y mejoras de PC',
    desc: 'Armamos tu computadora desde cero o analizamos qué conviene actualizar para sacarle más rendimiento a tu equipo actual.',
    incluye: [
      'Armado prolijo con gestión de cables y pruebas completas',
      'Asesoramiento de compatibilidad (SSD, RAM, GPU, fuente)',
      'Instalación de componentes nuevos y verificación térmica',
    ],
    ctaLabel: showArmado ? 'Probar armador de PC ↗' : 'Consultar armado ↗',
    to: showArmado ? '/armado-pc' : '/reservar',
  },
]

const CATEGORIAS_TARIFA = [
  'Todos',
  'Limpieza',
  'Software',
  'Hardware',
  'Armado',
  'Diagnóstico',
]

const TARIFARIO = [
  { cat: 'Limpieza', serv: 'Limpieza sola', obs: 'Depende del tiempo y estado', amt: '$18.000 – $21.000' },
  { cat: 'Limpieza', serv: 'Pasta térmica', obs: 'Solo recambio', amt: '$6.000' },
  { cat: 'Limpieza', serv: 'Limpieza + pasta térmica', obs: 'Servicio más solicitado', amt: '$22.000 – $25.000' },
  { cat: 'Hardware', serv: 'Cambio de componentes', obs: 'Depende de la complejidad', amt: '$17.000 – $23.500' },
  { cat: 'Hardware', serv: 'Cooler / disipador líquido', obs: 'Según modelo y gabinete', amt: '$21.000 – $23.500' },
  { cat: 'Armado', serv: 'Armado completo de PC', obs: 'Incluye gestión de cables y testeo', amt: '$40.000 – $50.000' },
  { cat: 'Software', serv: 'Instalación de sistema operativo', obs: 'Instalación limpia', amt: '$9.000' },
  { cat: 'Software', serv: 'Drivers', obs: 'Controladores oficiales', amt: '$9.000 – $13.000' },
  { cat: 'Software', serv: 'SO + drivers', obs: 'Listo para usar', amt: '$15.000 – $18.000' },
  { cat: 'Software', serv: 'Optimización', obs: 'Depende del equipo', amt: '$12.000 – $16.000' },
  { cat: 'Software', serv: 'Formateo', obs: 'Puesta a cero', amt: '$16.000' },
  { cat: 'Software', serv: 'Instalaciones a pedido (extras)', obs: 'Programas específicos', amt: '$3.500 – $7.000' },
  { cat: 'Diagnóstico', serv: 'Diagnóstico con reparación', obs: 'Depende de la complejidad', amt: '$11.000 – $21.000' },
  { cat: 'Diagnóstico', serv: 'Diagnóstico sin reparación', obs: 'Según criterio técnico', amt: 'A convenir' },
]

const FAQS = [
  {
    q: '¿Cuánto demora un mantenimiento o reparación?',
    a: 'La mayoría de las limpiezas, formateos e instalaciones se resuelven en el día o dentro de las 24 a 48 horas según la carga del taller y si hace falta probar estabilidad térmica.',
  },
  {
    q: '¿Retiran y entregan a domicilio?',
    a: 'Sí, coordinamos retiro y entrega a domicilio en barrios del noroeste de CABA (Villa Devoto, Villa del Parque, Floresta, Agronomía y alrededores). Si estás cerca, consultanos igual.',
  },
  {
    q: '¿Pierdo mis archivos si hay que reinstalar Windows?',
    a: 'Antes de tocar nada revisamos el estado del disco. Si el sistema o el almacenamiento lo permiten, coordinamos el respaldo de tus carpetas importantes antes de formatear.',
  },
  {
    q: '¿Puedo llevar los componentes comprados por mi cuenta para el armado?',
    a: 'Sí. Traés tus componentes cerrados o armados parcialmente, verificamos compatibilidad física y eléctrica, hacemos el armado prolijo y corremos pruebas de funcionamiento.',
  },
]

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Servicio técnico, mantenimiento y armado de PCs — PolTech',
  provider: {
    '@type': 'LocalBusiness',
    name: 'PolTech',
    url: `${SITE_URL}/`,
  },
  areaServed: 'Ciudad Autónoma de Buenos Aires',
  url: `${SITE_URL}/servicios`,
}

export default function Servicios() {
  const [catActiva, setCatActiva] = useState('Todos')
  const [faqAbierta, setFaqAbierta] = useState(0)

  const filasVisibles =
    catActiva === 'Todos'
      ? TARIFARIO
      : TARIFARIO.filter((fila) => fila.cat === catActiva)

  return (
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <Seo
        title="Servicios y Precios de PC | PolTech"
        description="Reparación, limpieza, cambio de pasta térmica, instalación de Windows, armado de PC y precios orientativos en Buenos Aires. Reservá tu turno online."
        path="/servicios"
        schema={serviceSchema}
      />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[13.5px] font-medium text-slateink hover:text-inkdark transition-colors no-underline mb-8"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[15px] h-[15px]">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Volver al inicio
            </Link>

            <div className="max-w-[780px]">
              <h1 className="hero-title text-[40px] sm:text-[56px] lg:text-[64px] text-inkdark">
                Servicio técnico y armado de PCs, sin vueltas.
              </h1>
              <p className="text-slateink text-[17px] leading-relaxed max-w-[600px] mt-5">
                Diagnóstico claro, mantenimiento preventivo, reinstalación de software y armado completo de computadoras de escritorio con valores transparentes antes de empezar.
              </p>

              <div className="mt-8 flex items-center gap-5 flex-wrap">
                <Link to="/reservar" className="btn-primary no-underline">
                  Reservar turno online ↗
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-inkdark hover:text-navy transition-colors no-underline"
                >
                  Consultar por WhatsApp ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Áreas de servicio en detalle */}
        <section className="bg-ice py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="max-w-[580px] mb-12">
              <h2 className="section-title text-inkdark">
                Qué trabajos hacemos
              </h2>
              <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
                Cada intervención apunta a resolver el problema concreto de tu equipo sin cambios innecesarios.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {AREAS_SERVICIO.map((area) => (
                <article
                  key={area.titulo}
                  className="bg-white border border-hairline rounded-2xl p-7 flex flex-col justify-between shadow-sm hover:border-cyanbrand transition-colors"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#0284C7]">
                      {area.numero}
                    </span>
                    <h3 className="font-display font-bold text-[22px] text-inkdark mt-2 mb-2.5">
                      {area.titulo}
                    </h3>
                    <p className="text-slateink text-[14.5px] leading-relaxed mb-5">
                      {area.desc}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {area.incluye.map((punto) => (
                        <li key={punto} className="text-[13.5px] text-inkdark flex items-start gap-2">
                          <span className="text-[#0284C7] font-bold shrink-0">✓</span>
                          <span>{punto}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-hairline">
                    <Link
                      to={area.to}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-[#0284C7] transition-colors no-underline"
                    >
                      {area.ctaLabel}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bloque oscuro: Tarifario orientativo + Combos */}
        <section data-header-theme="dark" className="bg-navy text-white py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-[540px]">
                <h2 className="font-display font-bold text-[34px] md:text-[44px] leading-[1.08] tracking-tight text-white">
                  Precios claros y combos.
                </h2>
                <p className="text-white/70 mt-3 text-[15.5px] leading-relaxed">
                  Valores orientativos en pesos argentinos, sujetos a revisión según el estado y complejidad del equipo.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORIAS_TARIFA.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCatActiva(cat)}
                    className={`text-[13px] px-3.5 py-2 rounded-lg border transition-colors ${
                      catActiva === cat
                        ? 'bg-cyanbrand text-navy border-cyanbrand font-semibold'
                        : 'bg-white/5 text-white/75 border-white/15 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Combos destacados */}
            <div className="grid sm:grid-cols-2 gap-5 mb-10">
              <div className="rounded-2xl bg-white/[0.06] border border-cyanbrand/40 p-6 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10.5px] tracking-[0.1em] font-semibold text-cyanbrand">
                    PROMO DESTACADA
                  </span>
                  <h3 className="font-display text-[19px] font-bold text-white mt-2 mb-2">
                    Limpieza + sistema operativo + drivers
                  </h3>
                  <div className="font-mono text-[26px] text-cyanbrand font-semibold">
                    $30.000
                  </div>
                  <p className="text-white/70 text-[13.5px] leading-relaxed mt-2">
                    Tu PC sale limpia por dentro y lista para usar, sin pasos pendientes.
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-white/10">
                  <Link
                    to="/reservar"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyanbrand hover:text-cyanglow transition-colors no-underline"
                  >
                    Reservar promo ↗
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl bg-white/[0.06] border border-white/15 p-6 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10.5px] tracking-[0.1em] font-semibold text-cyanbrand">
                    REFRIGERACIÓN
                  </span>
                  <h3 className="font-display text-[19px] font-bold text-white mt-2 mb-2">
                    Cooler / disipador líquido
                  </h3>
                  <div className="font-mono text-[26px] text-white font-semibold">
                    $21.000<span className="text-[14px] text-white/60 font-body font-normal"> – $23.500</span>
                  </div>
                  <p className="text-white/70 text-[13.5px] leading-relaxed mt-2">
                    Instalación de refrigeración líquida cotizada según modelo y gabinete.
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-white/10">
                  <Link
                    to="/reservar"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-cyanbrand transition-colors no-underline"
                  >
                    Consultar compatibilidad ↗
                  </Link>
                </div>
              </div>
            </div>

            {/* Tabla limpia por filas */}
            <div className="rounded-2xl border border-white/10 bg-[#071121] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left font-mono text-[11px] tracking-[0.1em] uppercase text-white/55 font-medium py-3.5 px-5">
                        Categoría
                      </th>
                      <th className="text-left font-mono text-[11px] tracking-[0.1em] uppercase text-white/55 font-medium py-3.5 px-4">
                        Servicio
                      </th>
                      <th className="text-left font-mono text-[11px] tracking-[0.1em] uppercase text-white/55 font-medium py-3.5 px-4 hidden sm:table-cell">
                        Detalle
                      </th>
                      <th className="text-right font-mono text-[11px] tracking-[0.1em] uppercase text-white/55 font-medium py-3.5 px-5">
                        Valor
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filasVisibles.map((fila) => (
                      <tr key={`${fila.cat}-${fila.serv}`} className="hover:bg-white/[0.03] transition-colors">
                        <td className="py-3.5 px-5 font-mono text-[12px] text-cyanbrand whitespace-nowrap">
                          {fila.cat}
                        </td>
                        <td className="py-3.5 px-4 text-[14.5px] font-medium text-white">
                          {fila.serv}
                        </td>
                        <td className="py-3.5 px-4 text-[13px] text-white/60 hidden sm:table-cell">
                          {fila.obs}
                        </td>
                        <td className="py-3.5 px-5 font-mono text-[14px] text-right text-white font-semibold whitespace-nowrap">
                          {fila.amt}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo trabajamos (bg-ice) */}
        <Proceso />

        {/* Zonas (bg-white) */}
        <Zonas />

        {/* Preguntas frecuentes (bg-ice) */}
        <section className="bg-ice py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="max-w-[560px] mb-10">
              <h2 className="section-title text-inkdark">
                Preguntas frecuentes
              </h2>
              <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
                Dudas habituales antes de coordinar una revisión o armado.
              </p>
            </div>

            <div className="space-y-3 max-w-[820px]">
              {FAQS.map((item, idx) => {
                const abierta = faqAbierta === idx
                return (
                  <div
                    key={item.q}
                    className="bg-white border border-hairline rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setFaqAbierta(abierta ? -1 : idx)}
                      aria-expanded={abierta}
                      className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 font-display font-bold text-[16.5px] text-inkdark hover:bg-ice/50 transition-colors"
                    >
                      <span>{item.q}</span>
                      <span className="font-mono text-lg text-[#0284C7] shrink-0">
                        {abierta ? '−' : '+'}
                      </span>
                    </button>
                    {abierta && (
                      <div className="px-6 pb-5 pt-1 text-[14.5px] text-slateink leading-relaxed border-t border-hairline/60">
                        {item.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Banner CTA final (bg-white) */}
        <ContactoBanner />
      </main>

      <Footer />
    </div>
  )
}
