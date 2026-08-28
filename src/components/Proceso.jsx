const steps = [
  { title: 'Traés el equipo', desc: 'En el taller o coordinamos retiro a domicilio según la zona.' },
  { title: 'Diagnóstico', desc: 'Revisamos el problema y te avisamos qué encontramos, sin cargo.' },
  { title: 'Presupuesto', desc: 'Te confirmamos precio y tiempo estimado antes de arrancar.' },
  { title: 'Entrega', desc: 'Equipo probado y funcionando, con garantía sobre el trabajo realizado.' },
]

export default function Proceso() {
  return (
    <section id="proceso" className="max-w-[1120px] mx-auto px-7 py-[88px]">
      <div className="max-w-[560px] mb-11">
        <h2 className="section-title">
          De la entrega al retiro
        </h2>
        <p className="text-muted mt-3 text-[15.5px] leading-relaxed">
          Así es el recorrido de cada equipo, desde que lo recibimos hasta que sale andando bien.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <div key={s.title} className="relative pt-8 border-t border-line">
            <span className="absolute -top-px left-0 -translate-y-1/2 bg-bg pr-2.5 font-mono text-[13px] text-blue">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="text-base font-semibold mb-2">{s.title}</h3>
            <p className="text-[13.5px] text-muted leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
