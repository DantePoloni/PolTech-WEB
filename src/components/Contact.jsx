const items = [
  {
    label: 'WhatsApp',
    value: '+54 9 11 3958-0738',
    href: 'https://wa.me/5491139580738',
    icon: (
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.72.45 3.39 1.3 4.86L2.05 22l5.36-1.4a9.9 9.9 0 0 0 4.63 1.18h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2z" />
    ),
    fill: true,
  },
  {
    label: 'Email',
    value: 'poltech1412@gmail.com',
    href: 'mailto:poltech1412@gmail.com',
    icon: <path d="M3 5h18v14H3zM3 7l9 6 9-6" />,
  },
  {
    label: 'Instagram',
    value: '@poltech.arg',
    href: 'https://www.instagram.com/poltech.arg/',
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
      </>
    ),
  },
]

export default function Contact() {
  return (
    <section id="contacto" className="max-w-[1120px] mx-auto px-7 py-[88px]">
      <div className="border-t border-line pt-12 grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
        <div>
          <h2 className="section-title">
            Contanos qué le pasa a tu equipo
          </h2>
          <p className="text-muted mt-3 text-[15px] leading-relaxed max-w-[420px]">
            Respondemos por WhatsApp durante el día. Contanos la marca, el modelo y qué
            notás raro para darte un primer diagnóstico más rápido.
          </p>
        </div>
        <div className="flex flex-col divide-y divide-line border-t border-line">
          {items.map((it) => (
            <a
              key={it.label}
              href={it.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 py-4 no-underline group"
            >
              <svg
                viewBox="0 0 24 24"
                fill={it.fill ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="1.8"
                className="w-[18px] h-[18px] text-blue flex-shrink-0"
              >
                {it.icon}
              </svg>
              <div>
                <div className="text-[11px] text-muted font-mono tracking-wide uppercase">{it.label}</div>
                <div className="text-[14.5px] font-medium text-ink group-hover:text-blue transition-colors">{it.value}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
