import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Seo from '../components/Seo.jsx'

export default function PrivacidadGarantia() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <Seo
        title="Garantía y Privacidad | PolTech"
        description="Condiciones de garantía del servicio técnico de PolTech, cuidado de tus datos personales y política de privacidad y cookies."
        path="/privacidad"
      />
      <Header />

      <main className="flex-1 py-16 md:py-24">
        <div className="max-w-[820px] mx-auto px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-slateink hover:text-inkdark transition-colors no-underline mb-8"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[15px] h-[15px]">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Volver al inicio
          </Link>

          <h1 className="hero-title text-[36px] sm:text-[46px] text-inkdark">
            Garantía y Política de Privacidad
          </h1>
          <p className="text-slateink text-[15.5px] leading-relaxed mt-4">
            Información clara sobre cómo trabajamos con tu equipo, el alcance de nuestra garantía y el uso de tus datos en este sitio.
          </p>

          <div className="mt-10 space-y-8">
            <section className="bg-ice border border-hairline rounded-2xl p-7">
              <h2 className="font-display font-bold text-xl text-inkdark">
                1. Presupuesto y diagnóstico sin cargo
              </h2>
              <p className="text-slateink text-[15px] leading-relaxed mt-3">
                La revisión inicial del equipo para detectar la falla y elaborar el presupuesto no tiene costo. Ninguna reparación ni reemplazo de componentes se realiza sin tu confirmación previa.
              </p>
            </section>

            <section className="bg-ice border border-hairline rounded-2xl p-7">
              <h2 className="font-display font-bold text-xl text-inkdark">
                2. Garantía del servicio técnico
              </h2>
              <ul className="text-slateink text-[15px] leading-relaxed mt-3 space-y-2.5">
                <li>
                  <strong className="text-inkdark">Cobertura:</strong> Todos los trabajos de mano de obra (limpieza térmica, armado de PC, reparaciones e instalaciones) cuentan con garantía de 30 días sobre la intervención realizada.
                </li>
                <li>
                  <strong className="text-inkdark">Componentes nuevos:</strong> Los repuestos o componentes provistos mantienen la garantía oficial del fabricante o distribuidor correspondiente.
                </li>
                <li>
                  <strong className="text-inkdark">Exclusiones:</strong> La garantía no cubre daños ocasionados por golpes, derrame de líquidos, picos o cortes de tensión eléctrica, software malicioso instalado con posterioridad o apertura/manipulación del equipo por terceros.
                </li>
              </ul>
            </section>

            <section className="bg-ice border border-hairline rounded-2xl p-7">
              <h2 className="font-display font-bold text-xl text-inkdark">
                3. Resguardo de tu información
              </h2>
              <p className="text-slateink text-[15px] leading-relaxed mt-3">
                Tratamos tus archivos con estricta confidencialidad. Nunca formateamos un disco ni eliminamos información sin avisarte y contar con tu autorización previa. Siempre recomendamos mantener una copia de seguridad propia de tus documentos importantes antes de cualquier servicio.
              </p>
            </section>

            <section className="bg-ice border border-hairline rounded-2xl p-7">
              <h2 className="font-display font-bold text-xl text-inkdark">
                4. Privacidad y uso de cookies
              </h2>
              <p className="text-slateink text-[15px] leading-relaxed mt-3">
                Los datos que ingresás en el formulario de reserva de turnos (nombre, teléfono, correo o descripción del equipo) se utilizan únicamente para coordinar la atención y responder tu consulta. No vendemos ni cedemos datos a terceros.
              </p>
              <p className="text-slateink text-[15px] leading-relaxed mt-3">
                Este sitio utiliza almacenamiento local para recordar la aceptación de cookies y Google Analytics (medición anónima de visitas) para mejorar la experiencia de navegación.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
