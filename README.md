# PolTech Web

Sitio web oficial de **PolTech** (reparación, mantenimiento y armado de PCs en CABA / GBA) junto con su **portafolio de desarrollo web**, herramientas interactivas de armado y comparación de hardware, y sistema de turnos online.

---

## Stack tecnológico

- **Frontend:** React 18, Vite 5, React Router DOM 6, Tailwind CSS 3, `react-helmet-async`, `lenis`
- **Backend / Serverless:** Vercel Functions (`api/`)
- **Caché:** Vercel KV (`@vercel/kv` / Upstash Redis)
- **Emails:** Resend API (`RESEND_API_KEY`)
- **Scraping:** `puppeteer-core`, `@sparticuz/chromium`, `cheerio`

---

## Estructura del proyecto

```text
PolTech-main/
├── api/                         # Funciones serverless de Vercel
│   ├── reservar.js              # Envío de turnos por email via Resend
│   ├── armado/
│   │   └── opciones.js          # Scraping + caché KV por categoría para Armado de PC
│   └── comparador/
│       └── buscar.js            # Búsqueda unificada entre tiendas con caché KV
├── lib/                         # Módulos compartidos del backend y utilidades
│   ├── analytics.js             # Tracking de vistas con Google Analytics (gtag)
│   └── scrapers/                # Scrapers por tienda (FullH4rd, Maximus, Venex, CompraGamer)
├── public/                      # Archivos estáticos servidos desde la raíz (/, /robots.txt, etc.)
├── src/
│   ├── assets/
│   │   └── poltech-mark.svg     # Isotipo vectorial principal
│   ├── components/              # Componentes reutilizables y secciones de Home / Portafolio
│   ├── pages/                   # Páginas públicas de la aplicación
│   ├── utils/                   # Motor de auto-armado y persistencia de armados en cookies
│   ├── index.css                # Estilos Tailwind + animaciones CSS
│   └── main.jsx                 # Entrypoint, React Router y analytics
├── index.html                   # Meta tags base, Open Graph, Google Fonts y gtag
├── tailwind.config.js           # Tokens visuales y tipografías
├── vercel.json                  # Rewrites SPA + API
└── vite.config.js               # Configuración Vite + middleware local para /api/* en dev
```

---

## Rutas de la aplicación

- `/` — Landing principal (`Hero`, `Services`, `CuidadoPC`, `Promos`, `RedesSociales`)
- `/servicios` — Catálogo completo de servicios de PolTech (hardware, limpieza, software y web, sin precios)
- `/software` — **PolTech Software**: división orientada a software, sistemas web, automatizaciones e integraciones
- `/portafolio` y `/desarrollo-web` — Portafolio web, stack tecnológico, muestras reales y visor interactivo `PrioridadesWeb`
- `/reservar` — Formulario de solicitud de turnos conectado a `POST /api/reservar`
- `/gracias` — Confirmación post-reserva
- `/mis-armados` — Armados guardados localmente en cookies
- `/armado-pc` — Armador de PC con validación de compatibilidad *(habilitado con `VITE_ENABLE_ARMADO=true`)*
- `/comparador-precios` — Buscador comparativo multi-tienda *(habilitado con `VITE_ENABLE_COMPARADOR=true`)*

---

## Variables de entorno

Copiá `.env.example` como `.env.local` (o `.env`) para correr en local y configurá las mismas variables en **Vercel → Project Settings → Environment Variables**:

| Variable | Uso |
| :--- | :--- |
| `RESEND_API_KEY` | API key de Resend para `/api/reservar` |
| `KV_REST_API_URL` | URL REST de Vercel KV / Upstash Redis |
| `KV_REST_API_TOKEN` | Token de escritura/lectura de Vercel KV |
| `VITE_ENABLE_ARMADO` | `"true"` para activar `/armado-pc` y su enlace en el menú |
| `VITE_ENABLE_COMPARADOR` | `"true"` para activar `/comparador-precios` y su enlace en el menú |

---

## Scripts y desarrollo local

`npm run dev` levanta Vite (puerto `5173`) junto con un middleware local que carga `.env`/`.env.local` y ejecuta todas las funciones de `/api/*` conectadas a Vercel KV. También podés usar `npm run vercel` (`vercel dev`) si tenés iniciada sesión con `vercel login`.

```bash
# Instalar dependencias
npm install

# Levantar frontend + APIs /api/* + Vercel KV en local (puerto 5173)
npm run dev

# Alternativa oficial con Vercel CLI (requiere `vercel login`)
npm run vercel

# Build de producción
npm run build
```

---

## Deploy

El proyecto se despliega en **Vercel** conectado a la rama `main` de GitHub (`vercel.json` configura el enrutamiento SPA y `/api/*`).
