# Diseño de Rediseño Visual de PolTech (Sistema Framer + Integración Completa)

**Fecha:** 2026-11-27
**Enfoque elegido:** Enfoque A — Rediseño integral en toda la web pública (`/`, `/reservar`, `/gracias`, `/armado-pc`, `/comparador-precios`, `/mis-armados`), manteniendo intacto el panel interno `/personal/*`.

---

## 1. Intención y Por Qué

Renovar por completo la identidad visual pública de PolTech, pasando de la estética oscura actual (`#08080a` con acentos cobre y azul) al sistema visual de alto contraste definido en las capturas de Framer (secciones alternadas en blanco puro, gris azulado suave, azul noche profundo `#030914` y cian `#00C4F4`, con el nuevo isotipo de 4 curvas).

El objetivo es proyectar mayor claridad, confianza y foco en conversión, **integrando sin pérdidas** toda la oferta comercial y herramientas reales que PolTech ya tiene en producción: combos/promos, cobertura por barrios con mapa, comunidad/Reel, turnero conectado a Resend (`/reservar`), armador de PCs, comparador de precios y armados guardados.

---

## 2. Objetivos, No-Objetivos y Anti-Objetivos

### Objetivos
- Replicar la jerarquía visual, paleta, tipografía y ritmo alternado de las 5 capturas de referencia de Framer en la Home (`/`):
  - Captura 1 (Navbar + Hero): `C:/Users/Dante/.gemini/antigravity/brain/6d11e68d-8edc-4664-abdb-8a6c5a03fd81/.user_uploaded/media_1795753539826_c3960ac6.png`
  - Captura 2 (Servicios): `C:/Users/Dante/.gemini/antigravity/brain/6d11e68d-8edc-4664-abdb-8a6c5a03fd81/.user_uploaded/media_1795753547296_5c2c1056.jpg`
  - Captura 3 (Bloque oscuro cuidado): `C:/Users/Dante/.gemini/antigravity/brain/6d11e68d-8edc-4664-abdb-8a6c5a03fd81/.user_uploaded/media_1795753554356_9c3cab5e.jpg`
  - Captura 4 (Proceso + Banner cian): `C:/Users/Dante/.gemini/antigravity/brain/6d11e68d-8edc-4664-abdb-8a6c5a03fd81/.user_uploaded/media_1795753566742_b9a9a98b.jpg`
  - Captura 5 (Footer): `C:/Users/Dante/.gemini/antigravity/brain/6d11e68d-8edc-4664-abdb-8a6c5a03fd81/.user_uploaded/media_1795753574223_3f4209b3.png`
- Integrar las secciones existentes de producción (`Promos`, `Zonas` con los 13 barrios y mapa embebido, `RedesSociales` con `Reel.mp4`) dentro del mismo lenguaje visual sin romper el ritmo ni recargar el Hero.
- Conectar el CTA principal (`Consultar ↗` / `Consultar por mi PC ↗`) con `/reservar` y el banner cian *"Hablemos de tu PC."* con el WhatsApp real de PolTech (`https://wa.me/5491139580738`) + acceso a `/reservar`.
- Incorporar el nuevo isotipo provisto por el usuario (`C:/Users/Dante/.gemini/antigravity/brain/6d11e68d-8edc-4664-abdb-8a6c5a03fd81/.user_uploaded/media_1795753776151_92a653e0.jpg`) y actualizar los activos de marca (SVG, favicon PNG/JPG/SVG y `og-image.jpg`).
- Generar una fotografía coherente para el bloque oscuro *"Un poco de cuidado. Mucha diferencia."* (`public/cuidado-pc.jpg`).
- Unificar `/reservar`, `/gracias`, `/armado-pc`, `/comparador-precios`, `/mis-armados` y `CookieBanner` al tema claro/alto contraste para evitar quiebres visuales al navegar.

### No-Objetivos
- Modificar lógica de backend (`/api/*`), scrapers (`lib/scrapers/*`), motor de compatibilidad (`src/utils/autoArmadorEngine.js`), persistencia (`armadosGuardados.js`, `cookies.js`) o envío de emails (`api/reservar.js`).
- Rediseñar las rutas privadas `/personal/*` (`PersonalLogin`, `PersonalInicio`, `PersonalDesarrolloWeb`, `PersonalPortafolio`, `PersonalProspectos`, `PersonalReparacion`).

### Anti-Objetivos
- Romper las páginas `/personal/*` sobrescribiendo los tokens Tailwind oscuros existentes (`bg`, `elev`, `elev2`, `ink`, `muted`, `blue`, `bluedim`, `copper`, `line`, `ok`).
- Mostrar herramientas deshabilitadas en la navegación cuando `VITE_ENABLE_ARMADO` o `VITE_ENABLE_COMPARADOR` sean distintos de `'true'`.
- Perder eventos de Google Analytics (`gtag` en `Reservar.jsx` y `AnalyticsTracker`) o etiquetas SEO/JSON-LD (`Seo.jsx`, `index.html`).

---

## 3. Enfoques Evaluados

1. **Enfoque A (Elegido) — Sistema visual unificado en toda la web pública:**
   - Actualiza tokens públicos, `Header`, `Footer`, `Home`, `CookieBanner`, `Reservar`, `Gracias`, `ArmadoPC`, `Comparadorprecios` y `MisArmados` manteniendo `/personal/*` aislado en su tema oscuro.
   - *Trade-off:* toca más archivos de UI, pero garantiza experiencia 100% consistente al navegar desde cualquier CTA de la Home hacia turnos o herramientas.
2. **Enfoque B (Descartado) — Solo Home, Header, Footer y `/reservar`:**
   - Menor cantidad de ediciones, pero dejaba `/armado-pc`, `/comparador-precios` y `/mis-armados` en fondo negro `#08080a`, rompiendo la coherencia visual.

---

## 4. Sistema Visual y Tokens (`tailwind.config.js` e `index.css`)

### Estrategia de convivencia con `/personal/*`
- Se **conservan sin modificar** los colores oscuros actuales en `tailwind.config.js` (`bg: '#08080a'`, `elev`, `elev2`, `ink`, `muted`, `blue`, `bluedim`, `copper`, `line`, `ok`) y las utilidades `.field-input` / `.field-label`, ya que todas las pantallas de `/personal/*` envuelven su raíz en `min-h-screen bg-bg text-ink`.
- Se **agregan tokens específicos del nuevo sistema público**:
  - `navy: '#030914'` — fondos oscuros de contraste, botones primarios, footer, contenedor de marca.
  - `inkdark: '#050B14'` — tipografía principal sobre fondos claros.
  - `slateink: '#526071'` — texto secundario/descripciones sobre fondos claros.
  - `ice: '#F3F7FA'` — fondo alternado gris-azulado suave.
  - `hairline: '#E2E8F0'` — bordes sutiles de 1px sobre superficies claras.
  - `cyanbrand: '#00C4F4'` — banner CTA, líneas superiores del proceso y acento del Hero.
  - `cyanglow: '#00D8FF'` — estados hover/focus y detalles luminosos.
- En `index.html` y `src/index.css`, `body` pasa a `bg-white text-inkdark font-body antialiased` (claro por defecto para toda la web pública).
- Las clases utilitarias públicas (`.btn-primary`, `.btn-ghost`, `.field-input-light`, `.section-title`, `.hero-title`) se actualizan al nuevo sistema:
  - `.btn-primary`: fondo `#030914` (`bg-navy`), texto blanco, `rounded-lg`, hover con sutil elevación/cambio a `#0B172A`.
  - `.btn-ghost`: texto `inkdark` o enlace limpio con transición suave.
  - `.hero-title`: `font-display font-bold tracking-[-0.03em] leading-[1.02]`.
  - Tipografías mantenidas en `index.html`: `Space Grotesk` (display), `Inter` (body) y `JetBrains Mono` (precios, badges técnicos).

---

## 5. Activos Gráficos y Fotografía

1. **Isotipo oficial de PolTech (4 curvas)** — *(origen: `media_1795753776151_92a653e0.jpg`)*:
   - Se copia la imagen original a `src/assets/poltech-logo.jpg` (y `src/assets/logo.jpg`) como respaldo raster fiel.
   - Se crea `src/assets/poltech-mark.svg` (y se actualiza `src/assets/logo-icon.svg`) en `viewBox="0 0 200 200"` con fondo cuadrado redondeado `#030914` (`rx="38"`) y **4 arcos simétricos de extremos redondeados** (`strokeWidth="20"`, `strokeLinecap="round"`, `fill="none"`) separados por una cruz central uniforme de ~16px que forma un rombo curvo negativo en el centro:
     - Superior izquierdo: `M 86 42 Q 86 86 42 86` con degradado vertical/diagonal de `#F8FDFF` a `#00E0FF`.
     - Superior derecho: `M 114 42 Q 114 86 158 86` con degradado de `#00C8FF` a `#0095FF`.
     - Inferior izquierdo: `M 42 114 Q 86 114 86 158` con degradado de `#0066FF` a `#00E8FF`.
     - Inferior derecho: `M 158 114 Q 114 114 114 158` en blanco sólido `#F8FAFC`.
   - **Decisión tomada (activos raster y favicons):** Se actualizan también `public/favicon.svg`, `public/favicon.png` (exportado/redimensionado a 512x512 desde el logo nuevo), `public/favicon.jpg` (copiado desde `media_1795753776151_92a653e0.jpg`) y `public/og-image.jpg` (1200x630 generado con `image-generator` o canvas sobre `#030914` con el nuevo isotipo y título `PolTech — Tu PC, sin complicaciones.`), para que iOS y las vistas previas de WhatsApp/Facebook no sigan mostrando el logo viejo.
2. **Fotografía de limpieza (`public/cuidado-pc.jpg`)**:
   - **Decisión tomada (herramienta de generación):** Se genera mediante el subagente `image-generator` (disponible en este entorno) guardando el resultado en `public/cuidado-pc.jpg` (proporción 4:3, toma cenital/diagonal realista sobre mesa gris clara de unas manos con manga oscura limpiando suavemente con un pincel negro antiestático un cooler negro de CPU dentro de un gabinete abierto, junto a una bandeja metálica con tornillos y un destornillador celeste, fiel a la composición de la captura 3). Si por alguna razón fallara la generación, se usa un contenedor limpio con fallback SVG/gradiente oscuro para evitar imágenes rotas.

---

## 6. Arquitectura de Páginas y Componentes

### 6.1 Navegación (`Header.jsx`) y Pie (`Footer.jsx`)
- **Header (`bg-white/95 backdrop-blur-md border-b border-hairline sticky top-0 z-40`):**
  - Contenedor `max-w-[1140px] mx-auto px-6 h-[72px] flex items-center justify-between`.
  - Izquierda: `poltech-mark.svg` (`w-9 h-9 rounded-xl`) + wordmark `PolTech` en `font-display font-bold text-[17px] text-inkdark`.
  - Centro (desktop `md+`): links limpios `Servicios` (`#servicios`), `Cómo trabajamos` (`#como-trabajamos`), `Zonas` (`#zonas`), `Contacto` (`#contacto`) + accesos a herramientas (`Armado de PC` -> `/armado-pc` y `Mis armados` -> `/mis-armados` solo si `VITE_ENABLE_ARMADO === 'true'`; `Comparador` -> `/comparador-precios` solo si `VITE_ENABLE_COMPARADOR === 'true'`).
  - Derecha: botón `Consultar ↗` (`bg-navy text-white px-4 py-2.5 rounded-lg text-[13.5px] font-semibold`) apuntando a `/reservar`.
  - Móvil (`< md`): botón hamburguesa que abre un drawer blanco limpio (`bg-white border-l border-hairline`) con todos los enlaces anteriores + CTA `/reservar`.
- **Footer (`bg-navy text-white`):**
  - Contenedor `max-w-[1140px] mx-auto px-6 py-12`.
  - Fila superior (`flex justify-between items-center pb-8`): `poltech-mark.svg` (`w-7 h-7`) + `PolTech` a la izquierda; botón/enlace `Volver al inicio` a la derecha que hace scroll suave arriba (o navega a `/`).
  - Fila inferior (`border-t border-white/10 pt-6 flex flex-wrap justify-between gap-4 text-[13px] text-white/60`): `"Servicio técnico de PC en Argentina."` + nota discreta `"Precios en pesos argentinos, sujetos a revisión según el equipo."` a la izquierda y `"© 2026 PolTech"` a la derecha.

### 6.2 Home (`/`, `Home.jsx`) — Orden, proporciones y ritmo de secciones
Se alternan fondos para replicar el contraste exacto de Framer:

1. **Hero (`Hero.jsx`, `#inicio`, `bg-white`):**
   - Contenedor `max-w-[1140px] mx-auto px-6 py-16 md:py-24`.
   - Grid `grid-cols-1 lg:grid-cols-12 gap-12 items-center`:
   - Columna izquierda (`lg:col-span-7`):
     - H1 `hero-title text-[44px] sm:text-[58px] lg:text-[68px] text-inkdark`: `"Tu PC, sin complicaciones."`
     - Subtítulo (`text-slateink text-[17px] leading-relaxed max-w-[490px] mt-5`): `"Reparación, mantenimiento y armado de computadoras de escritorio. Te ayudamos a resolver el problema, sin vueltas."`
     - Acciones (`mt-8 flex items-center gap-6 flex-wrap`): botón `Consultar por mi PC ↗` (`to="/reservar"`, `bg-navy text-white px-5 py-3 rounded-lg text-sm font-semibold`) y enlace `Ver servicios` (`href="#servicios"`, `text-sm font-semibold text-inkdark hover:text-navy`).
   - Columna derecha (`lg:col-span-5 flex justify-center lg:justify-end`):
     - Contenedor `relative w-full max-w-[360px] aspect-square`: capa trasera desplazada (`absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] bg-cyanbrand`) + tarjeta frontal (`relative w-full h-full rounded-[28px] bg-navy flex items-center justify-center p-12 shadow-xl`) con el isotipo `poltech-mark.svg` grande centrado.
2. **Servicios (`Services.jsx`, `#servicios`, `bg-ice`):**
   - Contenedor `max-w-[1140px] mx-auto px-6 py-20 md:py-24`.
   - Cabecera en 2 columnas (`grid md:grid-cols-2 gap-6 items-end mb-12`): `"¿Qué necesita tu PC?"` (`section-title text-inkdark`) a la izquierda; `"Desde una falla que no te deja trabajar hasta una mejora para seguir usando tu equipo."` (`text-slateink text-[15.5px] md:text-right max-w-[380px] md:ml-auto`) a la derecha.
   - Lista de 3 filas con divisores `divide-y divide-hairline border-y border-hairline`: cada fila es un `grid grid-cols-[1fr_auto] md:grid-cols-[260px_1fr_auto] gap-4 md:gap-8 items-center py-8`:
     1. **Reparación y diagnóstico** — *"Si no enciende, se reinicia o muestra errores, revisamos hardware y software para encontrar la causa. También instalamos y configuramos sistemas operativos."* → botón circular blanco `w-10 h-10 rounded-full bg-white border border-hairline shadow-sm` con flecha `↗` (`to="/reservar"`).
     2. **Mantenimiento** — *"Limpieza interna, cambio de pasta térmica y revisión de la refrigeración para cuidar los componentes y su funcionamiento."* → botón circular blanco `↗` (`to="/reservar"`).
     3. **Armado y mejoras** — *"Armamos tu PC, evaluamos actualizaciones y optimizamos su rendimiento según lo que necesitás hacer con ella."* → botón circular blanco `↗` (`to="/armado-pc"` si `VITE_ENABLE_ARMADO === 'true'`, caso contrario `to="/reservar"`).
3. **Cuidado y Mantenimiento (`CuidadoPC.jsx`, `bg-navy text-white`):**
   - Contenedor `max-w-[1140px] mx-auto px-6 py-20 md:py-24`.
   - Grid `grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center`:
   - Izquierda (`md:col-span-5`): `/cuidado-pc.jpg` (`rounded-2xl object-cover w-full aspect-[4/3] shadow-2xl`).
   - Derecha (`md:col-span-7`): título `"Un poco de cuidado. Mucha diferencia."` (`font-display font-bold text-[34px] md:text-[42px] leading-[1.1] tracking-tight text-white`), párrafo `"El polvo acumulado y una refrigeración que no funciona bien pueden afectar tu PC. Una revisión a tiempo ayuda a entender qué necesita."` (`text-white/70`), frase destacada `"No se trata de cambiar todo. Se trata de cuidar lo que tenés."` (`text-white font-medium`) y enlace `Ver promos y servicios` (`href="#promos"`).
4. **Combos y Promos (`Promos.jsx`, `#promos`, `bg-white`):**
   - Mantiene título `"Combos con mejor precio"` y descripción en `text-inkdark` / `text-slateink`, presentando las 2 cards vigentes en estética clara (`bg-ice border border-hairline rounded-2xl p-7 relative overflow-hidden` con barra superior `h-1 bg-cyanbrand`):
     - `PROMO`: *Limpieza + sistema operativo + drivers* (`$30.000`) + enlace `Consultar ↗` a `/reservar`.
     - `COMPONENTES`: *Cooler / disipador líquido* (`$21.000 – $23.500`) + enlace `Consultar ↗` a `/reservar`.
5. **Proceso (`Proceso.jsx`, `#como-trabajamos`, `bg-ice`):**
   - Título centrado `"Así de simple."` (`text-inkdark`) + subtítulo `"Te contamos qué encontramos y qué opciones tenés antes de avanzar."` (`text-slateink`).
   - Grid de 3 columnas (`grid-cols-1 md:grid-cols-3 gap-8 mt-12`), cada una encabezada por una línea horizontal `h-[2px] w-full bg-cyanbrand mb-5`:
     - `Nos contás` — *"Qué le pasa a tu PC y para qué la usás. No hace falta que sepas de informática."*
     - `Lo revisamos` — *"Buscamos la causa y te explicamos el diagnóstico y el presupuesto, con palabras claras."*
     - `Lo resolvemos` — *"Con tu aprobación, hacemos el trabajo acordado y probamos el funcionamiento."*
6. **Zonas de Cobertura (`Zonas.jsx`, `#zonas`, `bg-white`):**
   - Mantiene los 13 barrios de CABA y el `iframe` de Google Maps (`cid=13551315628332628098`), adaptados a pills `bg-ice border border-hairline text-inkdark` y contenedor de mapa `rounded-2xl border border-hairline shadow-sm`.
7. **Comunidad (`RedesSociales.jsx` + `VideoInstagram.jsx`, `#comunidad`, `bg-ice`):**
   - Mantiene Instagram (`@poltech.arg`), TikTok (`@poltech.arg`) y el reproductor de `/videos/Reel.mp4`, actualizando las cards a `bg-white border border-hairline hover:border-cyanbrand rounded-2xl` y controles del video en estilo `navy`/`cyanbrand`.
8. **Banner CTA (`ContactoBanner.jsx`, `#contacto`, `bg-white`):**
   - Contenedor `max-w-[1140px] mx-auto px-6 py-16 md:py-20`.
   - Tarjeta ancha `bg-cyanbrand text-navy rounded-2xl p-8 md:p-12 grid md:grid-cols-12 gap-8 items-center`:
   - Izquierda (`md:col-span-7`): `"Hablemos de tu PC."` (`font-display font-bold text-[32px] md:text-[40px] tracking-tight`) + `"Contanos qué está pasando. Nosotros te ayudamos a encontrar por dónde empezar."` (`text-navy/80`).
   - Derecha (`md:col-span-5 flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3`):
     - Botón principal oscuro (`bg-navy text-white rounded-xl px-5 py-3 text-sm font-semibold`) hacia WhatsApp: `https://wa.me/5491139580738?text=Hola!%20Quiero%20consultar%20por%20mi%20PC` (*"WhatsApp de PolTech ↗"*).
     - Enlace/botón secundario (`border border-navy/25 text-navy hover:bg-navy/10 rounded-xl px-5 py-2.5 text-sm font-semibold`) hacia `/reservar` (*"Reservar turno online ↗"*).

### 6.3 Páginas Secundarias Públicas y CookieBanner
- **`CookieBanner.jsx`**: Modal claro (`bg-white border border-hairline text-inkdark rounded-2xl shadow-2xl`) con botón `bg-navy text-white` e ícono en badge `bg-ice border border-hairline`, manteniendo la clave `poltech_cookies_accepted` en `localStorage`.
- **`Reservar.jsx` (`/reservar`)**: Fondo `bg-white`, card del formulario `bg-ice border border-hairline rounded-2xl`, inputs blancos con `border-hairline focus:border-cyanbrand`, botón `bg-navy text-white` (`Confirmar turno`), Toast en variante clara/error legible. Mantiene intactas todas las validaciones, selector 24hs, límite diario en `localStorage`, evento `gtag` `generate_lead` y `POST /api/reservar`.
- **`Gracias.jsx` (`/gracias`)**: Fondo `bg-white`, mensaje de confirmación en `text-inkdark` / `text-slateink` y botón `bg-navy text-white` hacia `/`.
- **`ArmadoPC.jsx` (`/armado-pc`)**: Wizard modal claro (`bg-black/40 backdrop-blur-sm` + card `bg-white border border-hairline shadow-2xl`), selector superior de categorías en `bg-ice border-hairline` con categoría activa en `border-cyanbrand bg-white`, panel derecho de total en `bg-navy text-white` con botón WhatsApp en `bg-cyanbrand text-navy font-bold` y botón guardar en blanco/borde sutil, catálogo de productos con fondo limpio `bg-white border-hairline`. Toda la lógica de compatibilidad, multi-slot RAM/almacenamiento, auto-armado y cookies queda idéntica.
- **`Comparadorprecios.jsx` (`/comparador-precios`)**: Fondo `bg-white`, buscador con input claro y botón `bg-navy text-white`, botones de orden con estado activo en `border-cyanbrand bg-ice text-inkdark`, cards de resultados `bg-white border-hairline rounded-2xl` con imagen sobre `bg-ice` y enlace `Ver oferta →` en `text-[#0284C7]` / `text-navy`.
- **`MisArmados.jsx` (`/mis-armados`)**:
  - **Decisión tomada (gating de ruta):** La ruta `/mis-armados` se mantiene montada en `src/main.jsx` para no bloquear armados ya guardados en cookies; si `VITE_ENABLE_ARMADO !== 'true'`, se oculta el enlace del `Header` y en `MisArmados.jsx` el enlace superior `"‹ Volver al armador"` pasa a `"‹ Volver al inicio"` (`/`).
  - Estética: fondo `bg-white`, banner informativo ámbar claro legible (`bg-amber-50 border-amber-200 text-amber-900`), cards en `bg-ice border-hairline rounded-2xl`, botón WhatsApp `bg-navy text-white` y botón Eliminar en variante rojo suave.

---

## 7. Qué Queda a Criterio del Implementador

- Detalles finos de espaciado (`py-*`, `gap-*`) y estados hover/transición entre breakpoints móviles y desktop.
- Comportamiento de cierre automático del drawer móvil y scroll suave al hacer clic en enlaces `#ancla` desde rutas secundarias (`/reservar` -> `/#servicios`).
- Verificación de compilación (`npm run build`) y revisión visual en navegador de `/`, `/reservar`, `/gracias`, `/armado-pc`, `/comparador-precios`, `/mis-armados` y `/personal`.
