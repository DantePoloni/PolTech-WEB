import { useState, useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

export default function PrivateRoute({ children }) {
  const [verificado, setVerificado] = useState(null) // null = cargando, true/false = resultado
  const location = useLocation()

  useEffect(() => {
    async function verificarSesion() {
      try {
        const res = await fetch('/api/personal/verify', {
          credentials: 'include' // ⚠️ CRUCIAL: Envía la cookie HttpOnly al backend
        })
        const data = await res.json()
        setVerificado(data.valid)
      } catch (err) {
        setVerificado(false)
      }
    }
    verificarSesion()
  }, [])

  if (verificado === null) {
    // Mientras verifica, mostramos un loader minimalista
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-blue border-t-transparent rounded-full"></div>
      </div>
    )
  }

  if (!verificado) {
    // Si no es válido, lo expulsamos al login y guardamos la URL a la que quería ir
    return <Navigate to="/personal" state={{ from: location }} replace />
  }

  // Si es válido, renderizamos el contenido protegido
  return children
}