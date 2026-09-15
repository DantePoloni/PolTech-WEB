// src/utils/cookies.js
// Utilidades genéricas de cookies, sin dependencias externas.

export function setCookie(nombre, valor, dias = 365) {
  if (typeof document === 'undefined') return
  const fecha = new Date()
  fecha.setTime(fecha.getTime() + dias * 24 * 60 * 60 * 1000)
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; expires=${fecha.toUTCString()}; path=/; SameSite=Lax`
}

export function getCookie(nombre) {
  if (typeof document === 'undefined') return null
  const partes = document.cookie ? document.cookie.split('; ') : []
  for (const parte of partes) {
    const [clave, ...resto] = parte.split('=')
    if (clave === nombre) return decodeURIComponent(resto.join('='))
  }
  return null
}

export function deleteCookie(nombre) {
  if (typeof document === 'undefined') return
  document.cookie = `${nombre}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax`
}