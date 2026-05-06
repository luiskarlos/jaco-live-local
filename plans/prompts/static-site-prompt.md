# Prompt: Sitio estático bilingüe — Local 1A, Live Jacó

## Objetivo
Crear un sitio web estático de una sola página (landing) **bilingüe (español e inglés)** para promocionar el alquiler del **Local 1A** en el proyecto Live Jacó. El sitio debe convencer a un negocio interesado — local o extranjero — de contactar a la propietaria.

## Contexto del proyecto
- Live Jacó es un proyecto de uso mixto en Jacó, Costa Rica. Más info: https://www.livejaco.com/contents/ubicacion
- El Local 1A es uno de los locales comerciales en planta baja del proyecto.
- El archivo `Local 1A.pdf` (en este folder) es el addendum del contrato e incluye el plano arquitectónico oficial del local. Úsalo como referencia visual y para extraer las dimensiones que aparecen en el plano (terraza, área comercial, área de servicio, etc.).
- En este folder también hay imágenes del local y del proyecto. Úsalas como galería; intenta detectar cuáles muestran (a) el local por dentro, (b) la fachada/entrada, (c) el plano, (d) renders del proyecto.
- **Audiencia bilingüe**: Jacó es un destino turístico con fuerte presencia de extranjeros (norteamericanos y europeos) que invierten o abren negocios. El sitio debe servirles tanto a ellos como a inversionistas costarricenses.

## Requerimientos de idioma
- Todo el contenido debe existir en **español (default)** e **inglés**.
- Selector de idioma visible en el header (ES / EN), persistente entre secciones.
- Detección automática del idioma del navegador en la primera visita (`navigator.language`); si empieza con `es` → español, de lo contrario → inglés. Guardar la preferencia del usuario en `localStorage` para visitas posteriores.
- URLs limpias para cada idioma: `/` o `/es/` para español, `/en/` para inglés. Alternativamente, una sola página con i18n por JavaScript que actualice el `lang` del `<html>` y todos los textos.
- Incluir etiquetas `<link rel="alternate" hreflang="es">` y `hreflang="en">` para SEO.
- Las traducciones deben sonar naturales, no literales. Ejemplo: "Local Comercial" → "Commercial Space" o "Retail Space" (no "Local").
- Los CTAs de WhatsApp deben llevar el mensaje pre-llenado en el idioma activo.

## Hechos del local (incluir tal cual, traducir al inglés)
- Identificador: Local 1A / Unit 1A
- Ubicación: Live Jacó, sobre la calle principal de entrada a Jacó / on the main road into Jacó.
- Área frontal de uso comercial (terraza) / front commercial area (terrace).
- Plano y dimensiones específicas en `Local 1A.pdf` — extraer y mostrar.

## Ventajas competitivas (destacar visualmente, en ambos idiomas)
1. **Esquina sin restricciones de paso / Corner unit with no walkway restrictions.** Por ser el local del extremo, el área frontal del 1A puede usarse libremente; los demás locales también tienen área frontal pero deben mantener libre el paso peatonal. El 1A no tiene esa restricción → más metros utilizables, posibilidad real de terraza con mesas, exhibición de producto, etc.
2. **Visibilidad sobre la vía principal / High visibility on Jacó's main entry road.** Live Jacó está sobre la calle de entrada a Jacó, lo que asegura tráfico vehicular y peatonal constante.
3. **Flexibilidad de arrendamiento / Flexible lease terms.** Cuotas reducidas durante los primeros meses para facilitar el arranque del negocio. (No comprometer cifras específicas; solo mencionar la flexibilidad e invitar a conversar.)
4. **Sitio web estático incluido / Free static website included.** Como parte del alquiler ofrecemos un sitio web estático para el negocio del inquilino.

## Contacto
- Nombre: Alicia Salazar
- Teléfono / WhatsApp: +506 8993-6163
- CTA principal: "Contactar por WhatsApp" / "Message on WhatsApp" → `https://wa.me/50689936163`
  - Mensaje pre-llenado ES: *"Hola Alicia, me interesa el Local 1A en Live Jacó."*
  - Mensaje pre-llenado EN: *"Hi Alicia, I'm interested in Unit 1A at Live Jacó."*
- CTA secundario: "Llamar" / "Call" → `tel:+50689936163`

## Estructura sugerida del sitio (una sola página, secciones con anclas)
1. **Hero**: imagen amplia del proyecto + título + subtítulo con ubicación + selector ES/EN + CTA WhatsApp.
2. **Por qué este local / Why this space**: las 4 ventajas en tarjetas con íconos.
3. **El local / The space**: galería de fotos (interior, fachada, terraza) con lightbox.
4. **Plano y dimensiones / Floor plan & dimensions**: imagen del plano + lista de áreas con medidas (en m² y, opcionalmente, ft² para la versión EN).
5. **Ubicación / Location**: mapa de Google Maps embebido + por qué importa la ubicación.
6. **Sobre Live Jacó / About Live Jacó**: párrafo corto + enlace a https://www.livejaco.com.
7. **Condiciones / Lease terms**: flexibilidad inicial + sitio web incluido.
8. **Contacto / Contact**: nombre, teléfono, botones WhatsApp/Llamar.

## Requerimientos técnicos
- HTML/CSS/JS estático, sin frameworks pesados ni build step. Un solo `index.html` o pocos archivos.
- i18n implementado con un objeto JS `translations = { es: {...}, en: {...} }` y atributos `data-i18n="key"` en el HTML, o con dos archivos HTML (`index.html` y `en/index.html`) — elegir el enfoque más mantenible.
- Mobile-first y responsive.
- Carga rápida: imágenes optimizadas (`loading="lazy"`, WebP cuando sea posible).
- SEO básico bilingüe: `<title>`, meta description y Open Graph en ambos idiomas; `hreflang` correctamente configurado.
- Accesibilidad: alt text en ambos idiomas, contraste adecuado, navegación por teclado.
- Listo para desplegar en GitHub Pages, Netlify o Cloudflare Pages.

## Estilo visual
- Limpio, moderno, con sensación tropical/costera sutil. Tipografía sans-serif legible. Paleta inspirada en Live Jacó si se puede inferir de su sitio; si no, tonos arena / azul mar / verde palmera con buen contraste.
- Fotos como protagonistas, texto al servicio de las imágenes.

## Entregable
Carpeta lista para publicar con:
- `index.html`
- `/css`
- `/js`
- `/images`
- `/locales` (si se separan los textos)
- `README.md` corto explicando cómo desplegar, cómo cambiar imágenes/textos, y cómo agregar/editar traducciones.
