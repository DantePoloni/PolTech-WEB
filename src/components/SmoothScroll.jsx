import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'

// Scroll con inercia: al soltar la rueda o el trackpad, la página sigue
// deslizándose un instante y frena suave, en vez de detenerse en seco.
// Además resetea el scroll al inicio en cada cambio de ruta para que
// nunca arrastres la posición de la página anterior.
export default function SmoothScroll({ children }) {
  const { pathname, hash } = useLocation()
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Los links tipo #servicios o #proyectos dentro de una misma página
    // deslizan suave en vez de saltar de golpe.
    const handleClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return
      const targetHash = anchor.getAttribute('href')
      if (!targetHash || targetHash.length <= 1) return
      const target = document.querySelector(targetHash)
      if (target) {
        e.preventDefault()
        lenis.scrollTo(target, { offset: -70 })
      }
    }
    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('click', handleClick)
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (hash) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return children
}
