// src/pages/ArmadoPC.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import { ejecutarAutoArmador } from '../utils/autoArmadorEngine'
import { guardarArmadoActual } from '../utils/armadosGuardados'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

const WHATSAPP_NUMERO = '5491139580738'

const ICONOS = {
  procesador: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" /></svg>),
  motherboard: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 7h4v4H7zM15 7h2M15 11h2M7 15h10M7 18h6" /></svg>),
  ram: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><path d="M2 8h20v8H2zM6 16v2M10 16v2M14 16v2M18 16v2M6 8V6M18 8V6" /></svg>),
  almacenamiento: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="7" cy="12" r="1" /><path d="M11 12h6" /></svg>),
  placaDeVideo: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="2" y="5" width="20" height="11" rx="2" /><circle cx="8" cy="10.5" r="2.5" /><circle cx="16" cy="10.5" r="2.5" /><path d="M6 16v3M18 16v3" /></svg>),
  gabinete: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" /><circle cx="12" cy="6" r="1.5" /><path d="M8 12h8M8 16h8" /></svg>),
  fuente: (<svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 10h4M7 14h2M15 10l2 4" /></svg>),
}

const CATEGORIAS = [
  { clave: 'procesador', label: 'Procesador' },
  { clave: 'motherboard', label: 'Motherboard' },
  { clave: 'ram', label: 'Memoria RAM' },
  { clave: 'almacenamiento', label: 'Almacenamiento' },
  { clave: 'placaDeVideo', label: 'Placa de Video' },
  { clave: 'gabinete', label: 'Gabinete' },
  { clave: 'fuente', label: 'Fuente' },
]

const VARIANTES_USO = {
  trabajo: [
    { id: 'trabajo-oficina', label: 'Documentos / Oficina' },
    { id: 'trabajo-pesados', label: 'Programas Pesados (AutoCAD, Premiere)' },
    { id: 'trabajo-empresarial', label: 'Software Empresarial (ERP, CRM)' },
    { id: 'trabajo-profesional', label: 'Trabajo Profesional Exigente' },
    { id: 'trabajo-mixto', label: 'Trabajo Mixto' },
  ],
  estudio: [
    { id: 'estudio-basico', label: 'Estudio Básico (Navegador, PDFs)' },
    { id: 'estudio-avanzado', label: 'Estudio Avanzado (Multitarea)' },
    { id: 'estudio-tecnico', label: 'Estudio Técnico (Programación, VMs)' },
    { id: 'estudio-profesional', label: 'Estudio Profesional (Software exigente)' },
  ],
  gaming: [
    { id: 'gaming-esports', label: 'eSports (Valorant, CS2, LoL)' },
    { id: 'gaming-fhd', label: 'Full HD 1080p Calidad Alta' },
    { id: 'gaming-aaa', label: 'Juegos AAA Exigentes' },
    { id: 'gaming-competitivo', label: 'Competitivo (FPS Altos)' },
    { id: 'gaming-1440p', label: '1440p / 2K' },
    { id: 'gaming-4k', label: '4K Ultra' },
    { id: 'gaming-streaming', label: 'Gaming + Streaming' },
  ]
}

function formatearPrecio(precio) {
  return typeof precio === 'number' ? precio.toLocaleString('es-AR') : '0'
}

function esPendriveOMemoriaUSB(nombre = '') {
  const norm = (nombre || '').toUpperCase()
  const esDiscoReal = /(SSD|HDD|NVME|M.2|DISCO\s*(R[IÍ]GIDO|S[OÓ]LIDO)|SATA\s*(2.5|3.5))/.test(norm)
  if (esDiscoReal) return false
  const esPendrive = /(PENDRIVE|PEN\sDRIVE|MEMORIA\sUSB|USB\sFLASH|FLASH\sDRIVE|DATATRAVELER|CRUZER|JETFLASH|LAPIZ\s*(DE\s*)?MEMORIA|MEMORIA\s*FLASH)/.test(norm)
  return esPendrive
}

function extraerEspecificaciones(nombre = '') {
  const norm = (nombre || '').toUpperCase()
  let socket = null

  if (norm.includes('AM5') || norm.includes('SOCKET AM5')) socket = 'AM5'
  else if (norm.includes('AM4') || norm.includes('SOCKET AM4')) socket = 'AM4'
  else if (norm.includes('LGA1851')) socket = 'LGA1851'
  else if (norm.includes('LGA1700')) socket = 'LGA1700'
  else if (norm.includes('LGA1200')) socket = 'LGA1200'
  else if (norm.includes('LGA1151')) socket = 'LGA1151'

  if (!socket) {
    const ryzenMatch = norm.match(/RYZEN\s+[3579]\s+(\d{4})/)
    if (ryzenMatch) {
      const primerDigito = parseInt(ryzenMatch[1].charAt(0))
      socket = primerDigito >= 7 ? 'AM5' : 'AM4'
    } else if (norm.includes('ATHLON')) {
      socket = 'AM4'
    } else if (norm.includes('ULTRA')) {
      socket = 'LGA1851'
    } else {
      const intelMatch = norm.match(/I[3579][\s-]*(\d{2})\d{3}/)
      if (intelMatch) {
        const generacion = parseInt(intelMatch[1])
        if (generacion === 10 || generacion === 11) socket = 'LGA1200'
        else if (generacion >= 12 && generacion <= 14) socket = 'LGA1700'
      } else if (norm.includes('PENTIUM') || norm.includes('CELERON')) {
        const pentiumMatch = norm.match(/G(\d{4})/)
        if (pentiumMatch) {
          const modelo = parseInt(pentiumMatch[1])
          socket = modelo >= 7000 ? 'LGA1700' : 'LGA1200'
        }
      }
    }
  }

  if (!socket) {
    if (norm.includes('A320') || norm.includes('A420') || norm.includes('A520') || norm.includes('B350') || norm.includes('B450') || norm.includes('B550') || norm.includes('X370') || norm.includes('X470') || norm.includes('X570')) socket = 'AM4'
    else if (norm.includes('A620') || norm.includes('B650') || norm.includes('B840') || norm.includes('B850') || norm.includes('X670') || norm.includes('X870')) socket = 'AM5'
    else if (norm.includes('H610') || norm.includes('H670') || norm.includes('B660') || norm.includes('B760') || norm.includes('Z690') || norm.includes('Z790') || norm.includes('H770') || norm.includes('W680')) socket = 'LGA1700'
    else if (norm.includes('H410') || norm.includes('H470') || norm.includes('H510') || norm.includes('B460') || norm.includes('B560') || norm.includes('Z490') || norm.includes('Z590')) socket = 'LGA1200'
  }

  let ramType = null
  if (/\bDDR5\b/.test(norm) || /\bD5\b/.test(norm)) ramType = 'DDR5'
  else if (/\bDDR4\b/.test(norm) || /\bD4\b/.test(norm)) ramType = 'DDR4'

  if (!ramType) {
    if (socket === 'AM5') ramType = 'DDR5'
    if (socket === 'AM4' || socket === 'LGA1200') ramType = 'DDR4'
  }

  let ramSlots = 4, m2Slots = 2, sataSlots = 4
  if (norm.includes('H610') || norm.includes('A320') || norm.includes('A520') || norm.includes('A620') || norm.includes('ITX') || norm.includes('2X DDR') || norm.includes('2 SLOTS') || norm.includes('2DIMM')) {
    ramSlots = 2; m2Slots = 1
  }

  let esM2 = norm.includes('M.2') || norm.includes('NVME') || norm.includes('2280')
  let esSata = norm.includes('SATA') || norm.includes('2.5') || norm.includes('3.5') || norm.includes('HDD') || norm.includes('RIGIDO') || (!esM2 && (norm.includes('SSD') || norm.includes('DISCO')))

  let formato = 'ATX'
  if (norm.includes('MINI-ITX') || norm.includes('ITX')) formato = 'ITX'
  else if (norm.includes('MICRO-ATX') || norm.includes('MATX') || norm.includes('M-ATX') || norm.includes('H610') || norm.includes('A520') || norm.includes('B660M') || norm.includes('B760M') || norm.includes('B550M') || norm.includes('B650M')) formato = 'MICRO-ATX'

  let wattsFuente = 0
  const matchWatts = norm.match(/(\d{3,4})\s*W/)
  if (matchWatts) wattsFuente = parseInt(matchWatts[1], 10)

  let wattsGpuRequeridos = 450
  if (norm.includes('4090') || norm.includes('3090') || norm.includes('7900 XTX')) wattsGpuRequeridos = 850
  else if (norm.includes('4080') || norm.includes('3080') || norm.includes('7900 XT')) wattsGpuRequeridos = 750
  else if (norm.includes('4070') || norm.includes('3070') || norm.includes('6800') || norm.includes('7800')) wattsGpuRequeridos = 650
  else if (norm.includes('4060') || norm.includes('3060') || norm.includes('6700') || norm.includes('7600')) wattsGpuRequeridos = 550

  const tieneGraficosIntegrados = norm.includes('3000G') || norm.includes('5600G') || norm.includes('5700G') || norm.includes('4600G') || norm.includes('3200G') || norm.includes('VEGA') || norm.includes('UHD') || (!norm.endsWith('F') && !norm.includes(' KF') && (norm.includes('I3') || norm.includes('I5') || norm.includes('I7') || norm.includes('I9')))

  return { socket, ramType, ramSlots, m2Slots, sataSlots, esM2, esSata, formato, wattsFuente, wattsGpuRequeridos, tieneGraficosIntegrados }
}

function obtenerTresDetalles(prod, categoriaClave) {
  const nombre = prod?.nombre || ''
  const norm = nombre.toUpperCase()
  const specs = extraerEspecificaciones(nombre)
  switch (categoriaClave) {
    case 'procesador': {
      const matchFreq = norm.match(/(\d+[.,]?\d*)\s*(GHZ|MHZ)/)
      let freq = matchFreq ? `${matchFreq[1]} ${matchFreq[2]}` : null
      if (!freq) {
        if (norm.includes('3000G')) freq = '3.5 GHz'
        else if (norm.includes('5600G')) freq = '3.9 GHz'
        else if (norm.includes('5600X')) freq = '3.7 GHz'
        else if (norm.includes('12400')) freq = '2.5 GHz'
        else if (norm.includes('13400')) freq = '2.5 GHz'
        else freq = '3.6 GHz Base'
      }
      let graficos = 'Sin Gráficos Integrados'
      if (norm.includes('3000G')) graficos = 'Radeon Vega 3'
      else if (norm.includes('5600G') || norm.includes('5700G')) graficos = 'Radeon Vega 7'
      else if (norm.includes('4600G') || norm.includes('3200G')) graficos = 'Radeon Vega 6'
      else if (norm.includes('VEGA 8')) graficos = 'Radeon Vega 8'
      else if (norm.includes('UHD 770')) graficos = 'Intel UHD Graphics 770'
      else if (norm.includes('UHD 730')) graficos = 'Intel UHD Graphics 730'
      else if (norm.includes('UHD 630')) graficos = 'Intel UHD Graphics 630'
      else if (!norm.endsWith('F') && !norm.includes(' KF') && !norm.includes(' X3D') && (norm.includes('I3') || norm.includes('I5') || norm.includes('I7') || norm.includes('I9'))) graficos = 'Intel UHD Graphics'
      else if (norm.includes('G ') || norm.endsWith('G')) graficos = 'Radeon Graphics'
      return [`Socket: ${specs.socket || 'No detectado'}`, `Frecuencia: ${freq}`, `Gráficos: ${graficos}`]
    }
    case 'motherboard': {
      return [
        `Socket: ${specs.socket || 'No especificado'}`,
        `Formato: ${specs.formato}`,
        `Memorias: ${specs.ramType || 'DDR4'} (${specs.ramSlots} Slots) | M.2: ${specs.m2Slots}x | SATA: ${specs.sataSlots}x`
      ]
    }
    case 'ram': {
      const matchGb = norm.match(/(\d+)\s*GB/); const gb = matchGb ? `${matchGb[1]}GB` : 'Capacidad Estándar'
      const matchMhz = norm.match(/(\d{4})\s*MHZ/); const mhz = matchMhz ? `${matchMhz[1]} MHz` : ''
      return [`Capacidad: ${gb}`, `Tipo: ${specs.ramType || 'DDR4'}`, `Velocidad: ${mhz || '3200 MHz'}`]
    }
    case 'almacenamiento': {
      const tipo = specs.esM2 ? 'M.2 NVMe PCIe' : 'SATA 2.5" / 3.5"'
      const matchCap = norm.match(/(\d+)\s*(TB|GB)/); const cap = matchCap ? `${matchCap[1]} ${matchCap[2]}` : 'Capacidad Alta'
      return [`Tipo: ${tipo}`, `Capacidad: ${cap}`, `Interfaz: ${specs.esM2 ? 'Puerto M.2 Dedicated' : 'Puerto SATA III'}`]
    }
    case 'placaDeVideo': {
      const matchVram = norm.match(/(\d+)\s*GB/); const vram = matchVram ? `${matchVram[1]} GB VRAM` : 'Memoria Dedicada'
      return [`VRAM: ${vram}`, `Fuente Sugerida: ${specs.wattsGpuRequeridos}W Mínimo`, `Conexión: PCI-Express x16`]
    }
    case 'fuente': {
      const watts = specs.wattsFuente ? `${specs.wattsFuente}W Reales` : 'Potencia Certificada'
      const cert = norm.includes('GOLD') ? '80 Plus Gold' : norm.includes('BRONZE') ? '80 Plus Bronze' : '80 Plus Standard'
      return [`Potencia: ${watts}`, `Certificación: ${cert}`, `Formato: ATX Estándar`]
    }
    case 'gabinete': {
      const ventana = norm.includes('VIDRIO') || norm.includes('TEMPERED') ? 'Vidrio Templado' : 'Acrílico / Metálico'
      return [`Soporte Mother: ${specs.formato} / Micro-ATX`, `Panel Lateral: ${ventana}`, `Soporte Fuente: ATX Inferior`]
    }
    default: return []
  }
}

function evaluarCompatibilidad(producto, categoriaClave, seleccionados) {
  if (!producto) return 'compatible'
  const specsCand = extraerEspecificaciones(producto.nombre || '')
  if (categoriaClave === 'motherboard' && seleccionados.procesador) {
    const specsCpu = extraerEspecificaciones(seleccionados.procesador.nombre || '')
    if (specsCpu.socket && specsCand.socket) return specsCpu.socket === specsCand.socket ? 'compatible' : 'incompatible'
  }
  if (categoriaClave === 'procesador' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre || '')
    if (specsMb.socket && specsCand.socket) return specsMb.socket === specsCand.socket ? 'compatible' : 'incompatible'
  }
  if (categoriaClave === 'ram' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre || '')
    if (specsMb.ramType && specsCand.ramType) return specsMb.ramType === specsCand.ramType ? 'compatible' : 'incompatible'
  }
  if (categoriaClave === 'placaDeVideo' && seleccionados.fuente) {
    const specsFuente = extraerEspecificaciones(seleccionados.fuente.nombre || '')
    if (specsFuente.wattsFuente > 0 && specsFuente.wattsFuente < specsCand.wattsGpuRequeridos) return 'incompatible'
  }
  if (categoriaClave === 'fuente' && seleccionados.placaDeVideo) {
    const specsGpu = extraerEspecificaciones(seleccionados.placaDeVideo.nombre || '')
    if (specsCand.wattsFuente > 0 && specsCand.wattsFuente < specsGpu.wattsGpuRequeridos) return 'incompatible'
  }
  if (categoriaClave === 'gabinete' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre || '')
    if (specsMb.formato === 'ATX' && specsCand.formato === 'ITX') return 'incompatible'
  }
  return 'compatible'
}

export default function ArmadoPC() {
  const [pasoWizard, setPasoWizard] = useState(0)
  const [usoSeleccionado, setUsoSeleccionado] = useState(null)
  const [varianteSeleccionada, setVarianteSeleccionada] = useState(null)
  const [presupuesto, setPresupuesto] = useState(1500000)
  const [permiteExcederPresupuesto, setPermiteExcederPresupuesto] = useState(null)
  const [montoExceso, setMontoExceso] = useState(0)
  const [errorAlerta, setErrorAlerta] = useState(null)
  const [armando, setArmando] = useState(false)
  const [mensajeProgreso, setMensajeProgreso] = useState('')
  const [historialProgreso, setHistorialProgreso] = useState([])
  const [armadoGuardadoFeedback, setArmadoGuardadoFeedback] = useState('')
  const [categoriaActiva, setCategoriaActiva] = useState('procesador')
  const [seleccion, setSeleccion] = useState({ ram: [], almacenamiento: [] })
  const [cacheOpciones, setCacheOpciones] = useState({})
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function cargarOpciones() {
      if (cacheOpciones[categoriaActiva]) return
      setCargando(true)
      setError(null)
      try {
        const res = await fetch(`/api/armado/opciones?categoria=${categoriaActiva}`)
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Error al cargar opciones')
        const vistos = new Set()
        const opcionesUnicas = (data.opciones || []).filter((o) => {
          if (!o || !o.id) return false
          if (vistos.has(o.id)) return false
          vistos.add(o.id)
          return true
        })
        const opcionesFiltradas = categoriaActiva === 'almacenamiento' ? opcionesUnicas.filter((o) => !esPendriveOMemoriaUSB(o.nombre || '')) : opcionesUnicas
        setCacheOpciones((prev) => ({ ...prev, [categoriaActiva]: opcionesFiltradas }))
      } catch (err) {
        setError(err.message || 'No pudimos cargar los productos.')
      } finally {
        setCargando(false)
      }
    }
    cargarOpciones()
  }, [categoriaActiva])

  const cargarTodasLasCategorias = async () => {
    setCargando(true)
    const nuevoCache = { ...cacheOpciones }
    for (const cat of CATEGORIAS) {
      if (!nuevoCache[cat.clave]) {
        try {
          const res = await fetch(`/api/armado/opciones?categoria=${cat.clave}`)
          const data = await res.json()
          if (res.ok) {
            const vistos = new Set()
            const opcionesUnicas = (data.opciones || []).filter((o) => { if (!o || !o.id || vistos.has(o.id)) return false; vistos.add(o.id); return true })
            nuevoCache[cat.clave] = cat.clave === 'almacenamiento' ? opcionesUnicas.filter((o) => !esPendriveOMemoriaUSB(o.nombre || '')) : opcionesUnicas
          }
        } catch (e) { console.error(e) }
      }
    }
    setCacheOpciones(nuevoCache)
    setCargando(false)
    return nuevoCache
  }

  const armarAutoPC = async () => {
    setErrorAlerta(null)
    setHistorialProgreso([])
    setArmando(true)
    setMensajeProgreso('Cargando catálogo de productos...')
    try {
      const dataCompleta = await cargarTodasLasCategorias()
      const resultado = await ejecutarAutoArmador({
        dataCompleta, uso: usoSeleccionado, variante: varianteSeleccionada, presupuesto: Number(presupuesto),
        permiteExceder: permiteExcederPresupuesto === true, montoExceso: Number(montoExceso) || 0,
        onProgreso: (mensaje) => { setMensajeProgreso(mensaje); setHistorialProgreso((prev) => [...prev, mensaje]) },
      })
      if (resultado.exito) { setSeleccion(resultado.combo); setPasoWizard(null) }
      else { setErrorAlerta(resultado.mensajeError) }
    } finally { setArmando(false); setMensajeProgreso('') }
  }

  const specsMother = seleccion.motherboard ? extraerEspecificaciones(seleccion.motherboard.nombre || '') : { ramSlots: 4, m2Slots: 2, sataSlots: 4 }
  const ramsSeleccionadas = seleccion.ram || []
  const limiteRamAlcanzado = ramsSeleccionadas.length >= specsMother.ramSlots
  const discosSeleccionados = seleccion.almacenamiento || []
  const m2Usados = discosSeleccionados.filter(d => extraerEspecificaciones(d?.nombre || '').esM2).length
  const sataUsados = discosSeleccionados.filter(d => extraerEspecificaciones(d?.nombre || '').esSata).length

  const agregarRam = (prod) => { if (limiteRamAlcanzado) return; setSeleccion((prev) => ({ ...prev, ram: [...(prev.ram || []), prod] })) }
  const quitarRam = (prodId) => { setSeleccion((prev) => { const rams = prev.ram || []; const idx = rams.findLastIndex((r) => r.id === prodId); if (idx === -1) return prev; const copia = [...rams]; copia.splice(idx, 1); return { ...prev, ram: copia } }) }
  const agregarAlmacenamiento = (prod) => { const specs = extraerEspecificaciones(prod?.nombre || ''); if (specs.esM2 && m2Usados >= specsMother.m2Slots) return; if (specs.esSata && sataUsados >= specsMother.sataSlots) return; setSeleccion((prev) => ({ ...prev, almacenamiento: [...(prev.almacenamiento || []), prod] })) }
  const quitarAlmacenamiento = (prodId) => { setSeleccion((prev) => { const discos = prev.almacenamiento || []; const idx = discos.findLastIndex((d) => d.id === prodId); if (idx === -1) return prev; const copia = [...discos]; copia.splice(idx, 1); return { ...prev, almacenamiento: copia } }) }

  const seleccionarProductoUnico = (prod) => { setSeleccion((prev) => { if (prev[categoriaActiva]?.id === prod.id) { const copia = { ...prev }; delete copia[categoriaActiva]; return copia } return { ...prev, [categoriaActiva]: prod } }) }
  const limpiarCategoria = (e, clave) => { e.stopPropagation(); setSeleccion((prev) => { const copia = { ...prev }; if (clave === 'ram') copia.ram = []; else if (clave === 'almacenamiento') copia.almacenamiento = []; else delete copia[clave]; return copia }) }

  const total = CATEGORIAS.reduce((acc, cat) => {
    if (cat.clave === 'ram') return acc + (seleccion.ram || []).reduce((s, r) => s + (r.precio || 0), 0)
    if (cat.clave === 'almacenamiento') return acc + (seleccion.almacenamiento || []).reduce((s, d) => s + (d.precio || 0), 0)
    return acc + (seleccion[cat.clave]?.precio || 0)
  }, 0)

  function armarMensajeWhatsApp() {
    const lineas = CATEGORIAS.map((cat) => {
      if (cat.clave === 'ram') {
        const rams = seleccion.ram || []
        if (rams.length === 0) return `${cat.label}: Sin elegir`
        return `${cat.label}: ${rams.map((r) => `${r.nombre} ($${formatearPrecio(r.precio)})`).join(' + ')}`
      }
      if (cat.clave === 'almacenamiento') {
        const discos = seleccion.almacenamiento || []
        if (discos.length === 0) return `${cat.label}: Sin elegir`
        return `${cat.label}: ${discos.map((d) => `${d.nombre} ($${formatearPrecio(d.precio)})`).join(' + ')}`
      }
      const item = seleccion[cat.clave]
      return item ? `${cat.label}: ${item.nombre} - $${formatearPrecio(item.precio)} (${item.tienda || 'Stock'})` : `${cat.label}: Sin elegir`
    })
    const mensaje = `Hola! Armé esta PC en PolTech y quiero coordinar la compra:\n\n${lineas.join('\n')}\n\nTotal estimado: $${formatearPrecio(total)}`
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`
  }

  const handleGuardarArmado = () => { if (total === 0) return; guardarArmadoActual(seleccion, total); setArmadoGuardadoFeedback('✅ ¡Guardado!'); setTimeout(() => setArmadoGuardadoFeedback(''), 2000) }

  const opcionesActuales = cacheOpciones[categoriaActiva] || []
  const opcionesOrdenadas = [...opcionesActuales].sort((a, b) => {
    const esRam = categoriaActiva === 'ram'; const esAlm = categoriaActiva === 'almacenamiento'
    const elegA = esRam ? (seleccion.ram || []).some((r) => r.id === a.id) : esAlm ? (seleccion.almacenamiento || []).some((d) => d.id === a.id) : seleccion[categoriaActiva]?.id === a.id
    const elegB = esRam ? (seleccion.ram || []).some((r) => r.id === b.id) : esAlm ? (seleccion.almacenamiento || []).some((d) => d.id === b.id) : seleccion[categoriaActiva]?.id === b.id
    if (elegA && !elegB) return -1; if (!elegA && elegB) return 1
    const compA = evaluarCompatibilidad(a, categoriaActiva, seleccion); const compB = evaluarCompatibilidad(b, categoriaActiva, seleccion)
    const prioridad = { compatible: 1, incompatible: 2 }
    return prioridad[compA] - prioridad[compB]
  })

  return (
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <div className="relative z-[60]"><Header /></div>

      {pasoWizard !== null && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-hairline rounded-2xl max-w-xl w-full p-6 text-inkdark shadow-2xl relative">
            {pasoWizard === 0 && (
              <div>
                <h2 className="text-2xl font-bold font-display text-center text-inkdark mb-2">
                  ¿Cómo deseas armar tu PC?
                </h2>
                <p className="text-slateink text-xs text-center mb-6">
                  Selecciona la modalidad que mejor se adapte a ti.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => setPasoWizard(1)}
                    className="flex flex-col text-left p-5 bg-ice border border-cyanbrand rounded-xl hover:shadow-md transition-all group"
                  >
                    <span className="font-bold text-navy text-base mb-1 group-hover:underline">
                      OPCIÓN A: Auto-armado de PC
                    </span>
                    <span className="text-xs text-slateink leading-relaxed">
                      Eliges para qué la quieres, un presupuesto general y automáticamente se arma la PC ideal y compatible.
                    </span>
                  </button>
                  <button
                    onClick={() => setPasoWizard(null)}
                    className="flex flex-col text-left p-5 bg-white border border-hairline rounded-xl hover:border-navy/40 transition-all group"
                  >
                    <span className="font-bold text-inkdark text-base mb-1 group-hover:underline">
                      OPCIÓN B: Armado de cero
                    </span>
                    <span className="text-xs text-slateink leading-relaxed">
                      Eliges tú los componentes uno a uno con nuestro sistema con validación de compatibilidad.
                    </span>
                  </button>
                </div>
              </div>
            )}

            {pasoWizard === 1 && (
              <div>
                <h2 className="text-xl font-bold font-display text-center text-inkdark mb-2">
                  ¿Para qué la vas a usar?
                </h2>
                <p className="text-slateink text-xs text-center mb-6">
                  Selecciona el uso principal del equipo.
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    { key: 'trabajo', title: 'Opción A: Trabajo' },
                    { key: 'estudio', title: 'Opción B: Estudio' },
                    { key: 'gaming', title: 'Opción C: Gaming' },
                  ].map((u) => (
                    <button
                      key={u.key}
                      onClick={() => { setUsoSeleccionado(u.key); setVarianteSeleccionada(null); setPasoWizard(2) }}
                      className="p-4 bg-ice border border-hairline rounded-xl hover:border-cyanbrand hover:bg-white transition-all font-semibold text-left text-inkdark"
                    >
                      {u.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {pasoWizard === 2 && (
              <div>
                <h2 className="text-xl font-bold font-display text-center text-inkdark mb-2">
                  Selecciona el perfil específico
                </h2>
                <p className="text-slateink text-xs text-center mb-6">
                  Elegí la opción que mejor describe tu uso.
                </p>
                <div className="flex flex-col gap-2.5 mb-6">
                  {(VARIANTES_USO[usoSeleccionado] || []).map((variante) => (
                    <button
                      key={variante.id}
                      onClick={() => { setVarianteSeleccionada(variante.id); setPasoWizard(3) }}
                      className={`p-3 text-left rounded-lg border transition-all font-medium text-xs ${
                        varianteSeleccionada === variante.id
                          ? 'bg-white border-cyanbrand text-inkdark shadow-sm'
                          : 'bg-ice border-hairline text-inkdark hover:border-cyanbrand'
                      }`}
                    >
                      {variante.label}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3 justify-end">
                  <button
                    onClick={() => setPasoWizard(1)}
                    className="px-4 py-2 border border-hairline bg-white rounded-lg text-xs font-mono text-slateink hover:text-inkdark"
                  >
                    Atrás
                  </button>
                </div>
              </div>
            )}

            {pasoWizard === 3 && (
              <div>
                <h2 className="text-xl font-bold font-display text-center text-inkdark mb-2">
                  Ingresa tu Presupuesto
                </h2>
                <p className="text-slateink text-xs text-center mb-6">
                  Buscaremos los componentes más baratos e idóneos.
                </p>
                {errorAlerta && (
                  <div className="mb-4 p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-800 font-mono text-xs text-center">
                    ⚠️ {errorAlerta}
                  </div>
                )}
                <div className="space-y-6 mb-6">
                  <div>
                    <div className="flex justify-between font-mono text-xs mb-2">
                      <span className="text-slateink">Deslizar Presupuesto:</span>
                      <span className="text-navy font-bold">${formatearPrecio(Number(presupuesto))} ARS</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10000000"
                      step="50000"
                      value={presupuesto}
                      onChange={(e) => setPresupuesto(Number(e.target.value))}
                      className="w-full accent-cyanbrand bg-hairline h-2 rounded-lg cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-slateink mb-2">
                      O ingresalo manualmente (ARS):
                    </label>
                    <input
                      type="number"
                      value={presupuesto}
                      onChange={(e) => setPresupuesto(Number(e.target.value))}
                      className="w-full bg-white border border-hairline rounded-lg p-2.5 font-mono text-sm text-inkdark focus:border-cyanbrand outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-slateink mb-2">
                      ¿Se puede exceder este límite de presupuesto?
                    </label>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setPermiteExcederPresupuesto(true)}
                        className={`flex-1 px-4 py-2 rounded-lg text-xs font-mono font-bold border transition-colors ${
                          permiteExcederPresupuesto === true
                            ? 'bg-navy text-white border-navy'
                            : 'bg-ice text-slateink border-hairline hover:text-inkdark'
                        }`}
                      >
                        Sí
                      </button>
                      <button
                        type="button"
                        onClick={() => { setPermiteExcederPresupuesto(false); setMontoExceso(0) }}
                        className={`flex-1 px-4 py-2 rounded-lg text-xs font-mono font-bold border transition-colors ${
                          permiteExcederPresupuesto === false
                            ? 'bg-navy text-white border-navy'
                            : 'bg-ice text-slateink border-hairline hover:text-inkdark'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                  {permiteExcederPresupuesto === true && (
                    <div>
                      <label className="block font-mono text-xs text-slateink mb-2">
                        ¿Cuánto más se puede exceder? (ARS)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={montoExceso}
                        onChange={(e) => setMontoExceso(Number(e.target.value))}
                        className="w-full bg-white border border-hairline rounded-lg p-2.5 font-mono text-sm text-inkdark focus:border-cyanbrand outline-none"
                        placeholder="Ej: 100000"
                      />
                    </div>
                  )}
                </div>
                <div className="flex gap-3 justify-end">
                  <button
                    onClick={() => setPasoWizard(2)}
                    disabled={armando}
                    className="px-4 py-2 border border-hairline bg-white rounded-lg text-xs font-mono text-slateink hover:text-inkdark disabled:opacity-40"
                  >
                    Atrás
                  </button>
                  <button
                    onClick={armarAutoPC}
                    disabled={armando || cargando}
                    className="px-5 py-2.5 bg-navy text-white rounded-lg text-xs font-mono font-bold hover:bg-[#0B172A] disabled:opacity-50 min-w-[200px]"
                  >
                    {armando ? (mensajeProgreso || 'Buscando componentes...') : 'Generar PC Ideal'}
                  </button>
                </div>
                {armando && historialProgreso.length > 0 && (
                  <div className="mt-4 max-h-40 overflow-y-auto flex flex-col-reverse gap-1.5 pr-1">
                    {[...historialProgreso].reverse().map((mensaje, i) => (
                      <div
                        key={`${mensaje}-${historialProgreso.length - i}`}
                        className="font-mono text-[11px] text-slateink bg-ice border border-hairline rounded-lg px-3 py-1.5"
                      >
                        {mensaje}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-6 py-8 pb-24">
        <div className="flex flex-col lg:flex-row gap-4 mb-8 items-start">
          <nav className="flex-1 bg-ice border border-hairline rounded-2xl p-3 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 w-full">
            {CATEGORIAS.map((cat) => {
              const esRam = cat.clave === 'ram'; const esAlm = cat.clave === 'almacenamiento'
              const prodElegido = !esRam && !esAlm ? seleccion[cat.clave] : null
              const cantRam = seleccion.ram?.length || 0; const cantAlm = seleccion.almacenamiento?.length || 0
              const tieneSeleccion = prodElegido || (esRam && cantRam > 0) || (esAlm && cantAlm > 0)
              const esActiva = categoriaActiva === cat.clave
              return (
                <button
                  key={cat.clave}
                  onClick={() => setCategoriaActiva(cat.clave)}
                  className={`flex flex-col items-center justify-between p-2.5 rounded-xl border text-center transition-all h-[95px] relative group ${
                    esActiva
                      ? 'bg-white border-cyanbrand text-inkdark shadow-sm'
                      : 'bg-white/60 border-hairline text-slateink hover:bg-white hover:text-inkdark'
                  }`}
                >
                  {tieneSeleccion && (
                    <span
                      onClick={(e) => limpiarCategoria(e, cat.clave)}
                      title="Quitar selección"
                      className="absolute top-1 right-1 w-4 h-4 bg-red-100 text-red-700 hover:bg-red-600 hover:text-white rounded-full text-[10px] flex items-center justify-center font-bold z-10"
                    >
                      ✕
                    </span>
                  )}
                  {tieneSeleccion ? (
                    <div className="flex flex-col items-center w-full overflow-hidden">
                      <div className="w-8 h-8 mb-1 flex items-center justify-center bg-ice rounded p-1 border border-hairline/60">
                        {prodElegido?.imagen ? (
                          <img
                            src={prodElegido.imagen}
                            alt=""
                            className="max-h-full max-w-full object-contain mix-blend-multiply"
                            onError={(e) => { e.target.onerror = null; e.target.style.display = 'none' }}
                          />
                        ) : (
                          ICONOS[cat.clave]
                        )}
                      </div>
                      <span className="text-[10px] font-medium text-inkdark line-clamp-1 w-full px-1">
                        {esRam ? `${cantRam}x RAM` : esAlm ? `${cantAlm}x Discos` : prodElegido?.nombre}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full my-auto text-slateink">
                      <div className="mb-1 opacity-80">{ICONOS[cat.clave]}</div>
                    </div>
                  )}
                  <span className="text-[10px] font-mono text-slateink uppercase tracking-tight mt-auto">
                    {cat.label}
                  </span>
                </button>
              )
            })}
          </nav>

          <aside className="w-full lg:w-[300px] bg-navy text-white rounded-2xl p-5 shadow-lg flex flex-col justify-between shrink-0 gap-3">
            <div>
              <span className="font-mono text-[11px] text-cyanbrand uppercase tracking-wider block">
                Total Estimado
              </span>
              <div className="font-display font-bold text-3xl text-white">
                ${formatearPrecio(total)}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={total > 0 ? armarMensajeWhatsApp() : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={total === 0}
                className={`flex items-center justify-center gap-2 font-mono text-xs px-3 py-2.5 rounded-lg transition-colors font-bold no-underline ${
                  total > 0
                    ? 'bg-cyanbrand text-navy hover:bg-cyanglow'
                    : 'bg-white/10 text-white/40 pointer-events-none cursor-not-allowed'
                }`}
              >
                <WhatsAppIcon />
                <span>Pedir por WhatsApp</span>
              </a>
              <button
                onClick={handleGuardarArmado}
                disabled={total === 0}
                className={`block w-full text-center font-mono text-xs px-3 py-2 rounded-lg transition-colors font-semibold border ${
                  total > 0
                    ? 'border-white/25 text-white hover:bg-white/10'
                    : 'border-white/10 text-white/30 cursor-not-allowed'
                }`}
              >
                {armadoGuardadoFeedback || 'Guardar armado'}
              </button>
              <p className="font-mono text-[10px] text-white/70 text-center leading-snug">
                Se guarda en las cookies del navegador: si las borrás, podrías perder este armado.
              </p>
              <Link
                to="/mis-armados"
                className="block text-center font-mono text-[11px] text-cyanbrand hover:text-cyanglow underline underline-offset-2"
              >
                Ver armados guardados
              </Link>
            </div>
          </aside>
        </div>

        <section className="bg-white border border-hairline rounded-2xl p-6 min-h-[500px]">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-5 pb-4 border-b border-hairline">
            <h2 className="font-display text-xl font-bold text-inkdark">
              Seleccionar {CATEGORIAS.find((c) => c.clave === categoriaActiva)?.label}
            </h2>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPasoWizard(0)}
                className="font-mono text-xs text-navy bg-ice hover:border-cyanbrand px-3.5 py-2 rounded-lg border border-hairline font-semibold transition-colors"
              >
                🪄 Asistente Auto-Armado
              </button>
              {cargando && (
                <span className="font-mono text-xs text-slateink animate-pulse">
                  Cargando opciones...
                </span>
              )}
            </div>
          </div>

          {categoriaActiva === 'ram' && limiteRamAlcanzado && (
            <div className="mb-6 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 font-mono text-xs">
              ⚠️ Máximo de RAM alcanzado ({specsMother.ramSlots} de {specsMother.ramSlots} slots ocupados).
            </div>
          )}

          {categoriaActiva === 'almacenamiento' && (m2Usados >= specsMother.m2Slots || sataUsados >= specsMother.sataSlots) && (
            <div className="mb-6 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 font-mono text-xs flex flex-col gap-1">
              {m2Usados >= specsMother.m2Slots && (
                <span>⚠️ Slots M.2 NVMe completos ({m2Usados}/{specsMother.m2Slots}).</span>
              )}
              {sataUsados >= specsMother.sataSlots && (
                <span>⚠️ Slots SATA 2.5"/3.5" completos ({sataUsados}/{specsMother.sataSlots}).</span>
              )}
            </div>
          )}

          {error && <p className="text-red-600 text-sm py-4">{error}</p>}
          {!cargando && !error && opcionesOrdenadas.length === 0 && (
            <p className="text-slateink text-sm text-center py-12">
              No se encontraron opciones para esta categoría.
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {opcionesOrdenadas.map((prod) => {
              const compatibilidad = evaluarCompatibilidad(prod, categoriaActiva, seleccion)
              const esIncompatible = compatibilidad === 'incompatible'
              const esRam = categoriaActiva === 'ram'; const esAlm = categoriaActiva === 'almacenamiento'
              const cantRamSeleccionada = esRam ? (seleccion.ram || []).filter((r) => r.id === prod.id).length : 0
              const cantAlmSeleccionada = esAlm ? (seleccion.almacenamiento || []).filter((d) => d.id === prod.id).length : 0
              const estaElegido = esRam ? cantRamSeleccionada > 0 : esAlm ? cantAlmSeleccionada > 0 : seleccion[categoriaActiva]?.id === prod.id
              const detalles = obtenerTresDetalles(prod, categoriaActiva)
              const specsProd = extraerEspecificaciones(prod?.nombre || '')
              const bloqueoStorage = esAlm && ((specsProd.esM2 && m2Usados >= specsMother.m2Slots) || (specsProd.esSata && sataUsados >= specsMother.sataSlots))
              return (
                <article
                  key={prod.id}
                  className={`relative border rounded-2xl p-4 transition-all flex flex-col justify-between ${
                    estaElegido
                      ? 'bg-ice border-cyanbrand shadow-md'
                      : esIncompatible
                      ? 'bg-slate-50 border-hairline/60 opacity-50'
                      : 'bg-white border-hairline hover:border-cyanbrand'
                  }`}
                >
                  <div>
                    <div className="w-full h-36 bg-ice rounded-xl mb-3 overflow-hidden flex items-center justify-center p-2 border border-hairline/60 relative">
                      {prod.imagen ? (
                        <img
                          src={prod.imagen}
                          alt={prod.nombre || 'Producto'}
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
                        className="fallback-text font-mono text-[10px] text-slateink uppercase"
                        style={{ display: prod.imagen ? 'none' : 'block' }}
                      >
                        Sin imagen
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                      <span className="font-mono text-[10px] text-slateink uppercase tracking-wide">
                        {prod.tienda || 'Disponible'}
                      </span>
                      {estaElegido && (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-navy bg-cyanbrand/20 px-2 py-0.5 rounded border border-cyanbrand/50 font-semibold">
                          ✓ Seleccionado
                        </span>
                      )}
                      {esIncompatible && (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200 font-semibold">
                          No compatible
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-[13.5px] text-inkdark leading-snug line-clamp-2 mb-3 font-semibold">
                      {prod.nombre}
                    </h3>
                    <ul className="my-2 py-1 flex flex-col gap-1.5">
                      {detalles.map((det, i) => (
                        <li key={i} className="text-[11px] font-mono text-slateink flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyanbrand shrink-0"></span>
                          <span className="truncate">{det}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-hairline flex items-center justify-between mt-3">
                    <span className="font-mono text-[16px] text-navy font-semibold">
                      ${formatearPrecio(prod.precio)}
                    </span>
                    {esRam || esAlm ? (
                      <div className="flex items-center gap-2">
                        {(cantRamSeleccionada > 0 || cantAlmSeleccionada > 0) && (
                          <button
                            onClick={() => (esRam ? quitarRam(prod.id) : quitarAlmacenamiento(prod.id))}
                            className="font-mono text-xs px-2.5 py-1 rounded bg-red-50 text-red-700 border border-red-200 hover:bg-red-100"
                          >
                            -
                          </button>
                        )}
                        {(cantRamSeleccionada > 0 || cantAlmSeleccionada > 0) && (
                          <span className="font-mono text-xs text-inkdark font-bold">
                            x{esRam ? cantRamSeleccionada : cantAlmSeleccionada}
                          </span>
                        )}
                        <button
                          disabled={esIncompatible || (esRam && limiteRamAlcanzado) || bloqueoStorage}
                          onClick={() => (esRam ? agregarRam(prod) : agregarAlmacenamiento(prod))}
                          className={`font-mono text-xs px-3 py-1.5 rounded-lg transition-colors ${
                            esIncompatible || (esRam && limiteRamAlcanzado) || bloqueoStorage
                              ? 'bg-ice text-slateink/50 border border-hairline cursor-not-allowed'
                              : 'bg-navy text-white hover:bg-[#0B172A] font-semibold'
                          }`}
                        >
                          + Agregar
                        </button>
                      </div>
                    ) : (
                      <button
                        disabled={esIncompatible}
                        onClick={() => seleccionarProductoUnico(prod)}
                        className={`font-mono text-xs px-3 py-1.5 rounded-lg transition-colors ${
                          estaElegido
                            ? 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 font-semibold'
                            : esIncompatible
                            ? 'bg-ice text-slateink/50 border border-hairline cursor-not-allowed'
                            : 'bg-navy text-white hover:bg-[#0B172A] font-semibold'
                        }`}
                      >
                        {estaElegido ? 'Quitar' : 'Seleccionar'}
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
