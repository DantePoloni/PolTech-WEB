import logoIcon from '../assets/logo-icon.svg'

export default function Footer() {
  return (
    <footer className="max-w-[1120px] mx-auto px-7 pb-12 pt-9">
      <div className="flex justify-between items-center flex-wrap gap-3.5 border-t border-line pt-6">
        <div className="flex items-center gap-2.5">
          <img src={logoIcon} alt="PolTech - reparación y mantenimiento de PCs" className="w-6 h-auto block" />
          <span className="font-display font-bold text-sm">
            Pol<em className="not-italic font-normal text-muted">Tech</em> Reparación y mantenimiento
          </span>
        </div>
        <div className="text-xs text-muted">
          Precios en pesos argentinos, sujetos a revisión según el equipo. © 2026
        </div>
      </div>
    </footer>
  )
}
