import { useState, useEffect } from 'react'
import Header from '../components/Header.jsx'

/**
 * Componente Toast para alertas flotantes (abajo a la izquierda)
 */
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
        className={`flex items-start gap-3 rounded-lg border px-4 py-3.5 shadow-xl ${
          isErr ? 'bg-[#2a1414] border-[#f18a8a]/40 text-[#f18a8a]' : 'bg-bg border-line text-ink'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-[18px] h-[18px] flex-shrink-0 mt-0.5"
        >
          {isErr ? (
            <>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5M12 16h.01" />
            </>
          ) : (
            <path d="M20 6L9 17l-5-5" />
          )}
        </svg>
        <p className="text-[12.5px] leading-snug font-mono uppercase tracking-wide font-semibold">
          {toast.message}
        </p>
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="ml-auto text-muted hover:text-ink transition-colors leading-none text-lg"
        >
          ×
        </button>
      </div>
    </div>
  )
}

const RESULTADOS_POR_PAGINA = 12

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

    // Bloqueo de peticiones simultáneas
    if (cargando) {
      setToast({
        type: 'err',
        message: 'PROCESANDO SOLICITUD ANTERIOR, NO SATURAR',
      })
      return
    }

    setCargando(true)
    setError(null)

    try {
      const params = new URLSearchParams({
        q: termino,
        page: String(paginaAConsultar),
        order: ordenAConsultar,
      })
      const res = await fetch(`/api/comparador/buscar?${params.toString()}`)
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Error al buscar precios')
      }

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
    <>
      <Header />
      <main className="max-w-[1120px] mx-auto px-7 py-12">
        {/* Encabezado */}
        <section className="mb-10">
          <h1 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3">
            Comparador de Precios
          </h1>
          <p className="text-muted text-[15px] max-w-[560px]">
            Buscá un componente y te mostramos los precios de varias tiendas, ordenados de menor a mayor,
            con link directo para comprar.
          </p>
        </section>

        {/* Buscador */}
        <section className="mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscá un componente: SSD, SSD 1TB, RTX 4060..."
              className="flex-1 border border-line rounded-md px-4 py-3 bg-bg text-ink text-[15px] placeholder:text-muted focus:outline-none focus:border-blue transition-colors"
            />
            <button
              type="submit"
              disabled={cargando || !busqueda.trim()}
              className="border border-blue text-blue font-mono text-[12.5px] tracking-wide px-6 py-3 rounded-md hover:bg-blue hover:text-[#081026] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {cargando ? 'Buscando…' : 'Buscar'}
            </button>
          </form>
        </section>

        {/* Filtros de orden e indicador de carga */}
        {yaBusco && (
          <section className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-muted text-[13px]">Ordenar por:</span>
              <button
                onClick={() => handleCambiarOrden('asc')}
                className={`text-[13px] px-3 py-1.5 rounded-md border transition-colors ${
                  orden === 'asc' ? 'border-blue text-blue' : 'border-line text-muted hover:text-ink'
                }`}
              >
                Menor a mayor precio
              </button>
              <button
                onClick={() => handleCambiarOrden('desc')}
                className={`text-[13px] px-3 py-1.5 rounded-md border transition-colors ${
                  orden === 'desc' ? 'border-blue text-blue' : 'border-line text-muted hover:text-ink'
                }`}
              >
                Mayor a menor precio
              </button>
            </div>

            {/* Texto gris de carga cuando hay un proceso en curso */}
            {cargando && (
              <span className="text-muted text-[13px] font-mono animate-blink flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-muted inline-block"></span>
                Cargando...
              </span>
            )}
          </section>
        )}

        {/* Resultados */}
        {error && <p className="text-[14px] text-red-400 mb-6">{error}</p>}

        {!error && yaBusco && !cargando && resultados.length === 0 && (
          <p className="text-muted text-[14px] mb-6">
            No encontramos resultados para "{terminoActivo}". Probá con otro término.
          </p>
        )}

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {resultados.map((producto, idx) => (
            <article key={producto.id || idx} className="border border-line rounded-md p-4 bg-bg flex flex-col justify-between">
              <div>
                {/* Imagen del producto */}
                <div className="w-full h-44 bg-[#0a0a0e] rounded mb-3 overflow-hidden flex items-center justify-center p-2 border border-line/40">
                  {producto.imagen ? (
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.style.display = 'none'
                        e.target.nextSibling && (e.target.nextSibling.style.display = 'block')
                      }}
                    />
                  ) : null}
                  <span
                    className="font-mono text-[11px] text-muted uppercase"
                    style={{ display: producto.imagen ? 'none' : 'block' }}
                  >
                    Sin imagen
                  </span>
                </div>

                <span className="font-mono text-[11px] text-muted uppercase tracking-wide mb-1 block">
                  {producto.tienda}
                </span>

                <h3 className="font-display text-[14px] text-ink leading-snug mb-3 line-clamp-2">
                  {producto.nombre}
                </h3>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-line/50 mt-2">
                <span className="font-mono text-[17px] text-ink font-semibold">
                  ${producto.precio.toLocaleString('es-AR')}
                </span>
                <a
                  href={producto.url || producto.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[12px] text-blue hover:underline"
                >
                  Ver oferta →
                </a>
              </div>
            </article>
          ))}
        </section>

        {/* Paginación */}
        {yaBusco && totalPaginas > 1 && (
          <section className="flex items-center justify-center gap-2">
            <button
              onClick={() => handleCambiarPagina(pagina - 1)}
              disabled={pagina <= 1 || cargando}
              className="text-[13px] px-3 py-1.5 rounded-md border border-line text-muted hover:text-ink transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Anterior
            </button>
            <span className="text-muted text-[13px] px-2">
              Página {pagina} de {totalPaginas}
            </span>
            <button
              onClick={() => handleCambiarPagina(pagina + 1)}
              disabled={pagina >= totalPaginas || cargando}
              className="text-[13px] px-3 py-1.5 rounded-md border border-line text-muted hover:text-ink transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Siguiente
            </button>
          </section>
        )}
      </main>

      {/* Alerta flotante abajo a la izquierda */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}