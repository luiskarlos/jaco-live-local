# Local 1A — Live Jacó · Sitio web

Landing bilingüe (ES default, EN) para promocionar el alquiler del Local 1A en el proyecto Live Jacó. HTML/CSS/JS estático sin build step.

## Estructura

```
site/
├── index.html          ← Versión en español (idioma default)
├── en/index.html       ← Versión en inglés
├── css/style.css       ← Estilos compartidos
├── js/main.js          ← Toggle de idioma, lightbox, conversión m²↔ft²
├── images/             ← Imágenes optimizadas (las que usa el sitio)
│   ├── hero.{jpg,webp}
│   ├── og-image.jpg
│   ├── floor-plan.png
│   └── gallery/        ← 7 fotos × (1600w + 600w) × (jpg + webp) = 28 archivos
├── robots.txt
└── sitemap.xml
```

Las fotos originales (5–6 MB c/u) están en `../images/original/` fuera de esta carpeta y **no se sirven**. El PDF original `../Local 1A.pdf` tampoco se publica porque contiene cédulas y datos contractuales.

## Correr localmente

```bash
cd site
python3 -m http.server 8080
# → http://localhost:8080/         (ES)
# → http://localhost:8080/en/      (EN)
```

Cualquier servidor estático funciona (npx serve, caddy file-server, etc.).

## Despliegue

### GitHub Pages
1. Inicializar el repo (si aún no lo está) y pushear `site/` a `main`.
2. Settings → Pages → Source: `main` branch, folder: `/site` (si la raíz del repo contiene varias carpetas) o `/` si publicás solo `site/`.
3. Activar HTTPS.

### Netlify
- Drag & drop del folder `site/` en https://app.netlify.com/drop, o
- Conectar el repo y poner `site` como Publish directory.

### Cloudflare Pages
- Conectar el repo, build command vacío, output directory `site`.

## Cómo editar

### Cambiar textos
Los textos están embebidos en cada HTML. Edita directamente:
- Español: `site/index.html`
- Inglés: `site/en/index.html`

La fuente única consolidada con keys está en `../plans/content.md` (referencia).

### Cambiar el contacto de WhatsApp
Buscar `wa.me/50689936163` en los dos archivos HTML y reemplazar el número. El mensaje pre-llenado va en el parámetro `?text=` (URL-encoded).

### Reemplazar / agregar fotos
1. Poner la nueva foto en `images/original/` (fuera de `site/`).
2. Re-correr el script `optimize_images.py` (en la raíz del proyecto) ajustando `PHOTO_MAP` con el nuevo slug y descripción.
3. Agregar el bloque `<button class="gallery__item">…</button>` en ambos HTML (sección galería).
4. Si querés cambiar la foto del hero, editar `HERO_SOURCE` en el script y re-correr.

### Cambiar paleta de colores
Las variables CSS están en `css/style.css` al inicio (`:root { --c-primary, --c-accent, --c-sand, … }`). Cambiar ahí afecta todo el sitio.

### Cambiar idioma default
Hoy `/` es ES y `/en/` es EN, con auto-detección por `navigator.language`. Si querés invertirlo, mover el contenido de `en/index.html` a `index.html` y viceversa, y ajustar los scripts inline en `<head>` que hacen el redirect.

### Mapa
El embed apunta a `https://www.google.com/maps?q=Live+Jaco+Costa+Rica`. Si conseguís coordenadas exactas reemplazá por `?q=9.6166,-84.6291` (lat,lng) o por la URL embed oficial generada desde Google Maps → Compartir → Insertar mapa.

## Verificaciones manuales antes de publicar

- Probar en mobile (375×667) y desktop (1280+).
- Probar el toggle ES/EN — debería preservar la sección actual.
- Probar el botón de WhatsApp — debería abrir wa.me con el mensaje pre-llenado.
- Probar el lightbox de la galería con teclado (← → Esc) y con touch swipe en mobile.
- Compartir la URL en WhatsApp/Slack/X y verificar que la imagen Open Graph se ve.

## Confidencialidad

- **No publicar** `Local 1A.pdf` — contiene cédulas y datos del contrato.
- El plano que se muestra (`images/floor-plan.png`) ya está recortado para incluir solo la parte arquitectónica.

## Créditos

- Diseño y desarrollo: este sitio.
- Proyecto Live Jacó: Meta Kapitales — https://www.livejaco.com
- Contacto del local: Alicia Salazar, +506 8993-6163
