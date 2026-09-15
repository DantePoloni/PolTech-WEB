/**
 * Extrae especificaciones clave del nombre del producto mediante expresiones regulares.
 */
export function extraerEspecificaciones(nombre = '') {
  const normalizado = nombre.toUpperCase();

  // Detección de Socket
  let socket = null;
  if (normalizado.includes('AM4') || /RYZEN\s+[3579]\s+([1-5]\d{3})/.test(normalizado)) {
    socket = 'AM4';
  } else if (normalizado.includes('AM5') || /RYZEN\s+[3579]\s+([7-9]\d{3})/.test(normalizado)) {
    socket = 'AM5';
  } else if (
    normalizado.includes('1700') ||
    normalizado.includes('LGA1700') ||
    /I[3579]-1[234]\d{3}/.test(normalizado)
  ) {
    socket = 'LGA1700';
  } else if (normalizado.includes('1200') || /I[3579]-10\d{3}/.test(normalizado)) {
    socket = 'LGA1200';
  }

  // Detección de Tipo de RAM
  let ramType = null;
  if (normalizado.includes('DDR5')) {
    ramType = 'DDR5';
  } else if (normalizado.includes('DDR4')) {
    ramType = 'DDR4';
  }

  return { socket, ramType };
}

/**
 * Evalúa la compatibilidad de un producto candidate respecto a los seleccionados
 * Retorna: 'compatible' | 'incompatible' | 'desconocido'
 */
export function evaluarCompatibilidad(producto, categoria, seleccionados) {
  const specsCand = extraerEspecificaciones(producto.nombre);

  // 1. Validar Motherboard respecto a Procesador seleccionado
  if (categoria === 'motherboard' && seleccionados.procesador) {
    const specsCpu = extraerEspecificaciones(seleccionados.procesador.nombre);
    if (specsCpu.socket && specsCand.socket) {
      if (specsCpu.socket !== specsCand.socket) return 'incompatible';
    } else {
      return 'desconocido';
    }
  }

  // 2. Validar Procesador respecto a Motherboard seleccionada
  if (categoria === 'procesador' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre);
    if (specsMb.socket && specsCand.socket) {
      if (specsMb.socket !== specsCand.socket) return 'incompatible';
    } else {
      return 'desconocido';
    }
  }

  // 3. Validar Memoria RAM respecto a Motherboard seleccionada
  if (categoria === 'ram' && seleccionados.motherboard) {
    const specsMb = extraerEspecificaciones(seleccionados.motherboard.nombre);
    if (specsMb.ramType && specsCand.ramType) {
      if (specsMb.ramType !== specsCand.ramType) return 'incompatible';
    } else {
      return 'desconocido';
    }
  }

  return 'compatible';
}