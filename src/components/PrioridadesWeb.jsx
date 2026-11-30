import { useEffect, useRef, useState } from 'react'

const PILARES = [
  {
    titulo: 'Diseño limpio a medida',
    desc: 'Sin plantillas pesadas ni sobrecarga visual. Pensado para que tus clientes entiendan qué hacés en los primeros segundos.',
  },
  {
    titulo: 'Pensada para celular',
    desc: 'La mayoría de tus visitas llegan desde Instagram, Maps o WhatsApp en el teléfono. Se ve y navega perfecto en cualquier pantalla.',
  },
  {
    titulo: 'Velocidad y SEO técnico',
    desc: 'Código liviano, metadatos completos, vistas previas limpias para compartir y estructura lista para posicionar en Google.',
  },
  {
    titulo: 'Conversión directa',
    desc: 'Botones estratégicos a tu WhatsApp, formularios conectados por email o turnos online para no perder consultas.',
  },
]

const STAGE_LABELS = [
  '01 · Armando interfaz',
  '02 · Vista móvil adaptada',
  '03 · Posición #1 en Google',
  '04 · Clic en Contactar',
]

function WebsiteStage({ stage }) {
  const isMobile = stage === 1
  const isSeo = stage === 2
  const isConversion = stage === 3

  return (
    <div className="relative rounded-2xl border border-white/10 bg-[#071121] p-4 sm:p-6 shadow-2xl overflow-hidden">
      {/* Fondo sutil luminoso acorde a la etapa */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl transition-opacity duration-700 ${
          isSeo ? 'bg-emerald-400/15' : 'bg-cyanbrand/20'
        }`}
      />

      {/* Barra superior del visor */}
      <div className="relative flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyanbrand animate-pulse" />
          <span className="font-mono text-[11px] text-white/80">
            {STAGE_LABELS[stage]}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {PILARES.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                stage === idx ? 'w-5 bg-cyanbrand' : 'w-1.5 bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Escenario principal con morfeo suave entre Desktop -> Celular -> Google -> Conversión */}
      <div className="relative min-h-[300px] sm:min-h-[350px] flex items-center justify-center">
        {!isSeo ? (
          /* Stages 0, 1 y 3: la misma página web que se construye, se vuelve móvil y recibe el clic */
          <div
            className={`w-full mx-auto transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] bg-white text-inkdark shadow-2xl overflow-hidden ${
              isMobile
                ? 'max-w-[235px] sm:max-w-[255px] rounded-[34px] border-[6px] border-[#132238] ring-1 ring-white/15'
                : 'max-w-full rounded-2xl border border-hairline'
            }`}
          >
            {/* Barra superior: notch en celular o chrome de navegador en desktop */}
            <div
              className={`transition-all duration-500 border-b border-hairline flex items-center px-3.5 ${
                isMobile ? 'h-7 justify-center bg-white' : 'h-8 justify-between bg-ice'
              }`}
            >
              {isMobile ? (
                <div className="w-16 h-3.5 rounded-full bg-navy flex items-center justify-end px-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyanbrand/80" />
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slateink/30" />
                    <span className="w-2 h-2 rounded-full bg-slateink/30" />
                    <span className="w-2 h-2 rounded-full bg-slateink/30" />
                  </div>
                  <div className="font-mono text-[10px] text-slateink bg-white border border-hairline rounded px-2.5 py-0.5">
                    tunegocio.com.ar
                  </div>
                  <div className="w-10" />
                </>
              )}
            </div>

            {/* Contenido interno de la web en construcción / responsive / conversión */}
            <div className={`transition-all duration-500 ${isMobile ? 'p-3.5 space-y-3' : 'p-5 sm:p-6 space-y-4'}`}>
              {/* Navbar interna */}
              <div
                key={`nav-${stage}`}
                className="flex items-center justify-between pb-2.5 border-b border-hairline animate-build-reveal"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-navy flex items-center justify-center">
                    <span className="w-2 h-2 rounded-sm bg-cyanbrand" />
                  </span>
                  <span className="font-display font-bold text-xs text-inkdark">TuMarca</span>
                </div>

                {isMobile ? (
                  <div className="flex flex-col gap-1 p-1">
                    <span className="w-4 h-[1.5px] bg-inkdark" />
                    <span className="w-4 h-[1.5px] bg-inkdark" />
                  </div>
                ) : (
                  <div className="flex items-center gap-4 text-[11px] text-slateink font-medium">
                    <span>Servicios</span>
                    <span>Trabajos</span>
                    <span className="px-2.5 py-1 rounded-md bg-ice text-inkdark border border-hairline font-semibold">
                      Contactar
                    </span>
                  </div>
                )}
              </div>

              {/* Hero de la web */}
              <div
                key={`hero-${stage}`}
                className={`grid gap-4 items-center animate-build-reveal ${
                  isMobile ? 'grid-cols-1' : 'grid-cols-12'
                }`}
                style={{ animationDelay: '90ms' }}
              >
                <div className={isMobile ? 'space-y-2' : 'col-span-7 space-y-2.5'}>
                  <div
                    className={`font-display font-bold text-inkdark leading-tight tracking-tight ${
                      isMobile ? 'text-[16px]' : 'text-[20px] sm:text-[22px]'
                    }`}
                  >
                    Tu negocio, claro desde el primer segundo.
                  </div>
                  <p className={`text-slateink leading-relaxed ${isMobile ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
                    Presentación directa, carga rápida y contacto en un clic.
                  </p>

                  {/* Botón Contactar — con animación de mouse haciendo clic en Stage 3 */}
                  <div className="pt-1 relative inline-block">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg font-semibold transition-colors ${
                        isMobile
                          ? 'bg-navy text-white text-[11px] px-3 py-1.5 w-full justify-center'
                          : isConversion
                          ? 'bg-cyanbrand text-navy text-xs px-4 py-2 animate-btn-press'
                          : 'bg-navy text-white text-xs px-4 py-2'
                      }`}
                    >
                      Contactar ↗
                    </span>

                    {isConversion && (
                      <>
                        {/* Onda del clic */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-1/2 top-1/2 w-8 h-8 rounded-full border-2 border-cyanbrand animate-click-ripple"
                        />

                        {/* Cursor de mouse llegando y haciendo clic */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-1/2 top-1/2 z-20 animate-cursor-click drop-shadow-md"
                        >
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path
                              d="M4 3L11.2 20.5L13.9 13.8L20.6 11.1L4 3Z"
                              fill="#030914"
                              stroke="#FFFFFF"
                              strokeWidth="1.6"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Bloque visual derecho */}
                <div className={isMobile ? '' : 'col-span-5'}>
                  <div
                    className={`rounded-xl bg-navy relative overflow-hidden flex items-center justify-center ${
                      isMobile ? 'h-20 p-3' : 'h-28 sm:h-32 p-4'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-cyanbrand/20 border border-cyanbrand/50 flex items-center justify-center">
                      <span className="w-4 h-4 rounded bg-cyanbrand" />
                    </div>
                    <span className="absolute bottom-2 right-2.5 font-mono text-[9px] text-white/60">
                      {isMobile ? 'Mobile UI' : '100% Medida'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Grilla de tarjetas que pasan de 3 columnas en Desktop a 1 lista compacta en Celular */}
              <div
                key={`cards-${stage}`}
                className={`grid gap-2.5 animate-build-reveal ${
                  isMobile ? 'grid-cols-1' : 'grid-cols-3'
                }`}
                style={{ animationDelay: '180ms' }}
              >
                {['Servicios claros', 'Carga instantánea', 'WhatsApp directo'].map((cardTitle, i) => (
                  <div
                    key={cardTitle}
                    className={`rounded-xl bg-ice border border-hairline transition-all duration-500 ${
                      isMobile ? 'px-3 py-2 flex items-center justify-between' : 'p-3'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyanbrand shrink-0" />
                      <span className="font-display font-semibold text-[11px] text-inkdark">
                        {cardTitle}
                      </span>
                    </div>
                    {!isMobile && (
                      <div className="mt-1.5 h-1.5 w-3/4 rounded bg-slateink/20" />
                    )}
                    {isMobile && (
                      <span className="font-mono text-[9px] text-slateink">0{i + 1}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Confirmación visual tras el clic en Contactar */}
              {isConversion && (
                <div className="animate-conversion-toast flex items-center justify-between gap-3 rounded-xl bg-navy text-white px-3.5 py-2.5 border border-cyanbrand/40 shadow-lg">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center text-xs font-bold">
                      ✓
                    </span>
                    <div>
                      <div className="text-[11.5px] font-semibold">Consulta iniciada</div>
                      <div className="text-[10px] text-white/70">
                        Redirigiendo directo a tu WhatsApp o turnero
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-cyanbrand font-semibold shrink-0">
                    +1 Lead
                  </span>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Stage 2: Velocidad y SEO técnico -> Búsqueda en Google con página apareciendo primera */
          <div
            key="seo-stage"
            className="w-full max-w-full rounded-2xl border border-hairline bg-white text-inkdark shadow-2xl overflow-hidden animate-build-reveal"
          >
            {/* Barra tipo Google */}
            <div className="bg-ice border-b border-hairline px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 flex-1 bg-white border border-hairline rounded-full px-3.5 py-1.5 shadow-sm">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-slateink shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" />
                </svg>
                <span className="text-xs text-inkdark font-medium truncate">
                  servicio profesional en buenos aires
                </span>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full shrink-0">
                99/100 Speed
              </span>
            </div>

            {/* Resultados de búsqueda */}
            <div className="p-4 sm:p-5 space-y-3.5">
              {/* Resultado #1 — La web del cliente primera */}
              <div className="rounded-xl border-2 border-cyanbrand bg-ice/70 p-3.5 shadow-sm animate-build-reveal">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-navy flex items-center justify-center shrink-0">
                      <span className="w-2 h-2 rounded-full bg-cyanbrand" />
                    </span>
                    <span className="text-[11px] font-mono text-slateink">
                      https://tunegocio.com.ar
                    </span>
                  </div>
                  <span className="font-mono text-[10px] font-bold bg-navy text-cyanbrand px-2 py-0.5 rounded-full shrink-0">
                    #1 en Google
                  </span>
                </div>
                <div className="text-[15px] sm:text-[16px] font-semibold text-[#1a0dab] leading-snug">
                  Tu Negocio | Atención Profesional y Presupuestos Online
                </div>
                <p className="text-[12px] text-slateink mt-1 leading-relaxed">
                  Sitio rápido, optimizado para búsquedas locales y contacto directo por WhatsApp.
                </p>
                <div className="flex flex-wrap gap-3 mt-2 pt-2 border-t border-hairline text-[11px] font-medium text-[#1a0dab]">
                  <span>Servicios</span>
                  <span>Precios</span>
                  <span>Zonas</span>
                  <span>Contactar</span>
                </div>
              </div>

              {/* Resultados secundarios debajo */}
              {[
                { domain: 'competidor-local.com.ar', width: 'w-2/3' },
                { domain: 'directorio-generico.com', width: 'w-1/2' },
              ].map((item, idx) => (
                <div
                  key={item.domain}
                  className="px-3.5 py-2.5 rounded-xl border border-hairline/70 opacity-60 animate-build-reveal"
                  style={{ animationDelay: `${(idx + 1) * 110}ms` }}
                >
                  <div className="text-[10.5px] font-mono text-slateink mb-1">
                    {item.domain}
                  </div>
                  <div className={`h-3 rounded bg-[#1a0dab]/25 ${item.width} mb-1.5`} />
                  <div className="h-2 rounded bg-slateink/20 w-5/6" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function PrioridadesWeb() {
  const [activeStage, setActiveStage] = useState(0)
  const stepRefs = useRef([])

  useEffect(() => {
    let ticking = false

    const updateClosestStep = () => {
      ticking = false
      const targetY = window.innerHeight * 0.44
      let closestIdx = 0
      let minDist = Infinity

      stepRefs.current.forEach((el, idx) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        const dist = Math.abs(center - targetY)
        if (dist < minDist) {
          minDist = dist
          closestIdx = idx
        }
      })

      setActiveStage(closestIdx)
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateClosestStep)
      }
    }

    updateClosestStep()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section data-header-theme="dark" className="bg-navy text-white py-20 md:py-28">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[580px] mb-12 lg:mb-16">
          <h2 className="font-display font-bold text-[34px] md:text-[44px] leading-[1.08] tracking-tight text-white">
            Qué priorizamos en cada web.
          </h2>
          <p className="text-white/70 mt-3 text-[16px] leading-relaxed">
            Un sitio sirve cuando carga rápido, genera confianza y facilita que te escriban.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Columna izquierda: hitos que activan cada etapa al scrollear */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-5 lg:space-y-20 lg:pt-6 lg:pb-36">
            {PILARES.map((pilar, idx) => {
              const isActive = activeStage === idx
              return (
                <button
                  key={pilar.titulo}
                  type="button"
                  ref={(el) => {
                    stepRefs.current[idx] = el
                  }}
                  onClick={() => setActiveStage(idx)}
                  className={`w-full text-left rounded-2xl border p-6 transition-all duration-500 ${
                    isActive
                      ? 'border-cyanbrand bg-white/[0.08] shadow-[0_0_32px_rgba(0,196,244,0.12)] opacity-100'
                      : 'border-white/10 bg-white/[0.02] opacity-60 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs text-cyanbrand font-semibold">
                      0{idx + 1}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        isActive ? 'bg-cyanbrand scale-110' : 'bg-white/20'
                      }`}
                    />
                  </div>
                  <h3 className="font-display font-bold text-[20px] text-white mb-2">
                    {pilar.titulo}
                  </h3>
                  <p className="text-white/75 text-[14.5px] leading-relaxed">
                    {pilar.desc}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Columna derecha: escenario interactivo sticky que acompaña el scroll */}
          <div className="lg:col-span-7 order-1 lg:order-2 sticky top-[76px] lg:top-24 z-20 bg-navy/95 lg:bg-transparent pb-3 lg:pb-0">
            <WebsiteStage stage={activeStage} />
          </div>
        </div>
      </div>
    </section>
  )
}
