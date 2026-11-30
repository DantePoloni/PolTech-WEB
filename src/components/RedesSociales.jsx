import VideoInstagram from './VideoInstagram'

export default function RedesSociales() {
  return (
    <section id="redes-sociales" className="bg-ice py-20 md:py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="section-title text-inkdark">
            Seguinos en Redes Sociales
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Columna Izquierda: Accesos a Redes */}
          <div className="flex flex-col gap-4">
            <p className="text-slateink text-[15px] leading-relaxed mb-2">
              Mirá nuestros últimos armados de PC, mantenimientos y pruebas de rendimiento en video.
            </p>

            <a
              href="https://www.instagram.com/poltech.arg/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-white border border-hairline rounded-2xl hover:border-cyanbrand transition-all group shadow-sm no-underline"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-50 border border-pink-200 flex items-center justify-center text-pink-600">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-inkdark group-hover:text-navy transition-colors">
                    Instagram
                  </h3>
                  <span className="text-xs text-slateink">@poltech.arg</span>
                </div>
              </div>
              <span className="text-xs font-mono text-slateink group-hover:text-navy transition-colors">
                Seguir →
              </span>
            </a>

            <a
              href="https://www.tiktok.com/@poltech.arg"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-white border border-hairline rounded-2xl hover:border-cyanbrand transition-all group shadow-sm no-underline"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyanbrand/10 border border-cyanbrand/30 flex items-center justify-center text-[#0284C7]">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 1 0 5.55 6.29V9a8.27 8.27 0 0 0 4.84 1.56V7.1a4.83 4.83 0 0 1-1.07-.41z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-inkdark group-hover:text-navy transition-colors">
                    TikTok
                  </h3>
                  <span className="text-xs text-slateink">@poltech.arg</span>
                </div>
              </div>
              <span className="text-xs font-mono text-slateink group-hover:text-navy transition-colors">
                Seguir →
              </span>
            </a>
          </div>

          {/* Columna Derecha: Video MP4 Limpio */}
          <div className="flex justify-center items-center">
            <VideoInstagram />
          </div>
        </div>
      </div>
    </section>
  )
}
