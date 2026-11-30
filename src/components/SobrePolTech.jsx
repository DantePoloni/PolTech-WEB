import { Link } from 'react-router-dom'

const PILARES = [
  {
    titulo: 'Trato directo',
    desc: 'Hablás directamente con quien revisa y arma tu equipo, sin intermediarios.',
  },
  {
    titulo: 'Presupuesto claro',
    desc: 'Te explicamos qué tiene la PC y cuánto sale antes de avanzar.',
  },
  {
    titulo: 'Cuidado real',
    desc: 'Trabajamos cuidando tus datos, componentes y prolijidad en cada armado.',
  },
]

export default function SobrePolTech() {
  return (
    <section id="sobre-poltech" className="bg-ice py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-hairline bg-white shadow-sm">
              <img
                src="/taller-poltech.jpg"
                alt="Banco de trabajo técnico de PolTech para diagnóstico y armado de PCs"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="section-title text-inkdark">
              Quién está detrás de PolTech
            </h2>
            <p className="text-slateink mt-4 text-[15.5px] leading-relaxed">
              PolTech nace en Buenos Aires para resolver un problema común: dejar tu computadora en manos de alguien de confianza, que te hable claro y trabaje con prolijidad.
            </p>
            <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
              Cada equipo se revisa en banco de pruebas con herramientas adecuadas, pasta térmica de calidad y respeto por tu información personal. Además del servicio técnico, desarrollamos sitios web rápidos y a medida para proyectos y negocios.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">
              {PILARES.map((p) => (
                <div
                  key={p.titulo}
                  className="bg-white border border-hairline rounded-xl p-4"
                >
                  <h3 className="font-display font-bold text-[14.5px] text-inkdark">
                    {p.titulo}
                  </h3>
                  <p className="text-[13px] text-slateink leading-relaxed mt-1">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link to="/reservar" className="btn-primary no-underline">
                Reservar turno ↗
              </Link>
              <Link
                to="/privacidad"
                className="text-[13.5px] font-medium text-slateink hover:text-inkdark transition-colors no-underline"
              >
                Ver garantía y privacidad →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
