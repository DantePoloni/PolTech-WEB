import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Seo, { SITE_URL } from '../components/Seo.jsx'
import ContactoBanner from '../components/ContactoBanner.jsx'

const AREAS_SERVICIO = [
  {
    numero: '01',
    titulo: 'Diagnóstico y reparación',
    desc: 'Para equipos que no encienden, se reinician solos, muestran pantalla azul o rinden por debajo de lo normal.',
    incluye: [
      'Revisión integral de hardware y estabilidad',
      'Pruebas de estrés en CPU, GPU, RAM y fuente',
      'Diagnóstico claro antes de reemplazar cualquier pieza',
    ],
  },
  {
    numero: '02',
    titulo: 'Limpieza y mantenimiento',
    desc: 'Quitamos el polvo acumulado, renovamos pasta térmica y revisamos el flujo de aire para bajar temperaturas y ruido.',
    incluye: [
      'Limpieza interna completa de gabinete y ventiladores',
      'Cambio de pasta térmica de buena conductividad',
      'Control de temperaturas y orden de cables',
    ],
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
  const [faqAbierta, setFaqAbierta] = useState(0)

  return (
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <Seo
        title="Servicios para PC | PolTech"
        description="Reparación, limpieza, cambio de pasta térmica, instalación de Windows, mejoras y armado de PC en Buenos Aires."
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
                Diagnóstico claro, mantenimiento preventivo, reinstalación de software y armado completo de computadoras de escritorio en Buenos Aires.
              </p>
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
                  className="bg-white border border-hairline rounded-2xl p-7 shadow-sm"
                >
                  <span className="font-mono text-xs font-semibold text-[#0284C7]">
                    {area.numero}
                  </span>
                  <h3 className="font-display font-bold text-[22px] text-inkdark mt-2 mb-2.5">
                    {area.titulo}
                  </h3>
                  <p className="text-slateink text-[14.5px] leading-relaxed mb-5">
                    {area.desc}
                  </p>
                  <ul className="space-y-2">
                    {area.incluye.map((punto) => (
                      <li key={punto} className="text-[13.5px] text-inkdark flex items-start gap-2">
                        <span className="text-[#0284C7] font-bold shrink-0">✓</span>
                        <span>{punto}</span>
                      </li>
                    ))}
                  </ul>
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

        {/* Único bloque de contacto: principal a /reservar + secundario WhatsApp */}
        <ContactoBanner />
      </main>

      <Footer />
    </div>
  )
}
