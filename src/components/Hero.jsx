import { Link } from 'react-router-dom'
import poltechMark from '../assets/poltech-mark.svg'
import WhatsAppIcon from './WhatsAppIcon.jsx'

const WHATSAPP_URL = 'https://wa.me/5491139580738?text=Hola!%20Quiero%20consultar%20por%20mi%20PC'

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
