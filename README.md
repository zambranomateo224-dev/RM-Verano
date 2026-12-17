# RM Verano — Proyecto 3 · E2 Publicado + SEO

Sitio estático de la marca ficticia RM Verano, con cinco páginas y el generador de looks de la entrega anterior.

## Ejecutar y compilar

Requiere Node.js 18 o superior. No necesita instalar dependencias.

```powershell
npm.cmd run dev
```

Abre http://localhost:4173/. Para generar el sitio de producción:

```powershell
npm.cmd run build
```

El resultado está en `dist/` (no se sube a GitHub). Cada página se genera con contenido HTML, enlaces canónicos, título y descripción únicos. Se generan `dist/sitemap.xml` y `dist/robots.txt`; `public/_headers` y `public/_redirects` se copian al resultado.

## Publicar E2 en Cloudflare Pages (con GitHub)

1. Abre la carpeta del proyecto extraído en VS Code. Comprueba con `git log --oneline -4` que existe el commit E2.
2. Ejecuta `git remote -v` y comprueba que el destino es el repositorio autorizado de RM Verano. El original es https://github.com/zambranomateo224-dev/RM-Verano.
3. Ejecuta `git push -u origin main`. Si la rama remota tiene cambios nuevos, no fuerces el push: revísalos antes.
4. En Cloudflare, entra a **Workers & Pages > Create application > Continue to Pages > Connect GitHub** y selecciona RM-Verano.
5. Configura el nombre del proyecto `rm-verano`, rama `main`, framework **None**, Build command `npm run build`, Build output directory `dist`. Deja el directorio raíz vacío si package.json está en el nivel principal.
6. Pulsa **Save and Deploy**. Si Cloudflare asigna otro dominio, añade la variable de entorno de producción `SITE_URL` con el dominio real HTTPS (incluye solo el dominio, no una ruta) y vuelve a desplegar. La configuración inicial usa https://rm-verano.pages.dev/.
7. Abre el dominio público que muestra Cloudflare. Comprueba sus cinco páginas, `/robots.txt` y `/sitemap.xml`.
8. Analiza la URL pública en https://securityheaders.com/. El archivo _headers está configurado para la nota exigida; la calificación efectiva debe verificarse en línea.

## Google Search Console

- En https://search.google.com/search-console/, añade la propiedad con prefijo URL del dominio público real.
- Descarga el archivo HTML de verificación de Google y cópialo a `public/` sin modificar su nombre ni su contenido; haz `git add public/`, `git commit -m "Verificación Search Console"`, `git push`. Espera el despliegue de Cloudflare y verifica.
- En **Sitemaps**, introduce `sitemap.xml` y envíalo.
- En **Inspección de URLs**, pega la URL principal, prueba la URL publicada y solicita indexación si aún no está indexada. Google decide cuándo indexar.
- Guarda las tres capturas reales: propiedad verificada, sitemap enviado/procesado e inspección de URL. Guarda también la captura de la nota de Security Headers.

## GitHub Pages

El flujo anterior de GitHub Actions se mantiene y compila bajo `/RM-Verano/` con rutas compatibles. El canonical apunta al dominio principal de Cloudflare. Si se publica solo en GitHub Pages, las cabeceras de `_headers` no se aplican de la misma manera.

## Funcionalidades

En Colección están los filtros, los detalles desplegables y el generador de looks con enlaces a las prendas correspondientes. El correo y las redes son demostrativos; el sitio académico no representa una tienda activa.
