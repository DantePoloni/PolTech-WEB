import { useEffect, useRef, useState } from 'react'

/* ─── Cursor SVG inline ──────────────────────────────────────────── */
function Cursor({ color = '#00C4F4', className = '', style = {} }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      className={`pointer-events-none select-none drop-shadow-md ${className}`}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M4 3L11.2 20.5L13.9 13.8L20.6 11.1L4 3Z"
        fill={color}
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ─── Colores de cada cursor ──────────────────────────────────────── */
const CURSOR_COLORS = ['#00C4F4', '#7C3AED', '#10B981', '#F59E0B']

/* ─── Pilares ─────────────────────────────────────────────────────── */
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
  '01 · Cursores armando la interfaz',
  '02 · Adaptando para móvil',
  '03 · Posición #1 en Google',
  '04 · Clic en Contactar',
]

/* ═══════════════════════════════════════════════════════════════════
   STAGE 0 — Diseño limpio a medida
   4 cursores, cada uno construye un bloque: nav, hero, card-row, cta
════════════════════════════════════════════════════════════════════ */
function Stage0() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-[#071121] p-4 sm:p-6 shadow-2xl overflow-hidden min-h-[360px]">
      {/* glow */}
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl bg-cyanbrand/20" />

      {/* visor header */}
      <VisorHeader stage={0} />

      {/* canvas de construcción */}
      <div className="relative mt-4 rounded-xl border border-white/10 bg-white overflow-hidden">

        {/* ── CURSOR A → construye navbar ───────────────────────── */}
        <Cursor
          color={CURSOR_COLORS[0]}
          className="absolute z-30"
          style={{ top: 10, left: 80, animation: 'cursorBuildNav 4s ease-in-out infinite' }}
        />

        {/* Navbar */}
        <div
          className="flex items-center justify-between px-4 py-2.5 border-b border-hairline bg-ice"
          style={{ animation: 'blockReveal 4s ease-in-out infinite', animationDelay: '0.3s' }}
        >
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-navy flex items-center justify-center">
              <span className="w-2 h-2 rounded-sm bg-cyanbrand" />
            </span>
            <span className="font-display font-bold text-xs text-inkdark">TuMarca</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slateink font-medium">
            <span>Servicios</span>
            <span>Trabajos</span>
            <span className="px-2.5 py-1 rounded-md bg-navy text-white text-[10px] font-semibold">Contactar</span>
          </div>
        </div>

        {/* ── CURSOR B → construye hero ─────────────────────────── */}
        <Cursor
          color={CURSOR_COLORS[1]}
          className="absolute z-30"
          style={{ top: 58, left: 30, animation: 'cursorBuildHero 4s ease-in-out infinite', animationDelay: '0.9s' }}
        />

        {/* Hero */}
        <div
          className="grid grid-cols-12 gap-4 items-center px-4 pt-4 pb-3"
          style={{ animation: 'blockReveal 4s ease-in-out infinite', animationDelay: '1s' }}
        >
          <div className="col-span-7 space-y-2">
            <div className="font-display font-bold text-[18px] sm:text-[20px] text-inkdark leading-tight">
              Tu negocio, claro desde<br />el primer segundo.
            </div>
            <p className="text-slateink text-[11px] leading-relaxed">
              Presentación directa, carga rápida y contacto en un clic.
            </p>
          </div>
          <div className="col-span-5">
            <div className="rounded-xl bg-navy h-24 sm:h-28 flex items-center justify-center relative overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-cyanbrand/20 border border-cyanbrand/50 flex items-center justify-center">
                <span className="w-3.5 h-3.5 rounded bg-cyanbrand" />
              </div>
              <span className="absolute bottom-2 right-2.5 font-mono text-[9px] text-white/60">Hero</span>
            </div>
          </div>
        </div>

        {/* ── CURSOR C → construye cards ────────────────────────── */}
        <Cursor
          color={CURSOR_COLORS[2]}
          className="absolute z-30"
          style={{ top: 170, left: 60, animation: 'cursorBuildCards 4s ease-in-out infinite', animationDelay: '1.6s' }}
        />

        {/* Cards */}
        <div
          className="grid grid-cols-3 gap-2.5 px-4 pb-3"
          style={{ animation: 'blockReveal 4s ease-in-out infinite', animationDelay: '1.9s' }}
        >
          {['Diseño claro', 'Carga rápida', 'WhatsApp'].map((t) => (
            <div key={t} className="rounded-xl bg-ice border border-hairline p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-cyanbrand shrink-0" />
                <span className="font-display font-semibold text-[10px] text-inkdark">{t}</span>
              </div>
              <div className="h-1.5 w-3/4 rounded bg-slateink/20" />
            </div>
          ))}
        </div>

        {/* ── CURSOR D → coloca CTA ─────────────────────────────── */}
        <Cursor
          color={CURSOR_COLORS[3]}
          className="absolute z-30"
          style={{ bottom: 14, left: '50%', marginLeft: -11, animation: 'cursorBuildCta 4s ease-in-out infinite', animationDelay: '2.5s' }}
        />

        {/* CTA bar */}
        <div
          className="flex items-center justify-between px-4 py-2.5 border-t border-hairline bg-ice"
          style={{ animation: 'blockReveal 4s ease-in-out infinite', animationDelay: '2.7s' }}
        >
          <span className="text-[11px] text-slateink">¿Te interesa? Hablemos →</span>
          <span className="px-3 py-1 rounded-lg bg-navy text-white text-[11px] font-semibold">
            Contactar ↗
          </span>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════
   STAGE 1 — Pensada para celular
   2 cursores "aprietan" los bordes del visor y la web se hace móvil
════════════════════════════════════════════════════════════════════ */
function Stage1() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-[#071121] p-4 sm:p-6 shadow-2xl overflow-hidden min-h-[360px]">
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl bg-cyanbrand/20" />
      <VisorHeader stage={1} />

      <div className="relative mt-4 flex items-center justify-center">
        {/* Cursor izquierdo — empuja hacia el centro */}
        <Cursor
          color={CURSOR_COLORS[0]}
          className="absolute z-30 rotate-180"
          style={{ left: 0, top: '45%', animation: 'cursorPushLeft 4s ease-in-out infinite' }}
        />
        {/* Cursor derecho — empuja hacia el centro */}
        <Cursor
          color={CURSOR_COLORS[1]}
          className="absolute z-30"
          style={{ right: 0, top: '45%', animation: 'cursorPushRight 4s ease-in-out infinite' }}
        />

        {/* Teléfono */}
        <div
          className="bg-white text-inkdark shadow-2xl overflow-hidden"
          style={{ animation: 'morphToMobile 4s ease-in-out infinite', borderRadius: 24, border: '5px solid #132238' }}
        >
          {/* Notch */}
          <div className="h-6 flex items-center justify-center bg-white border-b border-hairline">
            <div className="w-14 h-3 rounded-full bg-navy flex items-center justify-end px-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyanbrand/80" />
            </div>
          </div>

          {/* Contenido mobile */}
          <div className="p-3.5 space-y-3 w-[200px] sm:w-[220px]">
            {/* navbar mobile */}
            <div className="flex items-center justify-between pb-2 border-b border-hairline">
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-md bg-navy flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-sm bg-cyanbrand" />
                </span>
                <span className="font-display font-bold text-[11px] text-inkdark">TuMarca</span>
              </div>
              <div className="flex flex-col gap-1 p-0.5">
                <span className="w-4 h-[1.5px] bg-inkdark block" />
                <span className="w-4 h-[1.5px] bg-inkdark block" />
              </div>
            </div>

            {/* hero mobile */}
            <div className="space-y-1.5">
              <div className="font-display font-bold text-[14px] text-inkdark leading-tight">
                Tu negocio, claro desde el primer segundo.
              </div>
              <p className="text-slateink text-[9.5px]">Contacto en un clic.</p>
              <span className="inline-block mt-1 px-3 py-1.5 rounded-lg bg-navy text-white text-[10px] font-semibold w-full text-center">
                Contactar ↗
              </span>
            </div>

            {/* cards apiladas */}
            <div className="space-y-1.5">
              {['Diseño claro', 'Carga rápida', 'WhatsApp'].map((t, i) => (
                <div key={t} className="flex items-center justify-between rounded-xl bg-ice border border-hairline px-2.5 py-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyanbrand shrink-0" />
                    <span className="font-display font-semibold text-[10px] text-inkdark">{t}</span>
                  </div>
                  <span className="font-mono text-[9px] text-slateink">0{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cursor de resize en la esquina */}
        <Cursor
          color={CURSOR_COLORS[2]}
          className="absolute z-30"
          style={{ bottom: 20, right: '28%', animation: 'cursorResizeCorner 4s ease-in-out infinite', animationDelay: '0.5s' }}
        />
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════
   STAGE 2 — Velocidad y SEO técnico (cursor que tipea + búsqueda)
════════════════════════════════════════════════════════════════════ */
function Stage2() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-[#071121] p-4 sm:p-6 shadow-2xl overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl bg-emerald-400/15" />
      <VisorHeader stage={2} />

      <div className="mt-4 w-full rounded-2xl border border-hairline bg-white text-inkdark shadow-2xl overflow-hidden">
        {/* Barra tipo Google */}
        <div className="bg-ice border-b border-hairline px-4 py-3 flex items-center justify-between gap-3 relative">
          {/* Cursor que "tipea" */}
          <Cursor
            color={CURSOR_COLORS[0]}
            className="absolute z-30"
            style={{ top: 8, left: 44, animation: 'cursorType 4s ease-in-out infinite' }}
          />

          <div className="flex items-center gap-2.5 flex-1 bg-white border border-hairline rounded-full px-3.5 py-1.5 shadow-sm">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-slateink shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
            <span className="text-xs text-inkdark font-medium flex items-center gap-0">
              servicio profesional en buenos aires
              <span className="inline-block w-[1.5px] h-3.5 bg-inkdark ml-0.5 animate-blink" />
            </span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full shrink-0">
            99/100 Speed
          </span>
        </div>

        {/* Resultados */}
        <div className="p-4 sm:p-5 space-y-3.5">
          {/* #1 */}
          <div className="rounded-xl border-2 border-cyanbrand bg-ice/70 p-3.5 shadow-sm animate-build-reveal">
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-navy flex items-center justify-center shrink-0">
                  <span className="w-2 h-2 rounded-full bg-cyanbrand" />
                </span>
                <span className="text-[11px] font-mono text-slateink">https://tunegocio.com.ar</span>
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

          {/* Resultados secundarios */}
          {[
            { domain: 'competidor-local.com.ar', width: 'w-2/3' },
            { domain: 'directorio-generico.com', width: 'w-1/2' },
          ].map((item, idx) => (
            <div
              key={item.domain}
              className="px-3.5 py-2.5 rounded-xl border border-hairline/70 opacity-60 animate-build-reveal"
              style={{ animationDelay: `${(idx + 1) * 110}ms` }}
            >
              <div className="text-[10.5px] font-mono text-slateink mb-1">{item.domain}</div>
              <div className={`h-3 rounded bg-[#1a0dab]/25 ${item.width} mb-1.5`} />
              <div className="h-2 rounded bg-slateink/20 w-5/6" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════
   STAGE 3 — Conversión directa (cursor + toast)
════════════════════════════════════════════════════════════════════ */
function Stage3() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-[#071121] p-4 sm:p-6 shadow-2xl overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl bg-cyanbrand/20" />
      <VisorHeader stage={3} />

      <div className="mt-4 bg-white text-inkdark shadow-2xl overflow-hidden rounded-2xl border border-hairline">
        {/* chrome browser bar */}
        <div className="h-8 flex items-center justify-between bg-ice border-b border-hairline px-3.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slateink/30" />
            <span className="w-2 h-2 rounded-full bg-slateink/30" />
            <span className="w-2 h-2 rounded-full bg-slateink/30" />
          </div>
          <div className="font-mono text-[10px] text-slateink bg-white border border-hairline rounded px-2.5 py-0.5">
            tunegocio.com.ar
          </div>
          <div className="w-10" />
        </div>

        {/* contenido */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* navbar */}
          <div className="flex items-center justify-between pb-2.5 border-b border-hairline animate-build-reveal">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-navy flex items-center justify-center">
                <span className="w-2 h-2 rounded-sm bg-cyanbrand" />
              </span>
              <span className="font-display font-bold text-xs text-inkdark">TuMarca</span>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-slateink font-medium">
              <span>Servicios</span>
              <span>Trabajos</span>
              {/* CTA con clic animado */}
              <div className="relative inline-block">
                <span className="inline-flex items-center gap-1.5 rounded-lg font-semibold text-xs px-4 py-2 bg-cyanbrand text-navy animate-btn-press cursor-pointer">
                  Contactar ↗
                </span>
                {/* Onda */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 w-8 h-8 rounded-full border-2 border-cyanbrand animate-click-ripple"
                />
                {/* Cursor */}
                <span
                  aria-hidden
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
              </div>
            </div>
          </div>

          {/* hero */}
          <div className="grid grid-cols-12 gap-4 items-center animate-build-reveal" style={{ animationDelay: '90ms' }}>
            <div className="col-span-7 space-y-2.5">
              <div className="font-display font-bold text-[20px] sm:text-[22px] text-inkdark leading-tight tracking-tight">
                Tu negocio, claro desde el primer segundo.
              </div>
              <p className="text-slateink text-[11.5px] leading-relaxed">
                Presentación directa, carga rápida y contacto en un clic.
              </p>
            </div>
            <div className="col-span-5">
              <div className="rounded-xl bg-navy h-28 sm:h-32 flex items-center justify-center relative overflow-hidden">
                <div className="w-10 h-10 rounded-xl bg-cyanbrand/20 border border-cyanbrand/50 flex items-center justify-center">
                  <span className="w-4 h-4 rounded bg-cyanbrand" />
                </div>
                <span className="absolute bottom-2 right-2.5 font-mono text-[9px] text-white/60">100% Medida</span>
              </div>
            </div>
          </div>

          {/* cards */}
          <div className="grid grid-cols-3 gap-2.5 animate-build-reveal" style={{ animationDelay: '180ms' }}>
            {['Servicios claros', 'Carga instantánea', 'WhatsApp directo'].map((t) => (
              <div key={t} className="rounded-xl bg-ice border border-hairline p-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyanbrand shrink-0" />
                  <span className="font-display font-semibold text-[11px] text-inkdark">{t}</span>
                </div>
                <div className="h-1.5 w-3/4 rounded bg-slateink/20" />
              </div>
            ))}
          </div>

          {/* Toast de lead */}
          <div className="animate-conversion-toast flex items-center justify-between gap-3 rounded-xl bg-navy text-white px-3.5 py-2.5 border border-cyanbrand/40 shadow-lg">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center text-xs font-bold">
                ✓
              </span>
              <div>
                <div className="text-[11.5px] font-semibold">Consulta iniciada</div>
                <div className="text-[10px] text-white/70">Redirigiendo directo a tu WhatsApp o turnero</div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-cyanbrand font-semibold shrink-0">+1 Lead</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Header del visor (dots + label + indicadores) ─────────────── */
function VisorHeader({ stage }) {
  return (
    <div className="flex items-center justify-between gap-3 mb-1">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyanbrand animate-pulse" />
        <span className="font-mono text-[11px] text-white/80">{STAGE_LABELS[stage]}</span>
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
  )
}

/* ─── Mapa de componentes por stage ─────────────────────────────── */
const STAGES = [Stage0, Stage1, Stage2, Stage3]

/* ═══════════════════════════════════════════════════════════════════
   COMPONENTE PRINCIPAL
════════════════════════════════════════════════════════════════════ */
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

  const ActiveStage = STAGES[activeStage]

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
          {/* Columna izquierda: pilares */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-5 lg:space-y-20 lg:pt-6 lg:pb-36">
            {PILARES.map((pilar, idx) => {
              const isActive = activeStage === idx
              return (
                <button
                  key={pilar.titulo}
                  type="button"
                  ref={(el) => { stepRefs.current[idx] = el }}
                  onClick={() => setActiveStage(idx)}
                  className={`w-full text-left rounded-2xl border p-6 transition-all duration-500 ${
                    isActive
                      ? 'border-cyanbrand bg-white/[0.08] shadow-[0_0_32px_rgba(0,196,244,0.12)] opacity-100'
                      : 'border-white/10 bg-white/[0.02] opacity-60 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs text-cyanbrand font-semibold">0{idx + 1}</span>
                    <span
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        isActive ? 'bg-cyanbrand scale-110' : 'bg-white/20'
                      }`}
                    />
                  </div>
                  <h3 className="font-display font-bold text-[20px] text-white mb-2">{pilar.titulo}</h3>
                  <p className="text-white/75 text-[14.5px] leading-relaxed">{pilar.desc}</p>
                </button>
              )
            })}
          </div>

          {/* Columna derecha: visor sticky */}
          <div className="lg:col-span-7 order-1 lg:order-2 sticky top-[76px] lg:top-24 z-20 bg-navy/95 lg:bg-transparent pb-3 lg:pb-0">
            <ActiveStage />
          </div>
        </div>
      </div>
    </section>
  )
}
