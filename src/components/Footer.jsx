import { Link } from 'react-router-dom'
import poltechMark from '../assets/poltech-mark.svg'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-[1140px] mx-auto px-6 py-12">
        <div className="flex justify-between items-center pb-8">
          <Link to="/" className="flex items-center gap-2.5 no-underline">
            <img
              src={poltechMark}
              alt="PolTech - reparación y mantenimiento de PCs"
              className="w-7 h-7 rounded-lg block"
            />
            <span className="font-display font-bold text-[15px] text-white tracking-tight">
              PolTech
            </span>
          </Link>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-wrap justify-between gap-4 text-[13px] text-white/60">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-white/80">Servicio técnico de PC en Argentina.</span>
            <span>Precios en pesos argentinos, sujetos a revisión según el equipo.</span>
          </div>
          <div>© 2026 PolTech</div>
        </div>
      </div>
    </footer>
  )
}
