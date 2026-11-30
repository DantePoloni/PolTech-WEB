import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Seo, { SITE_URL } from '../components/Seo.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

const WHATSAPP_URL =
  'https://wa.me/5491139580738?text=Hola!%20Quiero%20consultar%20por%20un%20servicio%20para%20mi%20PC'

const GRUPOS_SERVICIOS = [
  {
    id: 'Mantenimiento',
    titulo: 'Limpieza y Refrigeración',
    subtitulo: 'Cuidamos temperaturas, flujo de aire y vida útil interna.',
    dotClass: 'bg-cyanbrand',
    badgeClass: 'bg-sky-50 text-[#0284C7] border-sky-200',
    iconBgClass: 'bg-sky-50 text-[#0284C7] border-sky-200',
    accentBarClass: 'bg-cyanbrand',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" strokeLinecap="round" />
      </svg>
    ),
    items: [
      {
        titulo: 'Limpieza interna completa',
        desc: 'Remoción de polvo en gabinete, ventiladores, disipadores y filtros para mejorar la circulación de aire.',
        tags: ['Gabinete y coolers', 'Baja temperaturas'],
      },
      {
        titulo: 'Cambio de pasta térmica',
        desc: 'Recambio de compuesto térmico en procesador y control de contacto para evitar picos térmicos.',
        tags: ['Procesador', 'Menor ruido'],
      },
      {
        titulo: 'Limpieza + sistema operativo + drivers',
        desc: 'Puesta a punto integral de hardware y software para que tu computadora quede lista para usar.',
        tags: ['Hardware + Software', 'Más elegido'],
        destacado: 'Combo integral',
      },
      {
        titulo: 'Instalación de cooler / disipador líquido',
        desc: 'Montaje de refrigeración por aire o líquida verificando compatibilidad física con tu gabinete.',
        tags: ['Aire / Watercooling', 'Airflow'],
      },
    ],
  },
  {
    id: 'Diagnóstico y Hardware',
    titulo: 'Diagnóstico y Reparación',
    subtitulo: 'Detectamos fallas concretas antes de cambiar cualquier pieza.',
    dotClass: 'bg-amber-500',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    iconBgClass: 'bg-amber-50 text-amber-700 border-amber-200',
    accentBarClass: 'bg-amber-500',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    items: [
      {
        titulo: 'Diagnóstico técnico de PC',
        desc: 'Revisión integral cuando el equipo no enciende, se reinicia solo, tira pantalla azul o pierde rendimiento.',
        tags: ['Pruebas de estrés', 'Informe claro'],
      },
      {
        titulo: 'Cambio de componentes',
        desc: 'Reemplazo de piezas defectuosas (fuente, memoria, almacenamiento, placa madre o gráfica) con testeo.',
        tags: ['Reemplazo seguro', 'Estabilidad'],
      },
    ],
  },
  {
    id: 'Software de PC',
    titulo: 'Software y Sistema Operativo',
    subtitulo: 'Instalaciones limpias, drivers oficiales y sistema ágil.',
    dotClass: 'bg-indigo-500',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    accentBarClass: 'bg-indigo-500',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 20h8M12 18v2M7 9l3 2.5L7 14M13 14h4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    items: [
      {
        titulo: 'Instalación de sistema operativo',
        desc: 'Instalación limpia de Windows u otro sistema operativo configurado desde cero y sin bloatware.',
        tags: ['Windows limpio', 'Configuración inicial'],
      },
      {
        titulo: 'Instalación de drivers oficiales',
        desc: 'Controladores actualizados de chipset, video, audio y red verificados para tu modelo exacto.',
        tags: ['Chipset y GPU', 'Sin paquetes genéricos'],
      },
      {
        titulo: 'Formateo y respaldo de archivos',
        desc: 'Respaldo previo de tus carpetas cuando el disco lo permite y formateo completo sin basura acumulada.',
        tags: ['Backup previo', 'Puesta a cero'],
      },
      {
        titulo: 'Optimización de rendimiento',
        desc: 'Ajuste de programas al inicio, servicios en segundo plano, energía y estabilidad general del sistema.',
        tags: ['Arranque rápido', 'Menos procesos'],
      },
      {
        titulo: 'Instalaciones a pedido (extras)',
        desc: 'Configuración de herramientas específicas de estudio, oficina o edición según lo que necesitás usar.',
        tags: ['A pedido', 'Listo para trabajar'],
      },
    ],
  },
  {
    id: 'Armado y Upgrades',
    titulo: 'Armado y Mejoras de PC',
    subtitulo: 'Equipos armados de cero y actualizaciones bien pensadas.',
    dotClass: 'bg-emerald-500',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    accentBarClass: 'bg-emerald-500',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" strokeLinecap="round" />
      </svg>
    ),
    items: [
      {
        titulo: 'Armado completo de PC a medida',
        desc: 'Ensamblado prolijo con gestión de cables, configuración de BIOS y pruebas térmicas bajo carga.',
        tags: ['Gestión de cables', 'BIOS y testeo'],
      },
      {
        titulo: 'Asesoramiento de mejoras (Upgrades)',
        desc: 'Evaluamos qué conviene actualizar primero (SSD, RAM, GPU o fuente) según tu presupuesto y uso.',
        tags: ['SSD / RAM / GPU', 'Compatibilidad'],
      },
    ],
  },
  {
    id: 'Web y Digital',
    titulo: 'Desarrollo Web y Portafolio',
    subtitulo: 'Presencia online a medida, rápida y orientada a consultas.',
    dotClass: 'bg-navy',
    badgeClass: 'bg-navy text-white border-navy',
    iconBgClass: 'bg-navy text-cyanbrand border-navy',
    accentBarClass: 'bg-navy',
    isFeaturedDark: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
        <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    items: [
      {
        titulo: 'Desarrollo web y sistemas a medida',
        desc: 'Páginas web rápidas, catálogos filtrables, turneros y herramientas digitales hechas en React, Next.js y Vercel.',
        tags: ['React / Next.js', 'Mobile-first', 'SEO técnico'],
        to: '/portafolio',
        toLabel: 'Ver portafolio web →',
      },
    ],
  },
]

const TOTAL_SERVICIOS = GRUPOS_SERVICIOS.reduce((acc, g) => acc + g.items.length, 0)

const SINTOMAS = [
  'Se apaga o se reinicia sola al jugar o exigirla',
  'Tarda demasiado en iniciar o abrir programas básicos',
  'Los ventiladores suenan fuerte y levanta temperatura',
  'Querés actualizar SSD, memoria RAM, placa de video o fuente',
]

const FAQS = [
  {
    q: '¿Cuánto demora un mantenimiento o reparación?',
    a: 'La mayoría de las limpiezas, formateos e instalaciones se resuelven en el día o dentro de las 24 a 48 horas según la carga del taller y las pruebas de estabilidad.',
  },
  {
    q: '¿Pierdo mis archivos si hay que reinstalar Windows?',
    a: 'Antes de tocar nada revisamos el estado del disco. Si el sistema o el almacenamiento lo permiten, coordinamos el respaldo de tus carpetas importantes antes de formatear.',
  },
  {
    q: '¿Puedo llevar componentes comprados por mi cuenta para el armado?',
    a: 'Sí. Traés tus componentes, verificamos compatibilidad física y eléctrica, hacemos el armado prolijo y corremos pruebas de funcionamiento.',
  },
  {
    q: '¿Cómo se define el presupuesto?',
    a: 'Primero evaluamos qué necesita el equipo según el trabajo real a realizar y te pasamos el presupuesto claro antes de avanzar.',
  },
]

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Servicio técnico, mantenimiento, armado de PCs y desarrollo web — PolTech',
  provider: {
    '@type': 'LocalBusiness',
    name: 'PolTech',
    url: `${SITE_URL}/`,
  },
  areaServed: 'Ciudad Autónoma de Buenos Aires',
  url: `${SITE_URL}/servicios`,
}

export default function Servicios() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [faqAbierta, setFaqAbierta] = useState(0)

  const gruposVisibles =
    categoriaActiva === 'Todos'
      ? GRUPOS_SERVICIOS
      : GRUPOS_SERVICIOS.filter((g) => g.id === categoriaActiva)

  return (
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <Seo
        title="Todos los Servicios | PolTech"
        description="Reparación, diagnóstico, limpieza interna, cambio de pasta térmica, formateo, instalación de Windows, armado de PC y desarrollo web en PolTech."
        path="/servicios"
        schema={serviceSchema}
      />
      <Header />

      <main className="flex-1">
        {/* Hero con los 2 botones arriba de todo */}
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
                Todos nuestros servicios, en un solo lugar.
              </h1>
              <p className="text-slateink text-[17px] leading-relaxed max-w-[600px] mt-5">
                Cada área está pensada para resolver un problema concreto de tu computadora o llevar tu proyecto a la web sin vueltas.
              </p>

              <div className="mt-8 flex items-center gap-3.5 flex-wrap">
                <Link to="/reservar" className="btn-primary no-underline">
                  Reservar turno online ↗
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-hairline bg-white hover:bg-ice text-inkdark font-semibold text-sm px-5 py-3 rounded-lg transition-colors no-underline"
                >
                  <WhatsAppIcon />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Catálogo agrupado y diferenciado por área */}
        <section className="bg-ice py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="mb-10">
              <h2 className="section-title text-inkdark">
                Todo lo que hacemos en PolTech
              </h2>
              <p className="text-slateink mt-3 text-[15.5px] leading-relaxed max-w-[580px]">
                Organizado por especialidad para que encuentres rápido exactamente lo que necesita tu equipo.
              </p>

              {/* Filtros con indicador de color y cantidad */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setCategoriaActiva('Todos')}
                  className={`inline-flex items-center gap-2 text-[13px] px-4 py-2 rounded-xl border transition-all ${
                    categoriaActiva === 'Todos'
                      ? 'bg-navy text-white border-navy font-semibold shadow-sm'
                      : 'bg-white text-slateink border-hairline hover:text-inkdark hover:border-slateink/30'
                  }`}
                >
                  <span>Todos</span>
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md ${
                      categoriaActiva === 'Todos' ? 'bg-white/15 text-white' : 'bg-ice text-slateink'
                    }`}
                  >
                    {TOTAL_SERVICIOS}
                  </span>
                </button>

                {GRUPOS_SERVICIOS.map((grupo) => {
                  const activo = categoriaActiva === grupo.id
                  return (
                    <button
                      key={grupo.id}
                      type="button"
                      onClick={() => setCategoriaActiva(grupo.id)}
                      className={`inline-flex items-center gap-2 text-[13px] px-4 py-2 rounded-xl border transition-all ${
                        activo
                          ? 'bg-navy text-white border-navy font-semibold shadow-sm'
                          : 'bg-white text-slateink border-hairline hover:text-inkdark hover:border-slateink/30'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${activo ? 'bg-cyanbrand' : grupo.dotClass}`} />
                      <span>{grupo.id}</span>
                      <span
                        className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md ${
                          activo ? 'bg-white/15 text-white' : 'bg-ice text-slateink'
                        }`}
                      >
                        {grupo.items.length}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Grupos visuales diferenciados */}
            <div className="space-y-12">
              {gruposVisibles.map((grupo) => (
                <div key={grupo.id}>
                  {/* Cabecera del grupo */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-hairline">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 shadow-sm ${grupo.iconBgClass}`}
                      >
                        {grupo.icon}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-[21px] text-inkdark leading-tight">
                          {grupo.titulo}
                        </h3>
                        <p className="text-[13.5px] text-slateink mt-0.5">
                          {grupo.subtitulo}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`self-start sm:self-center font-mono text-[11px] font-semibold px-3 py-1 rounded-full border ${grupo.badgeClass}`}
                    >
                      {grupo.items.length} {grupo.items.length === 1 ? 'servicio' : 'servicios'}
                    </span>
                  </div>

                  {/* Tarjetas del grupo */}
                  <div
                    className={`grid gap-5 ${
                      grupo.items.length === 1
                        ? 'grid-cols-1'
                        : grupo.items.length === 2
                        ? 'grid-cols-1 md:grid-cols-2'
                        : 'grid-cols-1 md:grid-cols-2'
                    }`}
                  >
                    {grupo.items.map((item) => {
                      const darkCard = Boolean(grupo.isFeaturedDark)
                      return (
                        <article
                          key={item.titulo}
                          className={`relative overflow-hidden rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 ${
                            darkCard
                              ? 'bg-navy text-white border-navy shadow-lg'
                              : 'bg-white text-inkdark border-hairline shadow-sm hover:border-slateink/30 hover:shadow-md'
                          }`}
                        >
                          {/* Acento lateral del color de la categoría */}
                          <div
                            aria-hidden="true"
                            className={`absolute left-0 top-0 bottom-0 w-1 ${
                              darkCard ? 'bg-cyanbrand' : grupo.accentBarClass
                            }`}
                          />

                          <div>
                            <div className="flex items-start justify-between gap-3 mb-3">
                              <div className="flex items-center gap-3">
                                <span
                                  className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                                    darkCard
                                      ? 'bg-white/10 border-white/15 text-cyanbrand'
                                      : grupo.iconBgClass
                                  }`}
                                >
                                  {grupo.icon}
                                </span>
                                <h4
                                  className={`font-display font-bold text-[18.5px] leading-snug ${
                                    darkCard ? 'text-white' : 'text-inkdark'
                                  }`}
                                >
                                  {item.titulo}
                                </h4>
                              </div>

                              {item.destacado && (
                                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider bg-cyanbrand/15 text-[#0284C7] border border-cyanbrand/40 px-2.5 py-1 rounded-full shrink-0">
                                  {item.destacado}
                                </span>
                              )}
                            </div>

                            <p
                              className={`text-[14.5px] leading-relaxed pl-11 ${
                                darkCard ? 'text-white/75' : 'text-slateink'
                              }`}
                            >
                              {item.desc}
                            </p>
                          </div>

                          <div className="mt-5 pt-4 border-t border-current/10 pl-11 flex items-center justify-between gap-3 flex-wrap">
                            <div className="flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className={`font-mono text-[11px] px-2.5 py-1 rounded-md border ${
                                    darkCard
                                      ? 'bg-white/[0.08] border-white/15 text-white/85'
                                      : 'bg-ice border-hairline text-slateink'
                                  }`}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            {item.to && (
                              <Link
                                to={item.to}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyanbrand hover:text-cyanglow transition-colors no-underline"
                              >
                                {item.toLabel}
                              </Link>
                            )}
                          </div>
                        </article>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bloque oscuro: Cuándo conviene revisar tu equipo */}
        <section data-header-theme="dark" className="bg-navy text-white py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.08] tracking-tight text-white">
                  Cuándo conviene traer tu PC.
                </h2>
                <p className="text-white/70 mt-4 text-[15.5px] leading-relaxed">
                  Muchas fallas empiezan con temperatura alta, suciedad acumulada o un disco exigido al límite. Revisarla a tiempo evita daños mayores.
                </p>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {SINTOMAS.map((sintoma, i) => (
                  <div
                    key={sintoma}
                    className="rounded-2xl bg-white/[0.06] border border-white/15 p-5"
                  >
                    <span className="font-mono text-xs text-cyanbrand font-semibold">
                      0{i + 1}
                    </span>
                    <p className="text-white text-[15px] font-medium leading-snug mt-2">
                      {sintoma}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Preguntas frecuentes */}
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
      </main>

      <Footer />
    </div>
  )
}
