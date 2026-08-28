import { useState, useEffect } from 'react'
import Header from '../components/Header.jsx'

/**
 * Página /comparador-precios
 *
 * Las noticias se traen de /api/comparador/noticias, que a su vez se llenan
 * con el cron de /api/cron/actualizar-precios (corre 1 vez por día).
 * Ojo: el primer día no va a haber noticias todavía porque no hay un
 * snapshot anterior con el cual comparar — recién desde la segunda corrida
 * del cron van a empezar a aparecer.
 */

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
  const [noticias, setNoticias] = useState([])

  useEffect(() => {
    fetch('/api/comparador/noticias')
      .then((res) => res.json())
      .then((data) => setNoticias(data.noticias || []))
      .catch(() => setNoticias([])) // si falla, simplemente no mostramos noticias
  }, [])

  async function buscarPrecios(termino, paginaAConsultar, ordenAConsultar) {
    if (!termino.trim()) return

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

      setResultados(data.resultados)
      setTotalPaginas(data.totalPaginas)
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

      {/* Noticias: solo se muestra la sección si ya hay alguna generada */}
      {noticias.length > 0 && (
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {noticias.map((noticia) => (
              <article key={noticia.id} className="border border-line rounded-md p-4 bg-bg">
                <h3 className="font-display font-semibold text-[15px] text-ink mb-1.5">
                  {noticia.titulo}
                </h3>
                <p className="text-muted text-[13px] leading-relaxed">{noticia.detalle}</p>
              </article>
            ))}
          </div>
        </section>
      )}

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

      {/* Filtros de orden */}
      {yaBusco && (
        <section className="mb-6 flex items-center gap-3">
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
        {resultados.map((producto) => (
          <article key={producto.id} className="border border-line rounded-md p-4 bg-bg flex flex-col">
            <span className="font-mono text-[11px] text-muted uppercase tracking-wide mb-2">
              {producto.tienda}
            </span>
            <h3 className="font-display text-[14px] text-ink leading-snug mb-3 flex-1">
              {producto.nombre}
            </h3>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[17px] text-ink">
                ${producto.precio.toLocaleString('es-AR')}
              </span>
              <a
                href={producto.url}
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
    </>
  )
}