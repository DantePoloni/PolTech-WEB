import { Link } from 'react-router-dom'
import WhatsAppIcon from './WhatsAppIcon.jsx'

const WHATSAPP_URL = 'https://wa.me/5491139580738?text=Hola!%20Quiero%20consultar%20por%20mi%20PC'

export default function ContactoBanner() {
  return (
    <section id="contacto" className="bg-white py-16 md:py-20">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="bg-cyanbrand text-navy rounded-2xl p-8 md:p-12 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <h2 className="font-display font-bold text-[32px] md:text-[40px] leading-[1.1] tracking-tight text-navy">
              Hablemos de tu PC.
            </h2>
            <p className="text-navy/80 text-[16px] mt-3 leading-relaxed max-w-[460px]">
              Contanos qué está pasando. Nosotros te ayudamos a encontrar por dónde empezar.
            </p>
          </div>

          <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3">
            <Link
              to="/reservar"
              className="bg-navy text-white hover:bg-[#0B172A] rounded-xl px-5 py-3 text-sm font-semibold transition-colors inline-flex items-center gap-2 no-underline"
            >
              Reservar turno online ↗
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-navy/30 bg-white/25 text-navy hover:bg-navy/10 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors inline-flex items-center gap-2 no-underline"
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
