import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import SmoothScroll from './components/SmoothScroll.jsx'
import Home from './pages/Home.jsx'
import Servicios from './pages/Servicios.jsx'
import Reservar from './pages/Reservar.jsx'
import Gracias from './pages/Gracias.jsx'
import ComparadorPrecios from './pages/Comparadorprecios.jsx'
import ArmadoPC from './pages/ArmadoPC.jsx'
import MisArmados from './pages/MisArmados.jsx'
import Portafolio from './pages/Portafolio.jsx'
import PrivacidadGarantia from './pages/PrivacidadGarantia.jsx'
import NotFound from './pages/NotFound.jsx'
import { trackPageview } from '../lib/analytics.js'

const showComparador = import.meta.env.VITE_ENABLE_COMPARADOR === 'true'
const showArmado = import.meta.env.VITE_ENABLE_ARMADO === 'true'

function AnimatedRoutes() {
  const location = useLocation()

  useEffect(() => {
    trackPageview(location.pathname + location.search)
  }, [location])

  return (
    <>
      <div
        key={`bar-${location.pathname}`}
        aria-hidden="true"
        className="page-progress-bar"
      />
      <div key={location.pathname} className="page-enter">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/reservar" element={<Reservar />} />
          <Route path="/gracias" element={<Gracias />} />
          <Route path="/mis-armados" element={<MisArmados />} />
          <Route path="/portafolio" element={<Portafolio />} />
          <Route path="/desarrollo-web" element={<Portafolio />} />
          <Route path="/privacidad" element={<PrivacidadGarantia />} />
          <Route path="/garantia" element={<PrivacidadGarantia />} />
          {showComparador && <Route path="/comparador-precios" element={<ComparadorPrecios />} />}
          {showArmado && <Route path="/armado-pc" element={<ArmadoPC />} />}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <SmoothScroll>
          <AnimatedRoutes />
        </SmoothScroll>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
)
