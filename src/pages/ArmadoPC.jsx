import { useState } from 'react'
import Header from '../components/Header.jsx'

/**
 * Página /armado-pc
 *
 * El usuario va abriendo cada categoría, elige un componente (con precio
 * real de FullH4rd/Maximus) y arma su PC. El total se acumula solo.
 * Al final puede mandar el armado completo por WhatsApp para coordinar la compra.
 */

const CATEGORIAS = [
  { clave: 'procesador', label: 'Procesador' },
  { clave: 'motherboard', label: 'Motherboard' },
  { clave: 'ram', label: 'Memoria RAM' },
  { clave: 'almacenamiento', label: 'Almacenamiento' },
  { clave: 'placaDeVideo', label: 'Placa de Video' },
  { clave: 'gabinete', label: 'Gabinete' },
  { clave: 'fuente', label: 'Fuente' },
]

const WHATSAPP_NUMERO = '5491139580738'

function formatearPrecio(precio) {
  return precio.toLocaleString('es-AR')
}

function PanelCategoria({ categoria, seleccionado, onSeleccionar }) {
  const [expandido, setExpandido] = useState(false)
  const [opciones, setOpciones] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)
  const [yaCargo, setYaCargo] = useState(false)

  async function handleToggle() {
    const nuevoEstado = !expandido
    setExpandido(nuevoEstado)

    if (nuevoEstado && !yaCargo) {
      setCargando(true)
      setError(null)
      try {
        const res = await fetch(`/api/armado/opciones?categoria=${categoria.clave}`)
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Error al cargar opciones')

        // Defensa extra: por si alguna fuente devuelve el mismo producto repetido
        const vistos = new Set()
        const opcionesUnicas = data.opciones.filter((o) => {
          if (vistos.has(o.id)) return false
          vistos.add(o.id)
          return true
        })

        setOpciones(opcionesUnicas)
      } catch (err) {
        setError(err.message || 'No pudimos cargar las opciones.')
      } finally {
        setCargando(false)
        setYaCargo(true)
      }
    }
  }

  function elegir(opcion) {
    onSeleccionar(categoria.clave, opcion)
    setExpandido(false)
  }

  return (
    <div className="border border-line rounded-md bg-bg">
      <button
        onClick={handleToggle}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
      >
        <div>
          <span className="font-mono text-[11px] text-muted uppercase tracking-wide">
            {categoria.label}
          </span>
          <p className="font-display text-[15px] text-ink mt-0.5">
            {seleccionado ? seleccionado.nombre : 'Sin elegir'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {seleccionado && (
            <span className="font-mono text-[15px] text-ink">
              ${formatearPrecio(seleccionado.precio)}
            </span>
          )}
          <span className="text-muted text-[13px]">{expandido ? '▲' : '▼'}</span>
        </div>
      </button>

      {expandido && (
        <div className="border-t border-line px-5 py-4">
          {cargando && <p className="text-muted text-[13px]">Cargando opciones…</p>}
          {error && <p className="text-red-400 text-[13px]">{error}</p>}

          {!cargando && !error && opciones.length === 0 && yaCargo && (
            <p className="text-muted text-[13px]">No encontramos opciones para esta categoría todavía.</p>
          )}

          <div className="flex flex-col gap-2 max-h-[360px] overflow-y-auto">
            {opciones.map((opcion) => (
              <button
                key={opcion.id}
                onClick={() => elegir(opcion)}
                className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-md border text-left transition-colors ${
                  seleccionado?.id === opcion.id
                    ? 'border-blue bg-blue/5'
                    : 'border-line hover:border-blue/50'
                }`}
              >
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-muted uppercase tracking-wide">
                    {opcion.tienda}
                  </span>
                  <p className="text-[13px] text-ink truncate">{opcion.nombre}</p>
                </div>
                <span className="font-mono text-[14px] text-ink shrink-0">
                  ${formatearPrecio(opcion.precio)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function ArmadoPC() {
  const [seleccion, setSeleccion] = useState({})

  function handleSeleccionar(clave, opcion) {
    setSeleccion((prev) => ({ ...prev, [clave]: opcion }))
  }

  function handleQuitar(clave) {
    setSeleccion((prev) => {
      const copia = { ...prev }
      delete copia[clave]
      return copia
    })
  }

  const componentesElegidos = CATEGORIAS.map((cat) => ({ clave: cat.clave, item: seleccion[cat.clave] })).filter(
    (c) => c.item
  )
  const total = componentesElegidos.reduce((acc, c) => acc + c.item.precio, 0)
  const cantidadElegida = componentesElegidos.length

  function armarMensajeWhatsApp() {
    const lineas = CATEGORIAS.map((cat) => {
      const item = seleccion[cat.clave]
      return item
        ? `${cat.label}: ${item.nombre} - $${formatearPrecio(item.precio)} (${item.tienda})`
        : `${cat.label}: sin elegir`
    })
    const mensaje = `Hola! Armé esta PC en poltech.ar y quiero que me ayuden a armarla:\n\n${lineas.join(
      '\n'
    )}\n\nTotal estimado: $${formatearPrecio(total)}`
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`
  }

  return (
    <>
      <Header />
      <main className="max-w-[1120px] mx-auto px-7 py-12 pb-32">
        <section className="mb-10">
          <h1 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3">Armado de PC</h1>
          <p className="text-muted text-[15px] max-w-[560px]">
            Elegí cada componente de tu PC ideal, comparando precios de varias tiendas, y coordinamos
            el armado con vos.
          </p>
        </section>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Categorías */}
          <section className="flex-1 flex flex-col gap-3">
            {CATEGORIAS.map((cat) => (
              <PanelCategoria
                key={cat.clave}
                categoria={cat}
                seleccionado={seleccion[cat.clave]}
                onSeleccionar={handleSeleccionar}
              />
            ))}
          </section>

          {/* Resumen */}
          <aside className="lg:w-[300px] lg:sticky lg:top-24 h-fit">
            <div className="border border-line rounded-md bg-bg p-5">
              <h2 className="font-display font-semibold text-[15px] text-ink mb-4">Tu armado</h2>

              {cantidadElegida === 0 && (
                <p className="text-muted text-[13px] mb-4">
                  Todavía no elegiste ningún componente.
                </p>
              )}

              <ul className="flex flex-col gap-2 mb-4">
                {componentesElegidos.map(({ clave, item }) => (
                  <li key={item.id} className="flex items-center justify-between gap-2 text-[13px]">
                    <span className="text-muted truncate">{item.nombre}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-ink">${formatearPrecio(item.precio)}</span>
                      <button
                        onClick={() => handleQuitar(clave)}
                        className="text-muted hover:text-red-400 transition-colors"
                        aria-label="Quitar"
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-line pt-4 mb-4 flex items-center justify-between">
                <span className="font-display text-[14px] text-ink">Total estimado</span>
                <span className="font-mono text-[20px] text-ink">${formatearPrecio(total)}</span>
              </div>

              <a
                href={cantidadElegida > 0 ? armarMensajeWhatsApp() : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={cantidadElegida === 0}
                className={`block text-center border font-mono text-[12.5px] tracking-wide px-4 py-3 rounded-md transition-colors ${
                  cantidadElegida > 0
                    ? 'border-blue text-blue hover:bg-blue hover:text-[#081026]'
                    : 'border-line text-muted pointer-events-none opacity-40'
                }`}
              >
                Coordinar armado por WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </main>
    </>
  )
}