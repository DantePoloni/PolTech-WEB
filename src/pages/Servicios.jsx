import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Seo, { SITE_URL } from '../components/Seo.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

const WHATSAPP_URL =
  'https://wa.me/5491139580738?text=Hola!%20Quiero%20consultar%20por%20un%20servicio%20para%20mi%20PC'

const CATEGORIAS = [
  'Todos',
  'Mantenimiento',
  'Diagnóstico y Hardware',
  'Software de PC',
  'Armado y Upgrades',
  'Web y Software',
]

const TODOS_LOS_SERVICIOS = [
  {
    cat: 'Mantenimiento',
    titulo: 'Limpieza interna completa',
    desc: 'Remoción de polvo en gabinete, ventiladores, disipadores y filtros para mejorar el flujo de aire.',
  },
  {
    cat: 'Mantenimiento',
    titulo: 'Cambio de pasta térmica',
    desc: 'Recambio de compuesto térmico en procesador y revisión de contacto térmico para bajar temperaturas.',
  },
  {
    cat: 'Mantenimiento',
    titulo: 'Limpieza + sistema operativo + drivers',
    desc: 'Puesta a punto integral de hardware y software para que tu computadora quede lista para usar.',
  },
  {
    cat: 'Mantenimiento',
    titulo: 'Instalación de cooler / disipador líquido',
    desc: 'Montaje de refrigeración por aire o líquida verificando compatibilidad física con tu gabinete.',
  },
  {
    cat: 'Diagnóstico y Hardware',
    titulo: 'Diagnóstico técnico de PC',
    desc: 'Revisión integral cuando el equipo no enciende, se reinicia solo, tira pantalla azul o pierde rendimiento.',
  },
  {
    cat: 'Diagnóstico y Hardware',
    titulo: 'Cambio de componentes',
    desc: 'Reemplazo de piezas defectuosas (fuente, memoria, almacenamiento, placa madre o gráfica) con pruebas de estabilidad.',
  },
  {
    cat: 'Software de PC',
    titulo: 'Instalación de sistema operativo',
    desc: 'Instalación limpia de Windows u otro sistema operativo configurado desde cero.',
  },
  {
    cat: 'Software de PC',
    titulo: 'Instalación de drivers oficiales',
    desc: 'Controladores actualizados de chipset, video, audio y red verificados para tu modelo exacto.',
  },
  {
    cat: 'Software de PC',
    titulo: 'Formateo y respaldo de archivos',
    desc: 'Respaldo previo de tus carpetas cuando el disco lo permite y formateo completo sin basura acumulada.',
  },
  {
    cat: 'Software de PC',
    titulo: 'Optimización de rendimiento',
    desc: 'Ajuste de programas al inicio, servicios en segundo plano, energía y estabilidad general del sistema.',
  },
  {
    cat: 'Software de PC',
    titulo: 'Instalaciones a pedido (programas extras)',
    desc: 'Configuración de herramientas específicas de estudio, oficina o edición según lo que necesitás usar.',
  },
  {
    cat: 'Armado y Upgrades',
    titulo: 'Armado completo de PC a medida',
    desc: 'Ensamblado prolijo con gestión de cables, configuración de BIOS y pruebas de carga térmicas.',
  },
  {
    cat: 'Armado y Upgrades',
    titulo: 'Asesoramiento de mejoras (Upgrades)',
    desc: 'Evaluamos qué componente conviene actualizar primero (SSD, RAM, GPU o fuente) según tu presupuesto y uso.',
  },
  {
    cat: 'Web y Software',
    titulo: 'Desarrollo web y software a medida',
    desc: 'Páginas web rápidas, catálogos, sistemas internos, turneros y herramientas digitales bajo nuestra división PolTech Software.',
    to: '/software',
    toLabel: 'Ir a PolTech Software →',
  },
]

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
  name: 'Servicio técnico, mantenimiento, armado de PCs y software — PolTech',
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

  const serviciosVisibles =
    categoriaActiva === 'Todos'
      ? TODOS_LOS_SERVICIOS
      : TODOS_LOS_SERVICIOS.filter((s) => s.cat === categoriaActiva)

  return (
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <Seo
        title="Todos los Servicios | PolTech"
        description="Reparación, diagnóstico, limpieza interna, cambio de pasta térmica, formateo, instalación de Windows, armado de PC y desarrollo de software en PolTech."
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
                Desde diagnóstico, limpieza y armado de computadoras hasta puesta a punto de software y desarrollo digital con PolTech Software.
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

        {/* Catálogo completo de servicios */}
        <section className="bg-ice py-20 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-[560px]">
                <h2 className="section-title text-inkdark">
                  Todo lo que hacemos en PolTech
                </h2>
                <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
                  Filtrá por área para ver cada trabajo de hardware, mantenimiento, software o desarrollo web.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORIAS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoriaActiva(cat)}
                    className={`text-[13px] px-3.5 py-2 rounded-lg border transition-colors ${
                      categoriaActiva === cat
                        ? 'bg-navy text-white border-navy font-semibold'
                        : 'bg-white text-slateink border-hairline hover:text-inkdark'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {serviciosVisibles.map((item) => (
                <article
                  key={item.titulo}
                  className="bg-white border border-hairline rounded-2xl p-6 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <span className="font-mono text-[11px] font-semibold text-[#0284C7] uppercase tracking-wide">
                      {item.cat}
                    </span>
                    <h3 className="font-display font-bold text-[19px] text-inkdark mt-2 mb-2.5 leading-snug">
                      {item.titulo}
                    </h3>
                    <p className="text-slateink text-[14px] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {item.to && (
                    <div className="mt-5 pt-3.5 border-t border-hairline">
                      <Link
                        to={item.to}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-[#0284C7] transition-colors no-underline"
                      >
                        {item.toLabel}
                      </Link>
                    </div>
                  )}
                </article>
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
