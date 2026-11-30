import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function CuidadoPC() {
  const [imgError, setImgError] = useState(false)

  return (
    <section data-header-theme="dark" className="bg-navy text-white py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="md:col-span-5">
            {!imgError ? (
              <img
                src="/cuidado-pc.jpg"
                alt="Limpieza y mantenimiento interno de una computadora de escritorio"
                onError={() => setImgError(true)}
                className="rounded-2xl object-cover w-full aspect-[4/3] shadow-2xl"
              />
            ) : (
              <div className="rounded-2xl w-full aspect-[4/3] bg-gradient-to-br from-[#0B172A] to-navy border border-white/10 shadow-2xl flex items-center justify-center p-8">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-14 h-14 text-cyanbrand/80"
                >
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 8v8M8 12h8" />
                </svg>
              </div>
            )}
          </div>

          <div className="md:col-span-7">
            <h2 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.1] tracking-tight text-white">
              Un poco de cuidado. Mucha diferencia.
            </h2>
            <p className="text-white/70 text-[16px] leading-relaxed mt-5 max-w-[560px]">
              El polvo acumulado y una refrigeración que no funciona bien pueden afectar tu PC. Una revisión a tiempo ayuda a entender qué necesita.
            </p>
            <p className="text-white font-medium text-[16px] mt-4">
              No se trata de cambiar todo. Se trata de cuidar lo que tenés.
            </p>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 mt-7 text-sm font-semibold text-cyanbrand hover:text-cyanglow transition-colors no-underline"
            >
              Ver promos y servicios ↗
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
