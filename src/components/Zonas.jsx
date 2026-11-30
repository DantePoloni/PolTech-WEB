export const barrios = [
  'Villa Devoto',
  'Montecastro',
  'Floresta',
  'Villa Luro',
  'Versalles',
  'Villa Real',
  'Villa del Parque',
  'Villa Santa Rita',
  'Agronomía',
  'Villa Pueyrredón',
  'Parque Chas',
  'La Paternal',
  'Villa General Mitre',
]

export default function Zonas() {
  return (
    <section id="zonas" className="bg-white py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[560px] mb-11">
          <h2 className="section-title text-inkdark">
            Trabajamos en estos barrios
          </h2>
          <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
            Retiro y entrega a domicilio dentro de esta zona de la Ciudad de Buenos Aires.
            Si estás en un barrio cercano, escribinos igual — a veces coordinamos por fuera del mapa.
          </p>
        </div>

        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-8 items-start">
          <div className="flex flex-wrap gap-2.5 content-start">
            {barrios.map((barrio) => (
              <span
                key={barrio}
                className="font-mono text-[12px] text-inkdark bg-ice border border-hairline rounded-lg px-3.5 py-2"
              >
                {barrio}
              </span>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden border border-hairline shadow-sm aspect-[4/3] md:aspect-[16/10] bg-ice">
            <iframe
              title="Zona de cobertura de PolTech"
              src="https://maps.google.com/maps?cid=13551315628332628098&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
