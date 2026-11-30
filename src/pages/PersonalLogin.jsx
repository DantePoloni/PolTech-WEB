import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function PersonalLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setCargando(true)
    setError('')

    try {
      const res = await fetch('/api/personal/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })

      const data = await res.json().catch(() => ({}))

      if (res.ok) {
        navigate('/personal/inicio')
      } else {
        setError(data.error || `Error del servidor (${res.status})`)
        setPassword('')
      }
    } catch (err) {
      setError('Error de conexión. Intentá de nuevo.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <>
      <Seo title="Acceso Privado | PolTech" description="Área de acceso restringido." path="/personal" noindex={true} />
      <div className="min-h-screen bg-bg flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-elev border border-line rounded-2xl p-8 shadow-2xl">
          <h1 className="font-display text-2xl text-ink mb-2 text-center">Acceso Restringido</h1>
          <p className="text-muted text-sm text-center mb-6">Esta área es solo para uso interno de PolTech.</p>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError('') }}
              placeholder="Contraseña"
              className="w-full bg-bg border border-line rounded-lg px-4 py-3 text-ink focus:border-blue outline-none transition-colors"
              autoFocus
              disabled={cargando}
            />
            {error && (
              <p className="text-red-400 text-xs font-mono text-center bg-red-950/30 p-2 rounded border border-red-900/50">{error}</p>
            )}
            <button
              type="submit"
              disabled={cargando}
              className="w-full bg-blue text-black font-mono font-bold text-sm uppercase tracking-wider py-3 rounded-lg hover:bg-blue/90 transition-colors disabled:opacity-50"
            >
              {cargando ? 'Verificando...' : 'Ingresar'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}