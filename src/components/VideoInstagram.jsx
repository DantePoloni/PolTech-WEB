import { useState, useRef } from 'react'

export default function VideoInstagram() {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [progress, setProgress] = useState(0)

  const togglePlay = async () => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.pause()
      setIsPlaying(false)
    } else {
      try {
        await video.play()
        setIsPlaying(true)
      } catch (error) {
        console.warn('El video no tiene una fuente válida o fue bloqueado:', error)
      }
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video || !video.duration || isNaN(video.duration)) return
    setProgress((video.currentTime / video.duration) * 100)
  }

  const handleSeek = (e) => {
    const video = videoRef.current
    if (!video || !video.duration || isNaN(video.duration)) return

    const val = Number(e.target.value)
    const newTime = (val / 100) * video.duration

    if (Number.isFinite(newTime)) {
      video.currentTime = newTime
      setProgress(val)
    }
  }

  return (
    <div className="relative w-full max-w-[300px] aspect-[9/16] bg-navy border border-hairline rounded-2xl overflow-hidden shadow-xl group">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onTimeUpdate={handleTimeUpdate}
        onClick={togglePlay}
        className="w-full h-full object-cover cursor-pointer"
      >
        <source src="/videos/Reel.mp4" type="video/mp4" />
        Tu navegador no soporta reproducción de video.
      </video>

      {!isPlaying && (
        <button
          onClick={togglePlay}
          aria-label="Reproducir video"
          className="absolute inset-0 m-auto w-14 h-14 bg-navy/85 backdrop-blur-md rounded-full border border-cyanbrand/60 text-cyanbrand flex items-center justify-center transition-transform hover:scale-110"
        >
          <svg className="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      )}

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent p-4 flex flex-col gap-2">
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          aria-label="Progreso del video"
          className="w-full h-1 bg-white/25 rounded-lg appearance-none cursor-pointer accent-cyanbrand"
        />

        <div className="flex items-center justify-between font-mono text-[11px] text-white/75 pt-1">
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
              className="hover:text-cyanbrand transition-colors text-white"
            >
              {isPlaying ? (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            <button
              onClick={toggleMute}
              aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
              className="hover:text-cyanbrand transition-colors text-white"
            >
              {isMuted ? (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.02z" />
                </svg>
              )}
            </button>
          </div>

          <span className="text-[10px] uppercase tracking-wider text-cyanbrand font-bold">
            POLTECH_REEL
          </span>
        </div>
      </div>
    </div>
  )
}
