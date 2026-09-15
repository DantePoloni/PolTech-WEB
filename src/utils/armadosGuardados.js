// src/utils/armadosGuardados.js
// Guarda un historial de armados de PC en una cookie del navegador.
//
// Nota importante: las cookies tienen un límite de tamaño (~4KB en la mayoría
// de los navegadores). Por eso acá solo se guarda lo esencial de cada
// componente (nombre y precio), no el objeto completo (imagen, tienda, id,
// etc). Con eso alcanza para mostrar el resumen del armado y volver a pedirlo
// por WhatsApp. Se limita además la cantidad de armados guardados para no
// pasarse del límite.

import { getCookie, setCookie } from './cookies'

const COOKIE_KEY = 'poltech_armados_guardados'
const MAX_ARMADOS_GUARDADOS = 8

function resumirProducto(prod) {
  if (!prod) return null
  return { nombre: prod.nombre || 'Sin nombre', precio: prod.precio || 0 }
}

function resumirLista(lista) {
  return (lista || []).map(resumirProducto).filter(Boolean)
}

export function obtenerArmadosGuardados() {
  const raw = getCookie(COOKIE_KEY)
  if (!raw) return []
  try {
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

// Recibe el objeto "seleccion" tal cual se usa en ArmadoPC.jsx y lo guarda resumido.
export function guardarArmadoActual(seleccion, total, nombreArmado = '') {
  const armado = {
    id: `${Date.now()}`,
    fecha: new Date().toISOString(),
    nombre: nombreArmado || `Armado del ${new Date().toLocaleDateString('es-AR')}`,
    total: total || 0,
    componentes: {
      procesador: resumirProducto(seleccion.procesador),
      motherboard: resumirProducto(seleccion.motherboard),
      ram: resumirLista(seleccion.ram),
      almacenamiento: resumirLista(seleccion.almacenamiento),
      placaDeVideo: resumirProducto(seleccion.placaDeVideo),
      gabinete: resumirProducto(seleccion.gabinete),
      fuente: resumirProducto(seleccion.fuente),
    },
  }

  const actuales = obtenerArmadosGuardados()
  const nuevos = [armado, ...actuales].slice(0, MAX_ARMADOS_GUARDADOS)
  setCookie(COOKIE_KEY, JSON.stringify(nuevos))
  return nuevos
}

export function eliminarArmadoGuardado(id) {
  const actuales = obtenerArmadosGuardados()
  const nuevos = actuales.filter((a) => a.id !== id)
  setCookie(COOKIE_KEY, JSON.stringify(nuevos))
  return nuevos
}