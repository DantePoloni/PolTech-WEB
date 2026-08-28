import { useEffect } from 'react'
import Lenis from 'lenis'

// Scroll con inercia: al soltar la rueda o el trackpad, la página sigue
// deslizándose un instante y frena suave, en vez de detenerse en seco.
// duration más alto = desliza más lento. La curva easeOutQuart da esa
// sensación de "desliza y frena" en vez de rebotar.
export default function SmoothScroll({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
    })

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Los links tipo #servicios, #precios, etc. también deslizan suave,
    // en vez de saltar de golpe.
    const handleClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return
      const hash = anchor.getAttribute('href')
      if (!hash || hash.length <= 1) return
      const target = document.querySelector(hash)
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
    }
  }, [])

  return children
}
