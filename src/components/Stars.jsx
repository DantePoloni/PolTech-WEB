/**
 * Renderiza una fila de 5 estrellas con calificación accesible.
 */
export default function Stars({ count = 5, sizeClass = 'w-4 h-4' }) {
  const numeric = Number(count)
  const filled = Number.isFinite(numeric) ? Math.max(0, Math.min(5, Math.round(numeric))) : 5

  return (
    <div className="flex items-center gap-0.5 text-amber-400" aria-label={`${filled} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={`${sizeClass} ${i < filled ? 'fill-current' : 'fill-slateink/20'}`}
          aria-hidden="true"
        >
          <path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.46l-5.87 3.08 1.12-6.53L2.51 9.39l6.56-.95L12 2.5z" />
        </svg>
      ))}
    </div>
  )
}
