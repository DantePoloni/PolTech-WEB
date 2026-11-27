import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function PersonalProspectos() {
  const [prospectos, setProspectos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  
  // Filtros
  const [filtroRubro, setFiltroRubro] = useState('')
  const [filtroPotencial, setFiltroPotencial] = useState('')
  const [filtroID, setFiltroID] = useState('')
  
  // Ordenamiento
  const [ordenID, setOrdenID] = useState('asc') // 'asc' o 'desc'
  
  // Upload Excel
  const [subiendo, setSubiendo] = useState(false)
  const [uploadResult, setUploadResult] = useState(null)
  
  // Form manual
  const [mostrarForm, setMostrarForm] = useState(false)
  const [nuevoProspecto, setNuevoProspecto] = useState({
    nombre: '',
    rubro: '',
    zona: '',
    localidad: '',
    direccion: '',
    contacto: '',
    potencialWeb: 'Tal vez necesite una'
  })

  useEffect(() => {
    cargarProspectos()
  }, [])

  async function handleUploadExcel(e) {
    const file = e.target.files[0]
    if (!file) return

    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      alert('Por favor subí un archivo Excel (.xlsx o .xls)')
      return
    }

    setSubiendo(true)
    setUploadResult(null)

    try {
      const reader = new FileReader()
      reader.onload = async (event) => {
        try {
          const base64File = event.target.result
          const res = await fetch('/api/prospectos/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ base64File })
          })
          const data = await res.json()
          if (!res.ok) throw new Error(data.error)
          
          setUploadResult({ type: 'success', message: data.mensaje, detalles: data.detalles })
          await cargarProspectos()
          e.target.value = ''
        } catch (err) {
          setUploadResult({ type: 'error', message: err.message })
        } finally {
          setSubiendo(false)
        }
      }
      reader.onerror = () => {
        setUploadResult({ type: 'error', message: 'Error al leer el archivo' })
        setSubiendo(false)
      }
      reader.readAsDataURL(file)
    } catch (err) {
      setUploadResult({ type: 'error', message: err.message })
      setSubiendo(false)
    }
  }

  async function cargarProspectos() {
    try {
      const res = await fetch('/api/prospectos')
      if (!res.ok) throw new Error('Error al cargar prospectos')
      const data = await res.json()
      setProspectos(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  async function handleEliminar(id) {
    if (!confirm('¿Estás seguro de eliminar este prospecto?')) return
    try {
      const res = await fetch('/api/prospectos/eliminar', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      })
      if (!res.ok) throw new Error('Error al eliminar')
      cargarProspectos()
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  // ✅ NUEVO: Toggle de contactado
  async function handleToggleContactado(id) {
    try {
      const res = await fetch('/api/prospectos/toggle-contactado', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      })
      if (!res.ok) throw new Error('Error al actualizar')
      cargarProspectos()
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  async function handleAgregar(e) {
    e.preventDefault()
    try {
      const res = await fetch('/api/prospectos/agregar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoProspecto)
      })
      if (!res.ok) throw new Error('Error al agregar')
      
      setMostrarForm(false)
      setNuevoProspecto({
        nombre: '', rubro: '', zona: '', localidad: '',
        direccion: '', contacto: '', potencialWeb: 'Tal vez necesite una'
      })
      cargarProspectos()
    } catch (err) {
      alert('Error: ' + err.message)
    }
  }

  // Filtros y ordenamiento
  const rubrosUnicos = [...new Set(prospectos.map(p => p.rubro))].sort()
  
  const prospectosFiltrados = prospectos
    .filter(p => {
      const matchRubro = !filtroRubro || p.rubro === filtroRubro
      const matchPotencial = !filtroPotencial || p.potencialWeb === filtroPotencial
      const matchID = !filtroID || p.id.toLowerCase().includes(filtroID.toLowerCase())
      return matchRubro && matchPotencial && matchID
    })
    .sort((a, b) => {
      // Ordenar por ID (numérico si es posible, sino alfabético)
      const idA = parseInt(a.id) || a.id
      const idB = parseInt(b.id) || b.id
      
      if (typeof idA === 'number' && typeof idB === 'number') {
        return ordenID === 'asc' ? idA - idB : idB - idA
      }
      return ordenID === 'asc' 
        ? String(idA).localeCompare(String(idB))
        : String(idB).localeCompare(String(idA))
    })

  if (cargando) {
    return (
      <div className="min-h-screen bg-bg text-ink p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-blue border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted font-mono text-sm">Cargando prospectos...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Seo title="Prospectos de Clientes | Panel Interno" description="Gestión de prospectos." path="/personal/prospectos" noindex={true} />
      
      <div className="min-h-screen bg-bg text-ink p-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <Link to="/personal/desarrollo-web" className="text-sm text-muted hover:text-blue mb-2 inline-block">
                ← Volver
              </Link>
              <h1 className="font-display text-3xl font-bold text-blue">Prospectos de Clientes</h1>
              <p className="text-muted mt-2">
                {prospectosFiltrados.length} de {prospectos.length} negocios sin sitio web
              </p>
            </div>
            
            <div className="flex gap-3">
              <label className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-mono text-sm font-bold cursor-pointer transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                {subiendo ? 'Subiendo...' : 'Subir Excel'}
                <input type="file" accept=".xlsx,.xls" onChange={handleUploadExcel} disabled={subiendo} className="hidden" />
              </label>

              <button onClick={() => setMostrarForm(!mostrarForm)} className="bg-blue text-black px-4 py-2 rounded-lg font-mono text-sm font-bold hover:bg-blue/90 transition">
                {mostrarForm ? 'Cancelar' : '+ Agregar Prospecto'}
              </button>
            </div>
          </div>

          {/* Upload result */}
          {uploadResult && (
            <div className={`mb-6 p-4 rounded-lg border ${uploadResult.type === 'success' ? 'bg-green-950/40 border-green-600/50 text-green-300' : 'bg-red-950/40 border-red-600/50 text-red-300'}`}>
              <p className="font-mono text-sm font-bold mb-2">{uploadResult.message}</p>
              {uploadResult.detalles && (
                <div className="text-xs space-y-1">
                  <p>Total de filas: {uploadResult.detalles.totalFilas}</p>
                  <p>Procesados: {uploadResult.detalles.procesados}</p>
                  <p>Nuevos: {uploadResult.detalles.nuevos}</p>
                  <p>Duplicados: {uploadResult.detalles.duplicados}</p>
                  {uploadResult.detalles.errores > 0 && <p className="text-amber-400">Errores: {uploadResult.detalles.errores}</p>}
                </div>
              )}
              <button onClick={() => setUploadResult(null)} className="mt-3 text-xs underline hover:no-underline">Cerrar</button>
            </div>
          )}

          {/* Form manual */}
          {mostrarForm && (
            <form onSubmit={handleAgregar} className="bg-elev border border-line rounded-xl p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Nombre del negocio *</label>
                <input type="text" required value={nuevoProspecto.nombre} onChange={e => setNuevoProspecto({...nuevoProspecto, nombre: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Rubro *</label>
                <input type="text" required value={nuevoProspecto.rubro} onChange={e => setNuevoProspecto({...nuevoProspecto, rubro: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Localidad</label>
                <input type="text" value={nuevoProspecto.localidad} onChange={e => setNuevoProspecto({...nuevoProspecto, localidad: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Zona</label>
                <select value={nuevoProspecto.zona} onChange={e => setNuevoProspecto({...nuevoProspecto, zona: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none">
                  <option value="">Seleccionar...</option>
                  <option value="CABA">CABA</option>
                  <option value="GBA Oeste">GBA Oeste</option>
                  <option value="GBA Sur">GBA Sur</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-mono text-muted mb-1">Dirección</label>
                <input type="text" value={nuevoProspecto.direccion} onChange={e => setNuevoProspecto({...nuevoProspecto, direccion: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-mono text-muted mb-1">Link / Contacto</label>
                <input type="text" value={nuevoProspecto.contacto} onChange={e => setNuevoProspecto({...nuevoProspecto, contacto: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none" placeholder="https://..., 011..., @instagram..." />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-1">Potencial Web</label>
                <select value={nuevoProspecto.potencialWeb} onChange={e => setNuevoProspecto({...nuevoProspecto, potencialWeb: e.target.value})} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm focus:border-blue outline-none">
                  <option value="Seguro necesita web">Seguro necesita web</option>
                  <option value="Tal vez necesite una">Tal vez necesite una</option>
                  <option value="Probable que no">Probable que no</option>
                </select>
              </div>
              <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                <button type="button" onClick={() => setMostrarForm(false)} className="px-4 py-2 border border-line rounded text-sm text-muted hover:text-ink">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-blue text-black rounded text-sm font-bold hover:bg-blue/90">Guardar Prospecto</button>
              </div>
            </form>
          )}

          {/* Filtros y Ordenamiento */}
          <div className="bg-elev border border-line rounded-xl p-4 mb-6 flex flex-wrap gap-4 items-end">
            <div>
              <label className="block text-xs font-mono text-muted mb-1">Buscar por ID:</label>
              <input
                type="text"
                value={filtroID}
                onChange={e => setFiltroID(e.target.value)}
                placeholder="Ej: 21, 12..."
                className="bg-bg border border-line rounded px-3 py-1.5 text-sm focus:border-blue outline-none w-32"
              />
            </div>
            
            <div>
              <label className="block text-xs font-mono text-muted mb-1">Filtrar por Rubro:</label>
              <select value={filtroRubro} onChange={e => setFiltroRubro(e.target.value)} className="bg-bg border border-line rounded px-3 py-1.5 text-sm focus:border-blue outline-none">
                <option value="">Todos</option>
                {rubrosUnicos.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-mono text-muted mb-1">Filtrar por Potencial Web:</label>
              <select value={filtroPotencial} onChange={e => setFiltroPotencial(e.target.value)} className="bg-bg border border-line rounded px-3 py-1.5 text-sm focus:border-blue outline-none">
                <option value="">Todos</option>
                <option value="Seguro necesita web">Seguro necesita web</option>
                <option value="Tal vez necesite una">Tal vez necesite una</option>
                <option value="Probable que no">Probable que no</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-muted mb-1">Ordenar por ID:</label>
              <div className="flex gap-1">
                <button
                  onClick={() => setOrdenID('asc')}
                  className={`px-3 py-1.5 rounded text-sm font-mono transition-colors ${
                    ordenID === 'asc' ? 'bg-blue text-black' : 'bg-bg border border-line text-muted hover:text-ink'
                  }`}
                >
                  ↑ Asc
                </button>
                <button
                  onClick={() => setOrdenID('desc')}
                  className={`px-3 py-1.5 rounded text-sm font-mono transition-colors ${
                    ordenID === 'desc' ? 'bg-blue text-black' : 'bg-bg border border-line text-muted hover:text-ink'
                  }`}
                >
                  ↓ Desc
                </button>
              </div>
            </div>
            
            {(filtroRubro || filtroPotencial || filtroID) && (
              <button
                onClick={() => { setFiltroRubro(''); setFiltroPotencial(''); setFiltroID('') }}
                className="text-xs text-muted hover:text-ink underline self-end ml-auto"
              >
                Limpiar filtros
              </button>
            )}
          </div>

          {/* Error */}
          {error && <div className="bg-red-950/40 border border-red-600/50 rounded-xl p-4 mb-6 text-red-300 text-sm">Error: {error}</div>}

          {/* Tabla */}
          <div className="bg-elev border border-line rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-bg border-b border-line">
                  <tr>
                    <th className="text-left text-xs font-mono text-muted p-4">ID</th>
                    <th className="text-left text-xs font-mono text-muted p-4">Nombre</th>
                    <th className="text-left text-xs font-mono text-muted p-4">Rubro</th>
                    <th className="text-left text-xs font-mono text-muted p-4">Link / Contacto</th>
                    <th className="text-left text-xs font-mono text-muted p-4">Potencial Web</th>
                    <th className="text-right text-xs font-mono text-muted p-4">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {prospectosFiltrados.map((p) => (
                    <tr key={p.id} className={`hover:bg-bg/50 transition ${p.contactado ? 'opacity-60' : ''}`}>
                      <td className="p-4 text-sm font-mono text-muted">{p.id}</td>
                      <td className="p-4">
                        <div className={`font-semibold ${p.contactado ? 'line-through text-muted' : 'text-ink'}`}>
                          {p.nombre}
                        </div>
                        {p.localidad && (
                          <div className="text-xs text-muted">{p.localidad}</div>
                        )}
                      </td>
                      <td className={`p-4 text-sm ${p.contactado ? 'line-through text-muted' : 'text-muted'}`}>
                        {p.rubro}
                      </td>
                      <td className="p-4 text-sm">
                        {p.contacto ? (
                          p.contacto.startsWith('http') ? (
                            <a href={p.contacto} target="_blank" rel="noopener noreferrer" className={`break-all ${p.contactado ? 'line-through' : ''} text-blue hover:underline`}>
                              {p.contacto}
                            </a>
                          ) : (
                            <span className={`text-muted break-all ${p.contactado ? 'line-through' : ''}`}>
                              {p.contacto}
                            </span>
                          )
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td className="p-4">
                        <span className={`text-xs font-mono px-2 py-1 rounded ${
                          p.potencialWeb === 'Seguro necesita web' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                          p.potencialWeb === 'Tal vez necesite una' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                          'bg-red-500/10 text-red-400 border border-red-500/20'
                        } ${p.contactado ? 'line-through opacity-60' : ''}`}>
                          {p.potencialWeb}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {/* ✅ NUEVO: Botón de contactado */}
                          <button
                            onClick={() => handleToggleContactado(p.id)}
                            title={p.contactado ? 'Marcar como no contactado' : 'Marcar como contactado'}
                            className={`px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                              p.contactado 
                                ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30'
                                : 'bg-bg border border-line text-muted hover:text-ink hover:border-blue'
                            }`}
                          >
                            {p.contactado ? '✓ Contactado' : 'Marcar contactado'}
                          </button>
                          
                          <button
                            onClick={() => handleEliminar(p.id)}
                            className="text-xs text-red-400 hover:text-red-300 font-mono px-2 py-1.5"
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {prospectosFiltrados.length === 0 && (
              <div className="p-8 text-center text-muted text-sm">
                No se encontraron prospectos con los filtros seleccionados.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}