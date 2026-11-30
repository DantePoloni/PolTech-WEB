import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import SmoothScroll from './components/SmoothScroll.jsx'
import Home from './pages/Home.jsx'
import Reservar from './pages/Reservar.jsx'
import Gracias from './pages/Gracias.jsx'
import ComparadorPrecios from './pages/Comparadorprecios.jsx'
import ArmadoPC from './pages/ArmadoPC.jsx'
import MisArmados from './pages/MisArmados.jsx'
import Portafolio from './pages/Portafolio.jsx'

// IMPORTS DEL ÁREA PRIVADA
import PrivateRoute from './components/PrivateRoute.jsx'
import PersonalLogin from './pages/PersonalLogin.jsx'
import PersonalInicio from './pages/PersonalInicio.jsx'
import PersonalDesarrolloWeb from './pages/PersonalDesarrolloWeb.jsx'
import PersonalReparacion from './pages/PersonalReparacion.jsx'
import PersonalProspectos from './pages/PersonalProspectos.jsx' // <-- NUEVO IMPORT

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { trackPageview } from '../lib/analytics.js'

const showComparador = import.meta.env.VITE_ENABLE_COMPARADOR === 'true'
const showArmado = import.meta.env.VITE_ENABLE_ARMADO === 'true'

function AnalyticsTracker() {
  const location = useLocation()
  useEffect(() => { 
    trackPageview(location.pathname + location.search) 
  }, [location])
  return null
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <SmoothScroll>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AnalyticsTracker />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/reservar" element={<Reservar />} />
            <Route path="/gracias" element={<Gracias />} />
            <Route path="/mis-armados" element={<MisArmados />} />
            <Route path="/portafolio" element={<Portafolio />} />
            <Route path="/desarrollo-web" element={<Portafolio />} />
            {showComparador && <Route path="/comparador-precios" element={<ComparadorPrecios />} />}
            {showArmado && <Route path="/armado-pc" element={<ArmadoPC />} />}
            
            {/* RUTA DE LOGIN: PÚBLICA (para ingresar la clave) */}
            <Route path="/personal" element={<PersonalLogin />} />
            
            {/* RUTAS PROTEGIDAS (requieren contraseña) */}
            <Route path="/personal/inicio" element={
              <PrivateRoute><PersonalInicio /></PrivateRoute>
            } />
            <Route path="/personal/desarrollo-web" element={
              <PrivateRoute><PersonalDesarrolloWeb /></PrivateRoute>
            } />
            <Route path="/personal/reparacion" element={
              <PrivateRoute><PersonalReparacion /></PrivateRoute>
            } />
            <Route path="/personal/prospectos" element={
              <PrivateRoute><PersonalProspectos /></PrivateRoute>
            } />
          </Routes>
        </BrowserRouter>
      </SmoothScroll>
    </HelmetProvider>
  </React.StrictMode>,
)