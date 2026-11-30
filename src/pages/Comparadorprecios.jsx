// src/pages/Comparadorprecios.jsx
import { useState, useEffect } from 'react'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(onClose, 4000)
    return () => clearTimeout(id)
  }, [toast, onClose])
  if (!toast) return null
  const isErr = toast.type === 'err'
  return (
    <div className="fixed bottom-5 left-5 z-[100] max-w-[360px] animate-[fadeIn_.2s_ease]">
      <div
        className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 shadow-lg ${
          isErr ? 'bg-red-50 border-red-200 text-red-900' : 'bg-white border-hairline text-inkdark'
        }`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`w-[18px] h-[18px] flex-shrink-0 mt-0.5 ${isErr ? 'text-red-600' : 'text-[#0284C7]'}`}>
          {isErr ? (<><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></>) : (<path d="M20 6L9 17l-5-5" />)}
        </svg>
        <p className="text-[12.5px] leading-snug font-mono uppercase tracking-wide font-semibold">{toast.message}</p>
        <button onClick={onClose} aria-label="Cerrar" className="ml-auto text-slateink hover:text-inkdark transition-colors leading-none text-lg">×</button>
      </div>
    </div>
  )
}

export default function ComparadorPrecios() {
  const [busqueda, setBusqueda] = useState('')
  const [terminoActivo, setTerminoActivo] = useState('')
  const [orden, setOrden] = useState('asc')
  const [pagina, setPagina] = useState(1)
  const [resultados, setResultados] = useState([])
  const [totalPaginas, setTotalPaginas] = useState(1)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)
  const [yaBusco, setYaBusco] = useState(false)
  const [toast, setToast] = useState(null)

  async function buscarPrecios(termino, paginaAConsultar, ordenAConsultar) {
    if (!termino.trim()) return
    if (cargando) {
      setToast({ type: 'err', message: 'PROCESANDO SOLICITUD ANTERIOR, NO SATURAR' })
      return
    }
    setCargando(true)
    setError(null)
    try {
      const params = new URLSearchParams({ q: termino, page: String(paginaAConsultar), order: ordenAConsultar })
      const res = await fetch(`/api/comparador/buscar?${params.toString()}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Error al buscar precios')
      setResultados(data.resultados || [])
      setTotalPaginas(data.totalPaginas || 1)
    } catch (err) {
      setError(err.message || 'No pudimos buscar los precios. Probá de nuevo en un rato.')
      setResultados([])
    } finally {
      setCargando(false)
      setYaBusco(true)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    setTerminoActivo(busqueda)
    setPagina(1)
    buscarPrecios(busqueda, 1, orden)
  }

  function handleCambiarOrden(nuevoOrden) {
    setOrden(nuevoOrden)
    setPagina(1)
    if (terminoActivo) buscarPrecios(terminoActivo, 1, nuevoOrden)
  }

  function handleCambiarPagina(nuevaPagina) {
    setPagina(nuevaPagina)
    buscarPrecios(terminoActivo, nuevaPagina, orden)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <Header />
      <main className="flex-1 w-full max-w-[1140px] mx-auto px-6 py-12 pb-20">
        <section className="mb-10">
          <h1 className="font-display font-bold text-3xl md:text-4xl text-inkdark mb-3">
            Comparador de Precios
          </h1>
          <p className="text-slateink text-[15px] max-w-[560px] leading-relaxed">
            Buscá un componente y te mostramos los precios de varias tiendas, ordenados de menor a mayor, con link directo para comprar.
          </p>
        </section>

        <section className="mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscá un componente: SSD, SSD 1TB, RTX 4060..."
              className="flex-1 border border-hairline rounded-lg px-4 py-3 bg-white text-inkdark text-[15px] placeholder:text-slateink/60 focus:outline-none focus:border-cyanbrand transition-colors"
            />
            <button
              type="submit"
              disabled={cargando || !busqueda.trim()}
              className="bg-navy text-white font-semibold text-sm px-6 py-3 rounded-lg hover:bg-[#0B172A] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {cargando ? 'Buscando…' : 'Buscar'}
            </button>
          </form>
        </section>

        {yaBusco && (
          <section className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-slateink text-[13px]">Ordenar por:</span>
              <button
                onClick={() => handleCambiarOrden('asc')}
                className={`text-[13px] px-3.5 py-1.5 rounded-lg border transition-colors ${
                  orden === 'asc'
                    ? 'border-cyanbrand bg-ice text-inkdark font-semibold'
                    : 'border-hairline bg-white text-slateink hover:text-inkdark'
                }`}
              >
                Menor a mayor precio
              </button>
              <button
                onClick={() => handleCambiarOrden('desc')}
                className={`text-[13px] px-3.5 py-1.5 rounded-lg border transition-colors ${
                  orden === 'desc'
                    ? 'border-cyanbrand bg-ice text-inkdark font-semibold'
                    : 'border-hairline bg-white text-slateink hover:text-inkdark'
                }`}
              >
                Mayor a menor precio
              </button>
            </div>
            {cargando && (
              <span className="text-slateink text-[13px] font-mono animate-blink flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyanbrand inline-block"></span> Cargando...
              </span>
            )}
          </section>
        )}

        {error && <p className="text-[14px] text-red-600 mb-6">{error}</p>}
        {!error && yaBusco && !cargando && resultados.length === 0 && (
          <p className="text-slateink text-[14px] mb-6">
            No encontramos resultados para "{terminoActivo}". Probá con otro término.
          </p>
        )}

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {resultados.map((producto, idx) => (
            <article
              key={producto.id || idx}
              className="border border-hairline rounded-2xl p-4 bg-white flex flex-col justify-between shadow-sm hover:border-cyanbrand transition-colors"
            >
              <div>
                <div className="w-full h-44 bg-ice rounded-xl mb-3 overflow-hidden flex items-center justify-center p-2 border border-hairline/70 relative">
                  {producto.imagen ? (
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      className="max-h-full max-w-full object-contain mix-blend-multiply"
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.style.display = 'none'
                        const fallback =
                          e.target.parentElement.querySelector('.fallback-text') ||
                          e.target.nextSibling
                        if (fallback) fallback.style.display = 'block'
                      }}
                    />
                  ) : null}
                  <span
                    className="fallback-text font-mono text-[11px] text-slateink uppercase"
                    style={{ display: producto.imagen ? 'none' : 'block' }}
                  >
                    Sin imagen
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slateink uppercase tracking-wide mb-1 block">
                  {producto.tienda}
                </span>
                <h3 className="font-display font-semibold text-[14.5px] text-inkdark leading-snug mb-3 line-clamp-2">
                  {producto.nombre}
                </h3>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-hairline mt-2">
                <span className="font-mono text-[17px] text-navy font-semibold">
                  ${producto.precio.toLocaleString('es-AR')}
                </span>
                <a
                  href={producto.url || producto.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[12px] font-semibold text-[#0284C7] hover:text-navy hover:underline no-underline"
                >
                  Ver oferta →
                </a>
              </div>
            </article>
          ))}
        </section>

        {yaBusco && totalPaginas > 1 && (
          <section className="flex items-center justify-center gap-2">
            <button
              onClick={() => handleCambiarPagina(pagina - 1)}
              disabled={pagina <= 1 || cargando}
              className="text-[13px] px-3.5 py-1.5 rounded-lg border border-hairline bg-white text-slateink hover:text-inkdark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Anterior
            </button>
            <span className="text-slateink text-[13px] px-2">
              Página {pagina} de {totalPaginas}
            </span>
            <button
              onClick={() => handleCambiarPagina(pagina + 1)}
              disabled={pagina >= totalPaginas || cargando}
              className="text-[13px] px-3.5 py-1.5 rounded-lg border border-hairline bg-white text-slateink hover:text-inkdark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Siguiente
            </button>
          </section>
        )}
      </main>
      <Footer />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  )
}
