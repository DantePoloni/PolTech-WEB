import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-inkdark flex flex-col">
      <Seo
        title="Página no encontrada | PolTech"
        description="La página que buscás no existe o fue movida."
        noindex={true}
      />
      <Header />

      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-lg w-full text-center bg-ice border border-hairline rounded-2xl p-8 md:p-12">
          <span className="inline-block font-mono text-xs font-semibold text-[#0284C7] bg-white border border-hairline px-3 py-1 rounded-full mb-5">
            Error 404
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-inkdark mb-3 tracking-tight">
            No encontramos esta página.
          </h1>
          <p className="text-slateink text-[15.5px] leading-relaxed mb-8">
            Puede que el enlace haya cambiado o esté mal escrito. Podés volver al inicio o ver todos nuestros servicios.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Link to="/" className="btn-primary no-underline">
              Volver al inicio ↗
            </Link>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 border border-hairline bg-white hover:bg-white/80 text-inkdark font-semibold text-sm px-5 py-3 rounded-lg transition-colors no-underline"
            >
              Ver servicios
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
