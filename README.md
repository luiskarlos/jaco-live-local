# Local 1A — Live Jacó

Sitio web estático bilingüe (ES / EN) para promocionar el alquiler del Local 1A en el proyecto [Live Jacó](https://www.livejaco.com), Jacó, Costa Rica.

**Live URL** (después de configurar GitHub Pages): https://luiskarlos.github.io/jaco-live-local/docs/

## Estructura

```
jaco-live-local/
├── docs/                  ← El sitio web. Esto es lo que se publica.
│   ├── index.html         ← Versión en español (default)
│   ├── en/index.html      ← Versión en inglés
│   ├── css/style.css
│   ├── js/main.js
│   ├── images/            ← Imágenes optimizadas
│   ├── README.md          ← Doc detallada del sitio
│   ├── robots.txt
│   └── sitemap.xml
└── plans/                 ← Documentación del proyecto (no se publica)
    ├── implementation-plan.md
    ├── content.md
    ├── asset-inventory.md
    └── prompts/
```

> **Privacidad:** el archivo `Local 1A.pdf` (addendum del contrato) contiene cédulas y datos contractuales — está en `.gitignore` y **no se commitea** al repo público. Solo se publica el plano arquitectónico ya recortado en `docs/images/floor-plan.png`.

## Correr localmente

```bash
cd site
python3 -m http.server 8080
# → http://localhost:8080/         (ES)
# → http://localhost:8080/en/      (EN)
```

## Desplegar con GitHub Pages

1. Settings → Pages → Source: **Deploy from a branch**.
2. Branch: `main` · Folder: `/` (root) · Save.
3. La home queda en `https://luiskarlos.github.io/jaco-live-local/docs/`.

Si querés que la URL sea `https://luiskarlos.github.io/jaco-live-local/` (sin el `/docs/` al final), tenés dos opciones:

- **Opción A (recomendada):** mover el contenido de `docs/` a la raíz del repo. Más limpio.
- **Opción B:** crear un workflow de GitHub Actions que copie `docs/` a la rama `gh-pages`. Más sofisticado.

## Otros hosts

- **Netlify:** drag-and-drop el folder `docs/` en https://app.netlify.com/drop, o conectar el repo y poner `docs` como Publish directory.
- **Cloudflare Pages:** conectar el repo, build command vacío, output directory `docs`.

## Editar el sitio

Ver [`docs/README.md`](docs/README.md) para detalles de cómo cambiar textos, imágenes, colores, traducciones y contacto de WhatsApp.

## Contacto del local

Alicia Salazar — +506 8993-6163 — [WhatsApp](https://wa.me/50689936163)
