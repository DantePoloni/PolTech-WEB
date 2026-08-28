export default function Promos() {
  return (
    <section id="promos" className="max-w-[1120px] mx-auto px-7 py-[88px]">
      <div className="max-w-[560px] mb-11">
        <h2 className="section-title">
          Combos con mejor precio
        </h2>
        <p className="text-muted mt-3 text-[15.5px] leading-relaxed">
          Pensados para el mantenimiento que la mayoría de los equipos necesita en algún momento.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="border border-line border-l-2 border-l-copper rounded-lg p-6">
          <span className="font-mono text-[10.5px] tracking-[0.1em] text-copper">PROMO</span>
          <h3 className="text-[17px] font-semibold leading-snug mt-2.5 mb-3">
            Limpieza + sistema operativo + drivers
          </h3>
          <div className="font-mono text-[24px] text-copper font-semibold">$30.000</div>
          <p className="text-muted text-[13px] mt-2.5">
            Tu PC sale de acá limpia por dentro y lista para usar, sin pasos pendientes.
          </p>
        </div>

        <div className="border border-line border-l-2 border-l-copper rounded-lg p-6">
          <span className="font-mono text-[10.5px] tracking-[0.1em] text-copper">COMPONENTES</span>
          <h3 className="text-[17px] font-semibold leading-snug mt-2.5 mb-3">
            Cooler / disipador líquido
          </h3>
          <div className="font-mono text-[24px] text-copper font-semibold">
            $21.000<sub className="text-[13px] text-muted font-body"> – $23.500</sub>
          </div>
          <p className="text-muted text-[13px] mt-2.5">
            Refrigeración líquida cotizada según modelo, compatible con tu gabinete.
          </p>
        </div>
      </div>
    </section>
  )
}
