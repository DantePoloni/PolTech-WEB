import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Seo from '../components/Seo.jsx'

export default function Gracias() {
  return (
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <Seo
        title="Turno confirmado | PolTech"
        description="Confirmación de turno en PolTech."
        path="/gracias"
        noindex={true}
      />
      <Header />
      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-md w-full text-center bg-ice border border-hairline rounded-2xl p-8 md:p-10">
          <div className="w-12 h-12 rounded-full bg-white border border-hairline flex items-center justify-center mx-auto mb-5 text-[#0284C7]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-6 h-6">
              <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="font-display font-bold text-3xl text-inkdark mb-3">
            ¡Gracias por confiar en nosotros!
          </h1>
          <p className="text-slateink text-[15px] leading-relaxed mb-8">
            Nos pondremos en contacto lo antes posible para confirmar tu turno.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-navy text-white hover:bg-[#0B172A] px-6 py-3 rounded-lg text-sm font-semibold transition-colors no-underline"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
