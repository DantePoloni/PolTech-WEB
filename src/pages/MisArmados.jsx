import { useState, useEffect } from 'react'
import Header from '../components/Header.jsx'
import { obtenerArmadosGuardados, eliminarArmadoGuardado } from '../utils/armadosGuardados'

const WHATSAPP_NUMERO = '5491139580738'

const ETIQUETAS = {
  procesador: 'Procesador',
  motherboard: 'Motherboard',
  ram: 'Memoria RAM',
  almacenamiento: 'Almacenamiento',
  placaDeVideo: 'Placa de Video',
  gabinete: 'Gabinete',
  fuente: 'Fuente',
}

function formatearPrecio(precio) {
  return typeof precio === 'number' ? precio.toLocaleString('es-AR') : '0'
}

function armarMensajeWhatsApp(armado) {
  const lineas = Object.entries(ETIQUETAS).map(([clave, label]) => {
    const valor = armado.componentes?.[clave]
    if (Array.isArray(valor)) {
      if (valor.length === 0) return `${label}: Sin elegir`
      return `${label}: ${valor.map((v) => `${v.nombre} ($${formatearPrecio(v.precio)})`).join(' + ')}`
    }
    return valor ? `${label}: ${valor.nombre} - $${formatearPrecio(valor.precio)}` : `${label}: Sin elegir`
  })
  const mensaje = `Hola! Quiero retomar este armado que guardé en PolTech:\n\n${lineas.join(
    '\n'
  )}\n\nTotal estimado: $${formatearPrecio(armado.total)}`
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`
}

export default function MisArmados() {
  const [armados, setArmados] = useState([])
  const [cargado, setCargado] = useState(false)

  useEffect(() => {
    setArmados(obtenerArmadosGuardados())
    setCargado(true)
  }, [])

  const handleEliminar = (id) => {
    const restantes = eliminarArmadoGuardado(id)
    setArmados(restantes)
  }

  return (
    <>
      <Header />

      <main className="max-w-[900px] mx-auto px-6 py-8 pb-24">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-2xl font-bold text-ink">Mis Armados Guardados</h1>
          <a
            href="/armado-pc"
            className="font-mono text-xs text-blue hover:underline bg-blue/10 px-3 py-1.5 rounded-lg border border-blue/30"
          >
            ‹ Volver al armador
          </a>
        </div>

        <div className="mb-6 p-3.5 bg-amber-950/40 border border-amber-600/50 rounded-xl text-amber-300 font-mono text-xs">
          ⚠️ Atención: estos armados se guardan en las cookies de tu navegador. Si las borrás (o usás otro navegador/dispositivo), vas a perder esta lista.
        </div>

        {cargado && armados.length === 0 && (
          <div className="bg-[#09090b] border border-line rounded-xl p-10 text-center">
            <p className="text-muted text-sm">
              Todavía no guardaste ningún armado. Armá una PC y tocá "Guardar armado" para verla acá.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-4">
          {armados.map((armado) => (
            <div key={armado.id} className="bg-[#09090b] border border-line rounded-xl p-5">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-line">
                <div>
                  <h2 className="font-display text-base font-semibold text-ink">{armado.nombre}</h2>
                  <span className="font-mono text-[11px] text-muted">
                    {new Date(armado.fecha).toLocaleString('es-AR')}
                  </span>
                </div>
                <div className="font-display font-bold text-xl text-ok">${formatearPrecio(armado.total)}</div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 mb-4">
                {Object.entries(ETIQUETAS).map(([clave, label]) => {
                  const valor = armado.componentes?.[clave]
                  const texto = Array.isArray(valor)
                    ? valor.length > 0
                      ? valor.map((v) => v.nombre).join(' + ')
                      : 'Sin elegir'
                    : valor
                    ? valor.nombre
                    : 'Sin elegir'

                  return (
                    <li key={clave} className="text-xs font-mono text-muted flex gap-2">
                      <span className="text-ink/70 shrink-0">{label}:</span>
                      <span className="truncate">{texto}</span>
                    </li>
                  )
                })}
              </ul>

              <div className="flex gap-3">
                <a
                  href={armarMensajeWhatsApp(armado)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs px-3 py-1.5 rounded-lg bg-ok text-black hover:bg-ok/90 font-semibold"
                >
                  Pedir por WhatsApp
                </a>
                <button
                  onClick={() => handleEliminar(armado.id)}
                  className="font-mono text-xs px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 font-semibold"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}