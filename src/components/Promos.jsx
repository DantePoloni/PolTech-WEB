import { Link } from 'react-router-dom'

export default function Promos() {
  return (
    <section id="promos" className="bg-white py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[560px] mb-11">
          <h2 className="section-title text-inkdark">
            Combos con mejor precio
          </h2>
          <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
            Pensados para el mantenimiento que la mayoría de los equipos necesita en algún momento.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-ice border border-hairline rounded-2xl p-7 relative overflow-hidden flex flex-col justify-between">
            <div aria-hidden="true" className="absolute top-0 inset-x-0 h-1 bg-cyanbrand" />
            <div>
              <span className="font-mono text-[10.5px] tracking-[0.1em] font-semibold text-[#0284C7]">
                PROMO
              </span>
              <h3 className="font-display text-[19px] font-bold text-inkdark leading-snug mt-2.5 mb-3">
                Limpieza + sistema operativo + drivers
              </h3>
              <div className="font-mono text-[26px] text-navy font-semibold">$30.000</div>
              <p className="text-slateink text-[14px] leading-relaxed mt-2.5">
                Tu PC sale de acá limpia por dentro y lista para usar, sin pasos pendientes.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-hairline">
              <Link
                to="/reservar"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-[#0284C7] transition-colors no-underline"
              >
                Consultar ↗
              </Link>
            </div>
          </div>

          <div className="bg-ice border border-hairline rounded-2xl p-7 relative overflow-hidden flex flex-col justify-between">
            <div aria-hidden="true" className="absolute top-0 inset-x-0 h-1 bg-cyanbrand" />
            <div>
              <span className="font-mono text-[10.5px] tracking-[0.1em] font-semibold text-[#0284C7]">
                COMPONENTES
              </span>
              <h3 className="font-display text-[19px] font-bold text-inkdark leading-snug mt-2.5 mb-3">
                Cooler / disipador líquido
              </h3>
              <div className="font-mono text-[26px] text-navy font-semibold">
                $21.000<span className="text-[14px] text-slateink font-body font-normal"> – $23.500</span>
              </div>
              <p className="text-slateink text-[14px] leading-relaxed mt-2.5">
                Refrigeración líquida cotizada según modelo, compatible con tu gabinete.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-hairline">
              <Link
                to="/reservar"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-[#0284C7] transition-colors no-underline"
              >
                Consultar ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
