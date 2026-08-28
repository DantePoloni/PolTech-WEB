import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const lines = [
  '> escaneando_componentes...',
  '> temperatura: normalizando...',
  '> diagnóstico: listo',
]

export default function Hero() {
  const [lineIndex, setLineIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setLineIndex((i) => (i + 1) % lines.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="tech-grid border-b border-line">
      <div className="max-w-[1120px] mx-auto px-7 pt-24 pb-20">
        <h1 className="hero-title max-w-[820px]">
          Tu PC no anda bien.
          <br />
          Nosotros la <span className="text-blue">diagnosticamos</span> bien.
        </h1>

        <p className="text-muted text-[16.5px] leading-relaxed max-w-[480px] mt-6 mb-8">
          Limpieza, armado, cambio de componentes, formateo y optimización — con
          presupuesto claro antes de tocar un solo tornillo.
        </p>

        <div className="flex gap-3.5 flex-wrap mb-10">
          <Link to="/reservar" className="btn-primary no-underline">
            Reservar turno
          </Link>
          <a href="#servicios" className="btn-ghost no-underline">
            Ver servicios
          </a>
        </div>

        <div className="inline-flex items-center gap-2.5 font-mono text-[12.5px] text-muted border border-line rounded-md px-3.5 py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-ok" />
          <span>{lines[lineIndex]}</span>
          <span className="animate-blink text-blue">_</span>
        </div>
      </div>
    </section>
  )
}
