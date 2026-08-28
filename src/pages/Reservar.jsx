import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Seo from '../components/Seo.jsx'
// El envío del turno ahora pasa por /api/reservar (función serverless),
// que es quien tiene la Access Key de Web3Forms guardada del lado del servidor.
// Ver api/reservar.js.

const todayStr = new Date().toISOString().split('T')[0]

const initialForm = { email: '', phone: '', neighborhood: '', description: '', date: '', hour: '', minute: '' }

// Nombres legibles de cada campo, para el mensaje de error
const fieldLabels = {
  email: 'Email',
  phone: 'Teléfono',
  neighborhood: 'Barrio',
  date: 'Fecha de turno',
  hour: 'Hora',
  description: 'Descripción del problema',
}

// Horario de atención: 9 a 19hs, en punto o cada 15 minutos — siempre en formato 24hs,
// sin importar la configuración regional de la compu de quien completa el formulario.
const HOURS = Array.from({ length: 11 }, (_, i) => String(i + 9).padStart(2, '0')) // 09..19
const MINUTES = ['00', '15', '30', '45']

// --- Toast (cartelito abajo a la derecha) ---
function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(onClose, 5000)
    return () => clearTimeout(id)
  }, [toast, onClose])

  if (!toast) return null

  const isErr = toast.type === 'err'

  return (
    <div className="fixed bottom-5 right-5 z-[100] max-w-[340px] animate-[fadeIn_.2s_ease]">
      <div
        className={`flex items-start gap-3 rounded-lg border px-4 py-3.5 ${
          isErr ? 'bg-[#2a1414] border-[#f18a8a]/40' : 'bg-elev border-ok/40'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`w-[18px] h-[18px] flex-shrink-0 mt-0.5 ${isErr ? 'text-[#f18a8a]' : 'text-ok'}`}
        >
          {isErr ? (
            <>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v5M12 16h.01" />
            </>
          ) : (
            <path d="M20 6L9 17l-5-5" />
          )}
        </svg>
        <p className="text-[13.5px] leading-snug font-mono">{toast.message}</p>
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="ml-auto text-muted hover:text-ink transition-colors leading-none text-lg"
        >
          ×
        </button>
      </div>
    </div>
  )
}

// Formato de email básico
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

// Teléfono argentino: solo dígitos (se ignoran espacios, guiones, +, paréntesis).
// Acepta local (10 dígitos, ej 1123456789), con código de país 54 (12 dígitos)
// o con el 9 de celular incluido, 54 9 ... (13 dígitos). Siempre debe empezar
// con 54 si trae código de país.
const isValidArgentinePhone = (value) => {
  const digits = value.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) return false
  if (digits.length > 10 && !digits.startsWith('54')) return false
  return true
}

// Límite de 1 turno por día, guardado en este navegador/dispositivo.
// Nota: esto NO es un límite por IP real (eso requeriría un backend propio),
// es un freno simple del lado del cliente para evitar el caso más común
// de alguien mandando varias solicitudes seguidas sin querer.
const BOOKING_STORAGE_KEY = 'poltech_last_booking_date'

function getLastBookingDate() {
  try {
    return localStorage.getItem(BOOKING_STORAGE_KEY)
  } catch {
    return null
  }
}

function setLastBookingDate(dateStr) {
  try {
    localStorage.setItem(BOOKING_STORAGE_KEY, dateStr)
  } catch {
    // localStorage no disponible (modo privado, etc.) — no bloqueamos el envío por esto
  }
}

export default function Reservar() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [toast, setToast] = useState(null)
  const [sending, setSending] = useState(false)
  const [alreadyBookedToday, setAlreadyBookedToday] = useState(false)

  useEffect(() => {
    setAlreadyBookedToday(getLastBookingDate() === todayStr)
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (getLastBookingDate() === todayStr) {
      setAlreadyBookedToday(true)
      setToast({
        type: 'err',
        message: 'Ya enviaste un turno hoy desde este dispositivo. Probá mañana o escribinos por WhatsApp.',
      })
      return
    }

    // Validación propia: campo por campo, mostrando el nombre del que falta
    for (const key of ['email', 'phone', 'neighborhood', 'date', 'hour', 'description']) {
      if (!form[key] || !form[key].trim()) {
        setToast({ type: 'err', message: `ERROR: No has completado el campo \`${fieldLabels[key]}\`` })
        return
      }
    }

    if (!isValidEmail(form.email)) {
      setToast({ type: 'err', message: 'ERROR: El campo `Email` no es un email válido' })
      return
    }

    if (!isValidArgentinePhone(form.phone)) {
      setToast({
        type: 'err',
        message: 'ERROR: El campo `Teléfono` no es un número de Argentina válido o está incompleto',
      })
      return
    }

    if (form.date < todayStr) {
      setToast({ type: 'err', message: 'Elegí una fecha a partir de hoy.' })
      return
    }

    setSending(true)

    const horaTurno = `${form.hour}:${form.minute || '00'}`

    try {
      const res = await fetch('/api/reservar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          phone: form.phone,
          neighborhood: form.neighborhood,
          date: form.date,
          time: horaTurno,
          description: form.description,
        }),
      })
      const result = await res.json()

            if (result.success) {
        setLastBookingDate(todayStr)

        // Google Analytics: avisamos que se generó un lead (turno reservado)
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'generate_lead', {
            event_category: 'reserva',
            event_label: 'formulario_reservar',
          })
        }

        navigate('/gracias')
      } else {
        setToast({
          type: 'err',
          message: result.message || 'No pudimos enviarlo. Probá de nuevo o escribinos por WhatsApp.',
        })
      }
    } catch (err) {
      setToast({ type: 'err', message: 'Error de conexión. Probá de nuevo o escribinos por WhatsApp.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <Seo
        title="Reservar turno | PolTech — Reparación de PCs en Buenos Aires"
        description="Reservá tu turno online para reparación, limpieza o mantenimiento de tu PC en Buenos Aires. Te confirmamos por email o WhatsApp antes de la fecha elegida."
        path="/reservar"
      />
      <Header />

      <main>
      <section className="max-w-[1120px] mx-auto px-7 pt-16 pb-2">
        <Link to="/" className="inline-flex items-center gap-2 text-[13.5px] text-muted hover:text-ink transition-colors no-underline mb-6">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[15px] h-[15px]">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Volver al inicio
        </Link>
        <h1 className="font-display font-bold text-[36px] md:text-[56px] tracking-tight">Reservá tu turno</h1>
        <p className="text-muted mt-3.5 text-[15.5px] max-w-[520px] leading-relaxed">
          Contanos qué le pasa a tu equipo y cuándo te queda cómodo. Te confirmamos por
          email o WhatsApp antes de esa fecha.
        </p>
      </section>

      <section className="max-w-[1120px] mx-auto px-7 my-10 mb-24">
        <div className="border border-line rounded-lg p-8 md:p-12 grid md:grid-cols-[0.9fr_1.1fr] gap-11">
          <div>
            <h2 className="font-display font-semibold text-[15px]">Datos del turno</h2>
            <p className="text-muted mt-3.5 text-[15px] leading-relaxed">
              Completá el formulario con tu contacto, la fecha que preferís y una breve
              descripción del problema.
            </p>
            <div className="mt-6 flex gap-2.5 items-start text-[12.5px] text-muted border-t border-line pt-5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[15px] h-[15px] text-blue flex-shrink-0 mt-0.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 3" />
              </svg>
              <span>Atendemos de lunes a sábado, de 9 a 19hs. Te confirmamos horario exacto por email o WhatsApp.</span>
            </div>
            <div className="mt-3.5 flex gap-2.5 items-start text-[12.5px] text-muted">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[15px] h-[15px] text-blue flex-shrink-0 mt-0.5">
                <path d="M12 9v4M12 17h.01" />
                <circle cx="12" cy="12" r="9" />
              </svg>
              <span>Por dispositivo se permite un turno por día. Si necesitás cambiar algo del que ya enviaste, escribinos directamente por WhatsApp.</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="grid gap-[18px]">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="field-label">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="tu@email.com"
                value={form.email}
                onChange={handleChange}
                className="field-input"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="field-label">Teléfono</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="11 1234-5678"
                value={form.phone}
                onChange={handleChange}
                className="field-input"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="neighborhood" className="field-label">Barrio</label>
              <input
                id="neighborhood"
                name="neighborhood"
                type="text"
                placeholder="Ej: Villa del Parque"
                value={form.neighborhood}
                onChange={handleChange}
                className="field-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="date" className="field-label">Fecha de turno</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  min={todayStr}
                  value={form.date}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="field-label">Hora (24hs)</span>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    id="hour"
                    name="hour"
                    value={form.hour}
                    onChange={handleChange}
                    className="field-input appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Hora</option>
                    {HOURS.map((h) => (
                      <option key={h} value={h}>{h}</option>
                    ))}
                  </select>
                  <select
                    id="minute"
                    name="minute"
                    value={form.minute}
                    onChange={handleChange}
                    className="field-input appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Min.</option>
                    {MINUTES.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="description" className="field-label">Descripción del problema</label>
              <textarea
                id="description"
                name="description"
                rows={4}
                placeholder="Ej: la PC no enciende, la notebook tarda mucho en arrancar..."
                value={form.description}
                onChange={handleChange}
                className="field-input resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={sending || alreadyBookedToday}
              className="btn-primary justify-center mt-1 disabled:opacity-60 disabled:cursor-default disabled:translate-y-0"
            >
              {sending ? 'Enviando...' : alreadyBookedToday ? 'Ya reservaste hoy' : 'Confirmar turno'}
            </button>
          </form>
        </div>
      </section>
      </main>

      <Footer />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
