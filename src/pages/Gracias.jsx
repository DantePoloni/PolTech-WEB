import { Link } from "react-router-dom";

export default function Gracias() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl text-ink mb-4">
          ¡Gracias por confiar en nosotros!
        </h1>
        <p className="text-muted mb-8">
          Nos pondremos en contacto lo antes posible.
        </p>
        <Link
          to="/"
          className="inline-block border border-line px-6 py-3 rounded-lg text-blue hover:bg-blue/10 transition"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}