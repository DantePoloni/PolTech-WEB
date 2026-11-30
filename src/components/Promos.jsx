export default function Promos() {
  return (
    <section id="promos" className="bg-white py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[560px] mb-11">
          <h2 className="section-title text-inkdark">
            Combos pensados para tu PC
          </h2>
          <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
            Combinamos los trabajos más pedidos para que tu equipo salga completo, en un solo paso.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-ice border border-hairline rounded-2xl p-7 relative overflow-hidden">
            <div aria-hidden="true" className="absolute top-0 inset-x-0 h-1 bg-cyanbrand" />
            <span className="font-mono text-[10.5px] tracking-[0.1em] font-semibold text-[#0284C7]">
              COMBO INTEGRAL
            </span>
            <h3 className="font-display text-[19px] font-bold text-inkdark leading-snug mt-2.5 mb-2.5">
              Limpieza + sistema operativo + drivers
            </h3>
            <p className="text-slateink text-[14.5px] leading-relaxed">
              Tu PC sale limpia por dentro, con cambio térmico al día y sistema listo para usar, sin pasos pendientes.
            </p>
          </div>

          <div className="bg-ice border border-hairline rounded-2xl p-7 relative overflow-hidden">
            <div aria-hidden="true" className="absolute top-0 inset-x-0 h-1 bg-cyanbrand" />
            <span className="font-mono text-[10.5px] tracking-[0.1em] font-semibold text-[#0284C7]">
              REFRIGERACIÓN
            </span>
            <h3 className="font-display text-[19px] font-bold text-inkdark leading-snug mt-2.5 mb-2.5">
              Cooler / disipador líquido
            </h3>
            <p className="text-slateink text-[14.5px] leading-relaxed">
              Instalación y puesta a punto de refrigeración líquida o por aire verificando compatibilidad con tu gabinete.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
