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
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageview } from '../lib/analytics.js';

const showComparador = import.meta.env.VITE_ENABLE_COMPARADOR === 'true'
const showArmado = import.meta.env.VITE_ENABLE_ARMADO === 'true'

// Este componente no muestra nada en pantalla.
// Su único trabajo es "escuchar" cuando cambia la URL
// y avisarle a Google Analytics.
function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    trackPageview(location.pathname + location.search);
  }, [location]);

  return null;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <SmoothScroll>
        <BrowserRouter
  future={{
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  }}
>
          <AnalyticsTracker />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/reservar" element={<Reservar />} />
            <Route path="/gracias" element={<Gracias />} />
            <Route path="/mis-armados" element={<MisArmados />} />
            {showComparador && <Route path="/comparador-precios" element={<ComparadorPrecios />} />}
            {showArmado && <Route path="/armado-pc" element={<ArmadoPC />} />}
          </Routes>
        </BrowserRouter>
      </SmoothScroll>
    </HelmetProvider>
  </React.StrictMode>,
)