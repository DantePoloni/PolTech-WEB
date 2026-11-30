import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import { obtenerArmadosGuardados, eliminarArmadoGuardado } from '../utils/armadosGuardados'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

const WHATSAPP_NUMERO = '5491139580738'
const showArmado = import.meta.env.VITE_ENABLE_ARMADO === 'true'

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
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-[900px] mx-auto px-6 py-10 pb-24">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-inkdark">
            Mis Armados Guardados
          </h1>
          <Link
            to={showArmado ? '/armado-pc' : '/'}
            className="font-mono text-xs text-navy hover:border-cyanbrand bg-ice px-3.5 py-2 rounded-lg border border-hairline transition-colors no-underline font-semibold"
          >
            {showArmado ? '‹ Volver al armador' : '‹ Volver al inicio'}
          </Link>
        </div>

        <div className="mb-6 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 font-mono text-xs leading-relaxed">
          ⚠️ Atención: estos armados se guardan en las cookies de tu navegador. Si las borrás (o usás otro navegador/dispositivo), vas a perder esta lista.
        </div>

        {cargado && armados.length === 0 && (
          <div className="bg-ice border border-hairline rounded-2xl p-10 text-center">
            <p className="text-slateink text-sm">
              Todavía no guardaste ningún armado. Armá una PC y tocá "Guardar armado" para verla acá.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-4">
          {armados.map((armado) => (
            <div key={armado.id} className="bg-ice border border-hairline rounded-2xl p-5">
              <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-hairline">
                <div>
                  <h2 className="font-display text-base font-bold text-inkdark">{armado.nombre}</h2>
                  <span className="font-mono text-[11px] text-slateink">
                    {new Date(armado.fecha).toLocaleString('es-AR')}
                  </span>
                </div>
                <div className="font-display font-bold text-xl text-navy">
                  ${formatearPrecio(armado.total)}
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 mb-5">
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
                    <li key={clave} className="text-xs font-mono text-slateink flex gap-2">
                      <span className="text-inkdark font-semibold shrink-0">{label}:</span>
                      <span className="truncate">{texto}</span>
                    </li>
                  )
                })}
              </ul>

              <div className="flex gap-3 flex-wrap">
                <a
                  href={armarMensajeWhatsApp(armado)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs px-4 py-2 rounded-lg bg-navy text-white hover:bg-[#0B172A] font-semibold transition-colors no-underline"
                >
                  <WhatsAppIcon />
                  <span>Pedir por WhatsApp</span>
                </a>
                <button
                  onClick={() => handleEliminar(armado.id)}
                  className="font-mono text-xs px-4 py-2 rounded-lg bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 font-semibold transition-colors"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
