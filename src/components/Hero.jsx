import { Link } from 'react-router-dom'
import poltechMark from '../assets/poltech-mark.svg'

export default function Hero() {
  return (
    <section id="inicio" className="bg-white">
      <div className="max-w-[1140px] mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <h1 className="hero-title text-[44px] sm:text-[58px] lg:text-[68px] text-inkdark">
              Tu PC, sin complicaciones.
            </h1>

            <p className="text-slateink text-[17px] leading-relaxed max-w-[490px] mt-5">
              Reparación, mantenimiento y armado de computadoras de escritorio. Te ayudamos a resolver el problema, sin vueltas.
            </p>

            <div className="mt-8 flex items-center gap-6 flex-wrap">
              <Link to="/reservar" className="btn-primary no-underline">
                Consultar por mi PC ↗
              </Link>
              <Link
                to="/servicios"
                className="text-sm font-semibold text-inkdark hover:text-navy transition-colors no-underline"
              >
                Ver servicios
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] aspect-square">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] bg-cyanbrand"
              />
              <div className="relative w-full h-full rounded-[28px] bg-navy flex items-center justify-center p-12 shadow-xl">
                <img
                  src={poltechMark}
                  alt="Isotipo de PolTech"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
