// src/utils/autoArmadorEngine.js

function extraerEspecificaciones(nombre = '') {
  const norm = (nombre || '').toUpperCase()
  let socket = null

  // 🚨 FIX 1: Búsqueda directa de la palabra del socket (muchas tiendas lo ponen explícito)
  if (norm.includes('AM5') || norm.includes('SOCKET AM5')) socket = 'AM5'
  else if (norm.includes('AM4') || norm.includes('SOCKET AM4')) socket = 'AM4'
  else if (norm.includes('LGA1851')) socket = 'LGA1851'
  else if (norm.includes('LGA1700')) socket = 'LGA1700'
  else if (norm.includes('LGA1200')) socket = 'LGA1200'
  else if (norm.includes('LGA1151')) socket = 'LGA1151'
  
  // Si no lo encontró directo, usamos las reglas de procesadores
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

  // --- 2. FALLBACK POR CHIPSET (Para Motherboards) ---
  if (!socket) {
    if (norm.includes('A320') || norm.includes('A420') || norm.includes('A520') ||
        norm.includes('B350') || norm.includes('B450') || norm.includes('B550') ||
        norm.includes('X370') || norm.includes('X470') || norm.includes('X570')) socket = 'AM4'
    else if (norm.includes('A620') || norm.includes('B650') || norm.includes('B840') ||
             norm.includes('B850') || norm.includes('X670') || norm.includes('X870')) socket = 'AM5'
    else if (norm.includes('H610') || norm.includes('H670') || norm.includes('B660') ||
             norm.includes('B760') || norm.includes('Z690') || norm.includes('Z790') ||
             norm.includes('H770') || norm.includes('W680')) socket = 'LGA1700'
    else if (norm.includes('H410') || norm.includes('H470') || norm.includes('H510') ||
             norm.includes('B460') || norm.includes('B560') || norm.includes('Z490') ||
             norm.includes('Z590')) socket = 'LGA1200'
  }

  // --- 3. DETECCIÓN DE RAM, SLOTS Y FORMATO ---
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

  // --- 4. WATTS Y GRÁFICOS ---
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

export function evaluarCompatibilidad(producto, categoriaClave, seleccionados) {
  if (!producto) return 'compatible'
  const specsCand = extraerEspecificaciones(producto.nombre || '')

  if (categoriaClave === 'motherboard' && seleccionados.procesador) {
    const specsCpu = extraerEspecificaciones(seleccionados.procesador.nombre || '')
    if (specsCpu.socket && specsCand.socket && specsCpu.socket !== specsCand.socket) return 'incompatible'
  }
  if (categoriaClave === 'procesador' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre || '')
    if (specsMb.socket && specsCand.socket && specsMb.socket !== specsCand.socket) return 'incompatible'
  }
  if (categoriaClave === 'ram' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre || '')
    if (specsMb.ramType && specsCand.ramType && specsMb.ramType !== specsCand.ramType) return 'incompatible'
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

// Distribución basada en el documento, reasignando el % de Cooler a Motherboard/Gabinete para cuadrar en 100%
const DISTRIBUCION_PERFILES = {
  // GAMING
  'gaming-esports': { procesador: 0.25, placaDeVideo: 0.30, ram: 0.15, almacenamiento: 0.10, motherboard: 0.12, fuente: 0.05, gabinete: 0.03 },
  'gaming-fhd': { procesador: 0.23, placaDeVideo: 0.40, ram: 0.12, almacenamiento: 0.09, motherboard: 0.09, fuente: 0.05, gabinete: 0.02 },
  'gaming-aaa': { procesador: 0.20, placaDeVideo: 0.45, ram: 0.12, almacenamiento: 0.09, motherboard: 0.07, fuente: 0.05, gabinete: 0.02 },
  'gaming-competitivo': { procesador: 0.28, placaDeVideo: 0.40, ram: 0.12, almacenamiento: 0.08, motherboard: 0.06, fuente: 0.04, gabinete: 0.02 },
  'gaming-1440p': { procesador: 0.20, placaDeVideo: 0.50, ram: 0.10, almacenamiento: 0.08, motherboard: 0.06, fuente: 0.04, gabinete: 0.02 },
  'gaming-4k': { procesador: 0.18, placaDeVideo: 0.55, ram: 0.10, almacenamiento: 0.08, motherboard: 0.04, fuente: 0.04, gabinete: 0.01 },
  'gaming-streaming': { procesador: 0.25, placaDeVideo: 0.45, ram: 0.14, almacenamiento: 0.07, motherboard: 0.05, fuente: 0.02, gabinete: 0.02 },

  // ESTUDIO
  'estudio-basico': { procesador: 0.25, placaDeVideo: 0.05, ram: 0.15, almacenamiento: 0.15, motherboard: 0.18, fuente: 0.08, gabinete: 0.14 },
  'estudio-avanzado': { procesador: 0.25, placaDeVideo: 0.10, ram: 0.18, almacenamiento: 0.15, motherboard: 0.15, fuente: 0.07, gabinete: 0.10 },
  'estudio-tecnico': { procesador: 0.27, placaDeVideo: 0.12, ram: 0.20, almacenamiento: 0.15, motherboard: 0.12, fuente: 0.06, gabinete: 0.08 },
  'estudio-profesional': { procesador: 0.28, placaDeVideo: 0.15, ram: 0.20, almacenamiento: 0.15, motherboard: 0.10, fuente: 0.06, gabinete: 0.06 },

  // TRABAJO
  'trabajo-oficina': { procesador: 0.25, placaDeVideo: 0.05, ram: 0.20, almacenamiento: 0.18, motherboard: 0.14, fuente: 0.07, gabinete: 0.11 },
  'trabajo-pesados': { procesador: 0.25, placaDeVideo: 0.30, ram: 0.15, almacenamiento: 0.10, motherboard: 0.10, fuente: 0.06, gabinete: 0.04 },
  'trabajo-empresarial': { procesador: 0.25, placaDeVideo: 0.05, ram: 0.25, almacenamiento: 0.20, motherboard: 0.13, fuente: 0.06, gabinete: 0.06 },
  'trabajo-profesional': { procesador: 0.25, placaDeVideo: 0.30, ram: 0.20, almacenamiento: 0.12, motherboard: 0.09, fuente: 0.06, gabinete: 0.04 },
  'trabajo-mixto': { procesador: 0.25, placaDeVideo: 0.22, ram: 0.20, almacenamiento: 0.15, motherboard: 0.08, fuente: 0.06, gabinete: 0.04 },
}

const ordenarDesc = (lista) => [...(lista || [])].sort((a, b) => (b.precio || 0) - (a.precio || 0))
const ordenarAsc = (lista) => [...(lista || [])].sort((a, b) => (a.precio || 0) - (b.precio || 0))

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Misma lógica que en ArmadoPC.jsx: nunca elegir un pendrive/memoria USB como "almacenamiento"
function esPendriveOMemoriaUSB(nombre = '') {
  const norm = (nombre || '').toUpperCase()
  const esDiscoReal = /(SSD|HDD|NVME|M\.2|DISCO\s*(R[IÍ]GIDO|S[OÓ]LIDO)|SATA\s*(2\.5|3\.5))/.test(norm)
  if (esDiscoReal) return false
  return /(PENDRIVE|PEN\s*DRIVE|MEMORIA\s*USB|USB\s*FLASH|FLASH\s*DRIVE|DATATRAVELER|CRUZER|JETFLASH|LAPIZ\s*(DE\s*)?MEMORIA|MEMORIA\s*FLASH)/.test(norm)
}

function costoItem(item) {
  return item?.precio || 0
}

// Suma el costo total de un combo (contempla arrays en ram/almacenamiento)
function calcularCostoCombo(combo) {
  const costoRam = (combo.ram || []).reduce((acc, r) => acc + costoItem(r), 0)
  const costoAlm = (combo.almacenamiento || []).reduce((acc, a) => acc + costoItem(a), 0)
  return (
    costoItem(combo.procesador) +
    costoItem(combo.motherboard) +
    costoRam +
    costoAlm +
    costoItem(combo.gabinete) +
    costoItem(combo.fuente) +
    costoItem(combo.placaDeVideo)
  )
}

// Arma el combo más barato posible que sea compatible, para saber el piso real de presupuesto
function calcularComboMinimo(dataCompleta, uso) {
  const cpuMin = ordenarAsc(dataCompleta.procesador)[0]
  const mbMin =
    ordenarAsc(dataCompleta.motherboard).find(
      (m) => evaluarCompatibilidad(m, 'motherboard', { procesador: cpuMin }) === 'compatible'
    ) || ordenarAsc(dataCompleta.motherboard)[0]
  const ramMin =
    ordenarAsc(dataCompleta.ram).find(
      (r) => evaluarCompatibilidad(r, 'ram', { motherboard: mbMin }) === 'compatible'
    ) || ordenarAsc(dataCompleta.ram)[0]
  const almMin = ordenarAsc((dataCompleta.almacenamiento || []).filter((a) => !esPendriveOMemoriaUSB(a?.nombre || '')))[0]
  const ftMin = ordenarAsc(dataCompleta.fuente)[0]
  const gabMin =
    ordenarAsc(dataCompleta.gabinete).find(
      (g) => evaluarCompatibilidad(g, 'gabinete', { motherboard: mbMin }) === 'compatible'
    ) || ordenarAsc(dataCompleta.gabinete)[0]

  const necesitaGpu = uso === 'gaming' || !extraerEspecificaciones(cpuMin?.nombre || '').tieneGraficosIntegrados
  const gpuMin = necesitaGpu ? ordenarAsc(dataCompleta.placaDeVideo)[0] : null

  const combo = {
    procesador: cpuMin,
    motherboard: mbMin,
    ram: ramMin ? [ramMin] : [],
    almacenamiento: almMin ? [almMin] : [],
    gabinete: gabMin,
    fuente: ftMin,
    placaDeVideo: gpuMin || null,
  }

  return { combo, total: calcularCostoCombo(combo) }
}

// Intenta bajar el costo del combo reemplazando componentes por alternativas más baratas
// y compatibles, empezando por las categorías de menor prioridad según el perfil elegido.
function catalogoDeCategoria(dataCompleta, cat) {
  const lista = dataCompleta[cat] || []
  return cat === 'almacenamiento' ? lista.filter((a) => !esPendriveOMemoriaUSB(a?.nombre || '')) : lista
}

function ajustarComboAPresupuesto(combo, dataCompleta, dist, limite) {
  let total = calcularCostoCombo(combo)
  if (total <= limite) return total

  const categoriasPorPrioridadAsc = Object.entries(dist)
    .sort((a, b) => a[1] - b[1])
    .map(([cat]) => cat)

  for (const cat of categoriasPorPrioridadAsc) {
    if (total <= limite) break

    if (cat === 'ram' || cat === 'almacenamiento') {
      const items = combo[cat] || []
      for (let i = 0; i < items.length; i++) {
        if (total <= limite) break
        const actual = items[i]
        const reqCompat = cat === 'ram' ? { motherboard: combo.motherboard } : {}
        const alternativa = ordenarAsc(catalogoDeCategoria(dataCompleta, cat)).find(
          (opt) =>
            opt.id !== actual?.id &&
            costoItem(opt) < costoItem(actual) &&
            evaluarCompatibilidad(opt, cat, reqCompat) === 'compatible'
        )
        if (alternativa) {
          total = total - costoItem(actual) + costoItem(alternativa)
          items[i] = alternativa
        }
      }
      combo[cat] = items
    } else if (cat === 'placaDeVideo') {
      // La GPU solo se toca si existe en el combo, y siempre respetando la fuente ya elegida
      const actual = combo.placaDeVideo
      if (actual) {
        const alternativa = ordenarAsc(dataCompleta.placaDeVideo).find(
          (opt) =>
            opt.id !== actual.id &&
            costoItem(opt) < costoItem(actual) &&
            evaluarCompatibilidad(opt, 'placaDeVideo', { fuente: combo.fuente }) === 'compatible'
        )
        if (alternativa) {
          total = total - costoItem(actual) + costoItem(alternativa)
          combo.placaDeVideo = alternativa
        }
      }
    } else {
      const actual = combo[cat]
      if (!actual) continue
      const reqCompat =
        cat === 'motherboard'
          ? { procesador: combo.procesador }
          : cat === 'procesador'
          ? { motherboard: combo.motherboard }
          : cat === 'gabinete'
          ? { motherboard: combo.motherboard }
          : cat === 'fuente'
          ? { placaDeVideo: combo.placaDeVideo }
          : {}
      const alternativa = ordenarAsc(dataCompleta[cat]).find(
        (opt) =>
          opt.id !== actual.id &&
          costoItem(opt) < costoItem(actual) &&
          evaluarCompatibilidad(opt, cat, reqCompat) === 'compatible'
      )
      if (alternativa) {
        total = total - costoItem(actual) + costoItem(alternativa)
        combo[cat] = alternativa
      }
    }
  }

  return total
}

// Última verificación: chequea que TODO el combo sea internamente compatible.
// Es una red de seguridad además de los chequeos que ya se hacen al seleccionar cada pieza.
function validarCompatibilidadCombo(combo) {
  if (evaluarCompatibilidad(combo.motherboard, 'motherboard', { procesador: combo.procesador }) === 'incompatible') return false
  if (combo.motherboard && (combo.ram || []).some((r) => evaluarCompatibilidad(r, 'ram', { motherboard: combo.motherboard }) === 'incompatible')) return false
  if (evaluarCompatibilidad(combo.gabinete, 'gabinete', { motherboard: combo.motherboard }) === 'incompatible') return false
  if (combo.placaDeVideo && evaluarCompatibilidad(combo.fuente, 'fuente', { placaDeVideo: combo.placaDeVideo }) === 'incompatible') return false
  return true
}

// Si por algún motivo el combo quedó con alguna incompatibilidad (defensa extra), se repara
// reemplazando el componente involucrado por el más barato que sí sea compatible.
function repararCompatibilidad(combo, dataCompleta) {
  if (evaluarCompatibilidad(combo.motherboard, 'motherboard', { procesador: combo.procesador }) === 'incompatible') {
    combo.motherboard =
      ordenarAsc(dataCompleta.motherboard).find(
        (m) => evaluarCompatibilidad(m, 'motherboard', { procesador: combo.procesador }) === 'compatible'
      ) || combo.motherboard
  }
  if ((combo.ram || []).some((r) => evaluarCompatibilidad(r, 'ram', { motherboard: combo.motherboard }) === 'incompatible')) {
    const ramCompatible = ordenarAsc(dataCompleta.ram).find(
      (r) => evaluarCompatibilidad(r, 'ram', { motherboard: combo.motherboard }) === 'compatible'
    )
    if (ramCompatible) combo.ram = combo.ram.map(() => ramCompatible)
  }
  if (evaluarCompatibilidad(combo.gabinete, 'gabinete', { motherboard: combo.motherboard }) === 'incompatible') {
    combo.gabinete =
      ordenarAsc(dataCompleta.gabinete).find(
        (g) => evaluarCompatibilidad(g, 'gabinete', { motherboard: combo.motherboard }) === 'compatible'
      ) || combo.gabinete
  }
  if (combo.placaDeVideo && evaluarCompatibilidad(combo.fuente, 'fuente', { placaDeVideo: combo.placaDeVideo }) === 'incompatible') {
    combo.fuente =
      ordenarAsc(dataCompleta.fuente).find(
        (f) => evaluarCompatibilidad(f, 'fuente', { placaDeVideo: combo.placaDeVideo }) === 'compatible'
      ) || combo.fuente
  }
  return calcularCostoCombo(combo)
}

export async function ejecutarAutoArmador({
  dataCompleta,
  uso,
  variante,
  presupuesto,
  permiteExceder = false,
  montoExceso = 0,
  onProgreso = null,
  delayMs = 450,
}) {
  const notificar = async (mensaje) => {
    if (onProgreso) onProgreso(mensaje)
    if (delayMs > 0) await sleep(delayMs)
  }

  const dist = DISTRIBUCION_PERFILES[variante] || DISTRIBUCION_PERFILES['trabajo-mixto']
  const limiteMaximo = Number(presupuesto || 0) + (permiteExceder ? Number(montoExceso || 0) : 0)

  const cpus = ordenarDesc(dataCompleta.procesador)
  const mbs = ordenarDesc(dataCompleta.motherboard)
  const rams = ordenarDesc(dataCompleta.ram)
  const alms = ordenarDesc((dataCompleta.almacenamiento || []).filter((a) => !esPendriveOMemoriaUSB(a?.nombre || '')))
  const gpus = ordenarDesc(dataCompleta.placaDeVideo)
  const gabs = ordenarDesc(dataCompleta.gabinete)
  const fts = ordenarDesc(dataCompleta.fuente)

  await notificar('Verificando presupuesto mínimo necesario...')

  // Piso real de presupuesto: el combo compatible más barato posible
  const { total: presupuestoMinimo } = calcularComboMinimo(dataCompleta, uso)

  if (presupuestoMinimo > limiteMaximo) {
    return {
      exito: false,
      mensajeError: `Presupuesto insuficiente para armar un equipo compatible con este perfil. Se necesitan al menos $${Math.ceil(
        presupuestoMinimo
      ).toLocaleString('es-AR')} ARS. Podés aumentar el presupuesto, permitir un mayor excedente o elegir un perfil menos exigente.`,
    }
  }

  const seleccionarComponente = (lista, presupuestoMaximo, reqCompat = {}) => {
    const cumpleCompatibilidad = (item) => {
      for (const [cat, seleccionado] of Object.entries(reqCompat)) {
        if (evaluarCompatibilidad(item, cat, seleccionado) === 'incompatible') return false
      }
      return true
    }

    // 1. Preferir el mejor (más caro) que entre en el % de presupuesto asignado Y sea compatible
    const dentroDePresupuesto = lista.find((item) => item.precio <= presupuestoMaximo && cumpleCompatibilidad(item))
    if (dentroDePresupuesto) return dentroDePresupuesto

    // 2. Si nada entra en ese % pero SÍ hay opciones compatibles más caras, usar la más barata de esas
    //    (nunca el fallback puede romper compatibilidad, aunque sea más barato)
    const masBaratoCompatible = ordenarAsc(lista).find((item) => cumpleCompatibilidad(item))
    if (masBaratoCompatible) return masBaratoCompatible

    // 3. No hay ninguna opción compatible en todo el catálogo para esta categoría
    return null
  }

  const comboSeleccionado = {}

  await notificar('Buscando procesador...')
  const cpu = seleccionarComponente(cpus, presupuesto * dist.procesador)
  comboSeleccionado.procesador = cpu
  await notificar(cpu ? `Procesador encontrado: ${cpu.nombre} ✅` : 'No se encontró un procesador disponible')

  // En estudio general, no sobregastar en GPU si no aporta beneficios
  const requiereGpuDedicada =
    uso === 'gaming' || dist.placaDeVideo > 0.15 || !extraerEspecificaciones(cpu?.nombre || '').tieneGraficosIntegrados

  let gpu = null
  if (requiereGpuDedicada) {
    await notificar('Buscando placa de video...')
    gpu = seleccionarComponente(gpus, presupuesto * dist.placaDeVideo)
    await notificar(gpu ? `Placa de video encontrada: ${gpu.nombre} ✅` : 'No se encontró una placa de video disponible')
  } else {
    await notificar('Placa de video no necesaria (gráficos integrados) ✅')
  }
  comboSeleccionado.placaDeVideo = gpu

  await notificar('Buscando motherboard compatible...')
  const mb = seleccionarComponente(mbs, presupuesto * dist.motherboard, { motherboard: { procesador: cpu } })
  comboSeleccionado.motherboard = mb
  await notificar(mb ? `Motherboard encontrada: ${mb.nombre} ✅` : 'No se encontró una motherboard compatible')

  await notificar('Buscando memoria RAM compatible...')
  const ram = seleccionarComponente(rams, presupuesto * dist.ram, { ram: { motherboard: mb } })
  comboSeleccionado.ram = ram ? [ram] : []
  await notificar(ram ? `Memoria RAM encontrada: ${ram.nombre} ✅` : 'No se encontró memoria RAM compatible')

  await notificar('Buscando almacenamiento...')
  const alm = seleccionarComponente(alms, presupuesto * dist.almacenamiento)
  comboSeleccionado.almacenamiento = alm ? [alm] : []
  await notificar(alm ? `Almacenamiento encontrado: ${alm.nombre} ✅` : 'No se encontró almacenamiento disponible')

  await notificar('Buscando gabinete compatible...')
  const gab = seleccionarComponente(gabs, presupuesto * dist.gabinete, { gabinete: { motherboard: mb } })
  comboSeleccionado.gabinete = gab
  await notificar(gab ? `Gabinete encontrado: ${gab.nombre} ✅` : 'No se encontró un gabinete compatible')

  await notificar('Buscando fuente de poder adecuada...')
  const ft = seleccionarComponente(fts, presupuesto * dist.fuente, { fuente: { placaDeVideo: gpu } })
  comboSeleccionado.fuente = ft
  await notificar(ft ? `Fuente encontrada: ${ft.nombre} ✅` : 'No se encontró una fuente adecuada')

  await notificar('Verificando compatibilidad y presupuesto final...')

  // Chequeo real del total: los "fallback al más barato" pueden hacer que el combo
  // termine costando más que el presupuesto pedido, incluso cuando cada % individual cerraba.
  let totalFinal = calcularCostoCombo(comboSeleccionado)

  if (totalFinal > limiteMaximo) {
    await notificar('Ajustando componentes para entrar en el presupuesto...')
    totalFinal = ajustarComboAPresupuesto(comboSeleccionado, dataCompleta, dist, limiteMaximo)
  }

  // Red de seguridad final: nunca se entrega una PC con componentes incompatibles entre sí,
  // ni aunque eso implique recalcular el total.
  if (!validarCompatibilidadCombo(comboSeleccionado)) {
    totalFinal = repararCompatibilidad(comboSeleccionado, dataCompleta)
  }

  if (totalFinal > limiteMaximo) {
    const excedente = Math.ceil(totalFinal - Number(presupuesto || 0))
    return {
      exito: false,
      mensajeError: permiteExceder
        ? `No se pudo armar una PC compatible dentro del presupuesto + excedente permitido (se necesitaría exceder por al menos $${excedente.toLocaleString(
            'es-AR'
          )} ARS). Probá aumentar el presupuesto, permitir un excedente mayor o cambiar de perfil.`
        : `El presupuesto ingresado no alcanza para este perfil (faltarían aprox. $${excedente.toLocaleString(
            'es-AR'
          )} ARS). Podés aumentar el presupuesto o habilitar la opción de exceder el límite.`,
    }
  }

  await notificar('¡PC armada con éxito! 🎉')

  return { exito: true, combo: comboSeleccionado, total: totalFinal }
}