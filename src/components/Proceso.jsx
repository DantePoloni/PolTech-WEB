const pasos = [
  {
    titulo: 'Nos contás',
    desc: 'Qué le pasa a tu PC y para qué la usás. No hace falta que sepas de informática.',
  },
  {
    titulo: 'Lo revisamos',
    desc: 'Buscamos la causa y te explicamos el diagnóstico y el presupuesto, con palabras claras.',
  },
  {
    titulo: 'Lo resolvemos',
    desc: 'Con tu aprobación, hacemos el trabajo acordado y probamos el funcionamiento.',
  },
]

export default function Proceso() {
  return (
    <section id="como-trabajamos" className="bg-ice py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="text-center max-w-[540px] mx-auto">
          <h2 className="section-title text-inkdark">
            Así de simple.
          </h2>
          <p className="text-slateink mt-3 text-[15.5px] leading-relaxed">
            Te contamos qué encontramos y qué opciones tenés antes de avanzar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {pasos.map((paso) => (
            <div key={paso.titulo}>
              <div className="h-[2px] w-full bg-cyanbrand mb-5" />
              <h3 className="font-display font-bold text-[19px] text-inkdark mb-2.5">
                {paso.titulo}
              </h3>
              <p className="text-slateink text-[15px] leading-relaxed">
                {paso.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
