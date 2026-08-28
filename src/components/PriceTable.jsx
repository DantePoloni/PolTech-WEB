const rows = [
  { cat: 'Limpieza', serv: 'Limpieza sola', obs: 'Depende del tiempo', amt: '$18.000 – $21.000' },
  { cat: 'Limpieza', serv: 'Pasta térmica', obs: '—', amt: '$6.000' },
  { cat: 'Limpieza', serv: 'Limpieza + pasta', obs: 'Depende del tiempo', amt: '$22.000 – $25.000' },
  { cat: 'Armado', serv: 'Armado de PC', obs: 'Depende del tiempo', amt: '$40.000 – $50.000' },
  { cat: 'Diagnóstico', serv: 'Sin reparación', obs: 'Criterio técnico', amt: 'A convenir' },
  { cat: 'Diagnóstico', serv: 'Con reparación', obs: 'Depende de la complejidad', amt: '$11.000 – $21.000' },
  { cat: 'Software', serv: 'Instalación de SO', obs: '—', amt: '$9.000' },
  { cat: 'Software', serv: 'Drivers', obs: 'Depende del tiempo', amt: '$9.000 – $13.000' },
  { cat: 'Software', serv: 'SO + drivers', obs: '—', amt: '$15.000 – $18.000' },
  { cat: 'Software', serv: 'Optimización', obs: 'Depende del tiempo', amt: '$12.000 – $16.000' },
  { cat: 'Software', serv: 'Formateo', obs: '—', amt: '$16.000' },
  { cat: 'Software', serv: 'Instalaciones a pedido (extras)', obs: 'Depende del tiempo', amt: '$3.500 – $7.000' },
  { cat: 'Hardware', serv: 'Cambio de componentes', obs: 'Depende de la complejidad', amt: '$17.000 – $23.500' },
]

export default function PriceTable() {
  return (
    <section id="precios" className="max-w-[1120px] mx-auto px-7 py-[88px]">
      <div className="max-w-[560px] mb-11">
        <div className="eyebrow">Lista de precios</div>
        <h2 className="section-title mt-3.5">
          Precios claros, en pesos
        </h2>
        <p className="text-muted mt-3 text-[15.5px] leading-relaxed">
          Los rangos dependen del tiempo o la complejidad del trabajo.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {['Categoría', 'Servicio', 'Observaciones', 'Precio'].map((h, i) => (
                <th
                  key={h}
                  className={`text-left font-mono text-[11px] tracking-[0.1em] uppercase text-muted font-medium pb-3 border-b border-line ${
                    i === 3 ? 'text-right' : ''
                  } ${i === 2 ? 'hidden sm:table-cell' : ''}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="py-4 border-b border-line text-[12.5px] font-mono text-muted whitespace-nowrap pr-[18px]">
                  {r.cat}
                </td>
                <td className="py-4 border-b border-line text-[14.5px]">{r.serv}</td>
                <td className="py-4 border-b border-line text-xs text-muted hidden sm:table-cell">{r.obs}</td>
                <td className="py-4 border-b border-line font-mono text-right text-sm text-copper whitespace-nowrap">
                  {r.amt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
