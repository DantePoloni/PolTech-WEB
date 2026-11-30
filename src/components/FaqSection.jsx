import { useState } from 'react'

export const FAQ_ITEMS = [
  {
    q: '¿El diagnóstico y el presupuesto tienen costo?',
    a: 'No. Revisamos tu equipo, te explicamos qué tiene y te pasamos el presupuesto claro antes de hacer cualquier trabajo.',
  },
  {
    q: '¿Cuánto tarda un mantenimiento o reparación?',
    a: 'Una limpieza interna con cambio de pasta térmica o una optimización suele quedar lista en el día o dentro de las 24 a 48 hs, según la carga del taller y si hace falta algún repuesto.',
  },
  {
    q: '¿Trabajan con notebooks además de PCs de escritorio?',
    a: 'Sí, realizamos mantenimiento térmico, upgrades de SSD y RAM, formateo y diagnóstico tanto en PCs de escritorio como en notebooks.',
  },
  {
    q: '¿Mis archivos están seguros si llevo la computadora?',
    a: 'Sí. Nunca formateamos ni borramos información sin avisarte antes, y si necesitás reinstalar el sistema hacemos respaldo previo de tus carpetas importantes.',
  },
  {
    q: '¿Los trabajos tienen garantía?',
    a: 'Sí, todos los trabajos de armado, mantenimiento y reparación cuentan con garantía escrita sobre la mano de obra realizada. Podés ver el detalle en nuestra sección de Garantía y Privacidad.',
  },
  {
    q: '¿También desarrollan páginas web?',
    a: 'Sí. Diseñamos y programamos sitios web rápidos y a medida para negocios, profesionales y emprendimientos. Podés ver trabajos publicados en la sección Desarrollo Web.',
  },
]

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
}

export default function FaqSection() {
  const [abierta, setAbierta] = useState(0)

  return (
    <section id="preguntas-frecuentes" className="bg-white py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="section-title text-inkdark">
              Preguntas frecuentes
            </h2>
            <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
              Las dudas más comunes antes de traer tu equipo o reservar un turno.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = abierta === idx
              return (
                <div
                  key={item.q}
                  className="bg-ice border border-hairline rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setAbierta(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 font-display font-semibold text-[15.5px] text-inkdark hover:text-cyanbrand transition-colors"
                  >
                    <span>{item.q}</span>
                    <span className="text-xl leading-none text-slateink shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-[14.5px] text-slateink leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
