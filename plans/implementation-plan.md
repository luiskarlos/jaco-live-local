# Plan de implementación — Sitio estático Local 1A, Live Jacó

## Inventario de assets (verificado)
- `Local 1A.pdf` — addendum del contrato con plano arquitectónico (página 1).
- `images/` — 7 fotografías a 4080×3072 px (≈3–6 MB cada una). Aún sin etiquetar; deben clasificarse en la Fase 1.
  - `PXL_20260425_192449614.MP.jpg`
  - `PXL_20260425_192501083.MP.jpg`
  - `PXL_20260425_192509769.MP.jpg`
  - `PXL_20260425_192520462.jpg`
  - `PXL_20260425_192534451.jpg`
  - `PXL_20260425_192558193.MP.jpg`
  - `PXL_20260425_192607919.jpg`

## Decisiones de arquitectura (tomadas antes de construir)

**Enfoque i18n: dos archivos HTML (ES + EN) compartiendo CSS/JS.**
Razón: SEO real (cada idioma tiene su propia URL indexable con `hreflang`), simplicidad de hosting (cualquier static host lo soporta), y no requiere build step. La duplicación de markup se compensa con CSS/JS/imágenes compartidos.
- `/` (default) → Español
- `/en/` → English
- Toggle ES/EN en el header conmuta entre las dos URLs preservando la sección actual (`#hero`, `#galeria`, etc., con anclas equivalentes en ambos idiomas).
- Detección automática solo en la primera visita: si `navigator.language` no empieza con `es` y el visitante llega a `/`, redirigir a `/en/`. Guardar elección manual en `localStorage` para evitar redirecciones futuras.

**Stack:** HTML5 + CSS3 (custom properties, grid, flex) + JS vanilla. Sin frameworks. Sin build step.

**Hosting objetivo:** GitHub Pages, Netlify o Cloudflare Pages (todos soportan la estructura tal cual).

## Estructura final del proyecto
```
jaco-live-local/
├── index.html              # Español (default)
├── en/
│   └── index.html          # English
├── css/
│   └── style.css           # Compartido
├── js/
│   └── main.js             # i18n toggle, gallery, smooth scroll
├── images/
│   ├── original/           # Fotos originales sin tocar
│   ├── hero.jpg            # 1920w optimizada
│   ├── gallery/            # Versiones 1600w + thumbnails 600w
│   ├── floor-plan.png      # Extraída del PDF
│   └── og-image.jpg        # 1200×630 para Open Graph
├── Local 1A.pdf            # Mantener para descarga directa
├── plans/                  # Documentación del proyecto
├── README.md               # Despliegue + cómo editar
└── robots.txt + sitemap.xml
```

## Fases de implementación

### Fase 1 — Discovery y preparación de assets
1. **Clasificar las 7 fotografías** abriendo cada una y etiquetándola: interior, fachada, terraza, vista exterior, render, etc. Renombrar en una hoja de mapeo (no tocar originales todavía).
2. **Extraer plano del PDF** (`Local 1A.pdf` página 1) como PNG de buena resolución → `images/floor-plan.png`.
3. **Investigar livejaco.com** para derivar paleta y tipografía oficiales del proyecto. Si no hay acceso, usar paleta tropical sugerida en el prompt.
4. **Extraer dimensiones del plano** (terraza, área comercial, área de servicio en m²) para mostrarlas en la sección "Plano y dimensiones".
5. **Obtener coordenadas de Live Jacó** (lat/lng o dirección exacta) para embed de Google Maps.
6. **Optimizar imágenes**:
   - Hero: 1920px de ancho, JPEG calidad 80, ~200–300 KB.
   - Galería: dos tamaños — 1600w (para lightbox) y 600w (thumbnail).
   - Convertir a WebP con fallback JPEG vía `<picture>`.
   - Generar `og-image.jpg` (1200×630) recortado del hero.
   - Mantener originales en `images/original/` por si hacen falta después.

### Fase 2 — Contenido y traducciones
1. Redactar la copia en español para las 8 secciones, basada en los hechos del prompt.
2. Traducir al inglés con tono natural (no literal). "Local Comercial" → "Commercial Space" o "Retail Space"; "Esquina sin restricciones" → "Corner unit, no walkway restrictions"; etc.
3. Mantener todos los textos en un solo lugar (`/locales/es.json` y `/locales/en.json`) para futura edición, aunque el HTML final los tenga embebidos. Esto facilita ediciones futuras.
4. Redactar dos versiones del mensaje pre-llenado de WhatsApp (ya definidas en el prompt).
5. Escribir alt text descriptivo en ambos idiomas para cada imagen.

### Fase 3 — HTML base (versión ES)
1. Crear `index.html` con `lang="es"`, meta viewport, charset, y meta SEO básico.
2. Maquetar las 8 secciones con HTML semántico (`<header>`, `<main>`, `<section>`, `<footer>`).
3. Incluir links a `/en/` con `hreflang="en"` y `<link rel="alternate" hreflang="x-default" href="/">`.
4. Open Graph + Twitter Cards apuntando a `og-image.jpg`.
5. CTAs de WhatsApp y teléfono con los `href` correctos:
   - `https://wa.me/50689936163?text=Hola%20Alicia%2C%20me%20interesa%20el%20Local%201A%20en%20Live%20Jac%C3%B3.`
   - `tel:+50689936163`

### Fase 4 — CSS (mobile-first)
1. Variables CSS para paleta, tipografía y espaciado.
2. Layout mobile-first; breakpoints en 640px, 1024px.
3. Hero a pantalla completa en mobile, imagen de fondo con overlay para legibilidad.
4. Grid de tarjetas para "Por qué este local" (1 col mobile, 2 cols tablet, 4 cols desktop).
5. Galería: grid responsivo de thumbnails.
6. Tipografía: pareja sans-serif (heading + body). Considerar Inter, Manrope o similar de Google Fonts (o variable system stack para evitar request externo).
7. Respetar `prefers-reduced-motion` para animaciones.

### Fase 5 — JavaScript
1. **Toggle de idioma** en el header: enlace directo a `/en/` o `/` que también guarda la elección en `localStorage` antes de navegar.
2. **Auto-detección al cargar**: si es la primera visita (sin valor en `localStorage`) y `navigator.language` no empieza con `es`, redirigir de `/` → `/en/` (y viceversa de `/en/` → `/` solo si el navegador es español y nunca eligió manualmente).
3. **Lightbox de galería**: vanilla JS, sin librerías. Soporte teclado (← → Esc) y swipe en mobile.
4. **Smooth scroll** para anclas internas.
5. **Lazy loading**: nativo con `loading="lazy"` en `<img>`.

### Fase 6 — Versión EN
1. Copiar `index.html` a `en/index.html`.
2. Cambiar `lang="en"`, traducir todos los textos visibles, alt text y meta tags.
3. Actualizar enlaces internos y `hreflang` en cada uno.
4. Mensaje pre-llenado de WhatsApp en inglés.
5. Misma estructura de anclas que la versión ES para que el toggle preserve la sección actual.

### Fase 7 — SEO, accesibilidad y pulido
1. `robots.txt` permisivo y `sitemap.xml` con ambas URLs.
2. Validar contraste WCAG AA para todos los textos sobre fondos.
3. Verificar foco visible en todos los elementos interactivos.
4. `aria-label` en botones de icono (WhatsApp, Llamar, toggle de idioma, controles del lightbox).
5. Validar HTML con W3C validator (mental check).
6. Probar `prefers-color-scheme` (decidir si se soporta dark mode o no — recomendado: no, para mantener simple).

### Fase 8 — Documentación y despliegue
1. `README.md` con:
   - Descripción del sitio.
   - Cómo correrlo localmente (`python -m http.server 8000`).
   - Cómo desplegar en GitHub Pages, Netlify y Cloudflare Pages.
   - Cómo editar textos (apuntar a los archivos en `/locales/` o directamente al HTML).
   - Cómo agregar/reemplazar imágenes.
   - Cómo cambiar el contacto de WhatsApp.
2. `.gitignore` para `.DS_Store` y demás.

### Fase 9 — Verificación final
1. Abrir el sitio localmente y probar cada sección manualmente.
2. Probar en viewport mobile (375px), tablet (768px) y desktop (1440px).
3. Verificar que los CTAs de WhatsApp abren con el mensaje correcto en el idioma actual.
4. Verificar que el toggle ES/EN preserva el ancla.
5. Verificar que `loading="lazy"` y los tamaños de imagen no causan layout shift (definir `width` y `height` explícitos).
6. Probar el lightbox de galería con teclado y swipe.
7. Inspeccionar meta tags con vista de fuente; verificar `hreflang` en ambas páginas.
8. Spot-check de traducciones para errores comunes (false friends, gerundios mal usados).

## Riesgos y preguntas abiertas

1. **Branding de Live Jacó**: si no se puede acceder al sitio oficial para extraer la paleta, usar paleta sugerida (arena/azul mar/verde palmera) y dejarlo claro en el README como "personalizable".
2. **Coordenadas exactas para el mapa**: si no se puede determinar con precisión, usar dirección textual y un mapa centrado en Jacó con marcador aproximado, o usar el embed iframe de Google Maps con la búsqueda "Live Jacó" directamente.
3. **Dimensiones del plano**: el plano del PDF muestra cotas (8.40, 6.20, etc.), pero confirmar con Luis cuáles corresponden a cuál área antes de publicar números específicos.
4. **Nombres de las fotos**: los archivos PXL_… no dicen qué muestran. Hay que abrirlas y categorizarlas — esto es trabajo manual de unos minutos pero indispensable.
5. **Confidencialidad del PDF**: el `Local 1A.pdf` es un addendum contractual con cédulas y nombres. **No publicar el PDF en el sitio**; usar solo el plano extraído como imagen y nada más. Anotar esto explícitamente.

## Próximos pasos sugeridos
Si el plan se aprueba, ejecutar las fases en orden. La Fase 1 (discovery + assets) es la más pesada porque requiere abrir cada foto y decidir su rol. Las fases 3–6 (HTML/CSS/JS y versión EN) son donde se construye el sitio en sí. Las fases 7–9 son pulido y verificación.

Tiempo estimado total: 2–3 sesiones de trabajo si se hace en orden. Posible MVP funcional en una sola sesión si se simplifica (sin lightbox, sin auto-detect de idioma, sin mapa embed).
