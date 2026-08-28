# PolTech — sitio web

Landing page + sistema de turnos para PolTech (reparación y mantenimiento de PCs),
hecho con **React + Vite + Tailwind CSS**, con el envío de emails resuelto por una
**función serverless** (para que la Access Key de Web3Forms nunca quede expuesta
en el código del navegador).

## Estructura

```
poltech-app/
├── index.html              # HTML raíz de Vite
├── api/
│   └── reservar.js          # Función serverless (Vercel) — guarda la Access Key
├── src/
│   ├── main.jsx             # Enrutamiento (React Router)
│   ├── index.css            # Tailwind + estilos base
│   ├── components/          # Header, Footer, Hero, Services, Promos, Zonas, Proceso, Contact
│   ├── pages/
│   │   ├── Home.jsx         # Página principal ("/")
│   │   └── Reservar.jsx     # Sistema de turnos ("/reservar")
│   └── assets/logo.jpg
├── .env.example              # Plantilla de variables de entorno
```

## Cómo funciona el envío de turnos (sin exponer la Access Key)

Antes, la Access Key de Web3Forms estaba escrita directamente en el código del
frontend — cualquiera podía abrir el "Ver código fuente" del navegador, copiarla,
y usarla para saturar tu cuenta de Web3Forms con solicitudes falsas.

Ahora el formulario de `/reservar` no llama a Web3Forms directamente. Llama a
`/api/reservar` (una función que corre en el servidor de Vercel, no en el
navegador del usuario). Esa función:

1. Valida los datos de nuevo (nunca hay que confiar solo en la validación del navegador)
2. Lee la Access Key desde una variable de entorno del servidor
3. Recién ahí llama a Web3Forms

La Access Key nunca viaja al navegador de quien completa el formulario.

## Cómo correrlo en local

Como el proyecto ahora tiene una función serverless (`/api`), correr solo
`vite dev` no alcanza — esa carpeta no la sirve Vite, la sirve Vercel. Hay que
usar la CLI de Vercel:

```bash
npm install -g vercel   # una sola vez
npm install
vercel dev
```

La primera vez te va a pedir vincular el proyecto (podés elegir "no" a subirlo
todavía, solo estás corriendo el entorno local).

Antes de correrlo, creá un archivo `.env.local` en la raíz del proyecto (junto
a `package.json`) con:

```
WEB3FORMS_ACCESS_KEY=tu_access_key_real_aca
```

(Podés copiar `.env.example` y renombrarlo.)

## Cómo desplegarlo

1. Subí el proyecto a un repositorio de GitHub
2. Importalo en https://vercel.com (gratis)
3. En **Project Settings → Environment Variables**, agregá:
   - **Name:** `WEB3FORMS_ACCESS_KEY`
   - **Value:** tu Access Key real de Web3Forms
4. Deploy. Vercel detecta automáticamente que es un proyecto Vite y que
   `/api/reservar.js` es una función serverless — no hace falta configuración
   adicional.

> Importante: si en algún momento decidís desplegar en un hosting puramente
> estático (GitHub Pages, o Netlify sin Functions), la carpeta `/api` no va a
> funcionar ahí, porque esos hostings no ejecutan código de servidor. Para este
> proyecto conviene Vercel (o Netlify Functions, con una adaptación menor).

## Conseguir la Access Key de Web3Forms

1. Entrá a **https://web3forms.com/**
2. Ingresá el email **poltech1412@gmail.com** y generá una Access Key gratis
3. Confirmá el email que te llega a esa casilla (si no lo hacés, las
   notificaciones no se entregan aunque el envío figure como exitoso)

## Label automático en Gmail

Cada turno llega con el mismo asunto fijo (`Nuevo turno solicitado — PolTech`),
pensado para poder armar un filtro en Gmail que le aplique la etiqueta
"Turnos" automáticamente: Configuración → Filtros y direcciones bloqueadas →
Crear filtro → Asunto: `Nuevo turno solicitado — PolTech` → Aplicar etiqueta
"Turnos".

## Límite de 1 turno por día

El formulario guarda en el `localStorage` del navegador la fecha del último
turno enviado, y bloquea un segundo envío el mismo día desde ese mismo
dispositivo. Es un freno simple del lado del cliente, no un límite real por
IP (alguien podría evitarlo con otro navegador o modo incógnito). Si en algún
momento se necesita un límite real por IP, se puede sumar a la función
`api/reservar.js` usando un almacenamiento persistente (por ejemplo Vercel KV
o Upstash Redis, ambos con planes gratuitos).

## SEO — qué se hizo y qué falta

**Ya implementado en el código:**
- Metadatos por página (título, descripción, canonical, Open Graph, Twitter Card) con `react-helmet-async`, en `src/components/Seo.jsx`
- Datos estructurados (`schema.org` / `LocalBusiness`) en `src/pages/Home.jsx`, listando los 13 barrios de cobertura como `areaServed` — esto ayuda a que Google entienda explícitamente dónde opera el negocio
- `public/robots.txt` y `public/sitemap.xml`, listando `/` y `/reservar`
- Meta tags estáticos en `index.html` como respaldo para bots que no ejecutan JavaScript (WhatsApp, Facebook al armar la vista previa de un link compartido)
- `alt` descriptivo en las imágenes del logo
- Etiqueta `<main>` semántica en ambas páginas

**Limitación técnica honesta:** este sitio es una SPA de React renderizada del lado del cliente. Google generalmente puede indexar este tipo de sitios hoy en día, pero no es tan directo como un sitio estático o con SSR — puede haber algo de demora o inconsistencia en cómo Google interpreta el contenido dinámico. Si en algún momento el posicionamiento no despega como se espera, la solución más sólida sería migrar a un framework con SSR/SSG (como Next.js) o agregar pre-renderizado estático — pero eso es un cambio de arquitectura más grande, no algo para hacer sin necesidad.

**Antes de que esto tenga impacto real, hay pasos que no son de código:**
1. **Reemplazar los datos de ejemplo** — el teléfono (`+5490000000000`) y el Instagram (`@poltech`) en `src/components/Contact.jsx` y en el schema de `Home.jsx` son placeholders. Google penaliza (o al menos no premia) datos de contacto inconsistentes o falsos.
2. **Actualizar `SITE_URL`** en `src/components/Seo.jsx`, y las URLs en `index.html`, `robots.txt` y `sitemap.xml` una vez que `poltech.ar` esté conectado a Vercel — ahora mismo apuntan a ese dominio aunque todavía no resuelva.
3. **Terminar de verificar el Google Business Profile** (ya lo tenías empezado) — es, según toda la investigación actual, el factor más determinante para aparecer en el "mapa" de resultados locales, más incluso que el sitio web en sí.
4. **Dar de alta el sitio en Google Search Console** (gratis, `search.google.com/search-console`) una vez que el dominio esté activo, y enviar el `sitemap.xml` ahí manualmente.
5. **Sumar reseñas reales** apenas tengas los primeros clientes — es uno de los factores de mayor peso en 2026 para posicionamiento local.
6. **Mantener consistencia de datos (NAP: nombre, dirección/zona, teléfono)** en todos lados donde aparezca PolTech (sitio, Google Business Profile, Instagram) — inconsistencias entre estos confunden a Google.

## Rediseño: estilo simple + scroll con inercia

El sitio usa **Lenis** (`src/components/SmoothScroll.jsx`) para el efecto de scroll
que se desliza y frena, en vez de detenerse en seco al soltar la rueda o el
trackpad. Como agregamos una dependencia nueva, después de bajar los archivos
corré `npm install` de nuevo antes de `npm run dev` / `vercel dev`, para que
se descargue `lenis`.

El diseño visual se simplificó en general: menos degradados y sombras, bordes
más finos, más espacio en blanco — manteniendo la tipografía monoespaciada
(JetBrains Mono) para el detalle técnico.

## Datos de contacto de ejemplo

En `src/components/Contact.jsx` hay un número de WhatsApp y un usuario de
Instagram de ejemplo — reemplazalos por los reales.
