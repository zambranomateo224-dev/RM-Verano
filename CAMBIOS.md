# CAMBIOS — RM Verano

## Versión 1.1 — 12 de noviembre de 2026 (Entrega E3)

### Contenido y estructura
- Se completaron las cinco páginas definidas en el brief: Inicio, Colección, Nosotros, Inspiración y Contacto.
- Inicio incluye hero, colección destacada, categorías, esencia de marca y llamada a la acción.
- Colección incluye introducción, filtros funcionales por categoría, grilla de tres productos, enlaces a detalles, bloque de novedades y CTA.
- Nosotros incluye historia, valores, materiales y recomendaciones de cuidado, además de CTA.
- Inspiración incluye artículos editoriales, consejos, galería visual y CTA.
- Contacto incluye correo, enlaces a Instagram y TikTok, ubicación general en Ecuador y CTA.
- Se mantiene el contenido de marca y no se inventan precios ni disponibilidad.

### Diseño y experiencia
- Se conserva la identidad del plan: paleta (#F7F3EA, #FFFFFF, #242820, #5F6258, #D8D2C6 y #B85C38), tipografía DejaVu Sans, logotipo, esquinas de 8 px y ancho máximo de 1180 px.
- Se mantiene el encabezado fijo, menú de escritorio y menú desplegable en móvil.
- Se mantiene un pie de página común en las cinco páginas, con navegación y apartados informativos de Privacidad y Términos.
- Se adaptaron las grillas y controles para anchos de 360 px, 768 px y 1280 px.
- Se añadieron animaciones sutiles y respeto por `prefers-reduced-motion`.

### Accesibilidad
- Cada página tiene un único H1.
- Se añadieron textos alternativos descriptivos a las imágenes de contenido.
- Se incorporó un enlace para saltar al contenido principal.
- Se reforzaron los estados de foco visible para enlaces, botones y controles.
- Los filtros usan botones con `aria-pressed` y un estado de resultados con `aria-live`.
- El menú móvil comunica su estado mediante `aria-expanded` y `aria-controls`.
- Se conservaron colores de texto y botones con contraste previsto conforme al plan; verificar nuevamente en el dispositivo de presentación.

### Código y compilación
- Se ordenó `src/main.js` por componentes compartidos, páginas y comportamiento interactivo.
- Se mantuvo `src/style.css` como hoja de estilos central.
- El comando `npm run build` genera la carpeta `dist/` con las cinco páginas y recursos necesarios.
- El ZIP contiene fuentes, recursos, documentación y versión compilada; no contiene `node_modules`.

### Limitaciones conocidas antes de publicación real
- RM Verano es una marca ficticia para un proyecto académico.
- `hola@rmverano.example` y los perfiles generales de Instagram y TikTok son demostrativos; deben reemplazarse si la marca se publica.
- Los apartados de Privacidad y Términos son informativos para el prototipo académico y no sustituyen asesoría legal.
- No se implementó procesamiento de pagos, inventario ni almacenamiento de suscripciones.


## Versión 1.2 — 25 de noviembre de 2026 (TC1: Complementos)
- Se incorporó favicon en formatos ICO, SVG y PNG dentro de `public/`.
- Se creó un ícono cuadrado de marca para Google de 48 × 48 px y variantes de 96, 192 y 512 px.
- Se diseñó una imagen Open Graph de 1200 × 630 px con identidad visual RM Verano.
- Se añadieron metadatos Open Graph completos (tipo, título, descripción, URL, imagen, dimensiones y texto alternativo) en las cinco páginas.
- Se añadieron metadatos para tarjetas de Twitter y enlaces canonical.
- Se documentó el reemplazo del dominio provisional por la URL real del sitio al publicarlo.


## Versión 1.2 — 16 de diciembre de 2026 (Proyecto 3)

### Truco adaptado a RM Verano
- Se añadió en la página Colección el generador interactivo “Arma tu look de verano”.
- El botón “Sorpréndeme con un look” selecciona al azar una de tres combinaciones construidas con los productos reales del catálogo.
- El resultado muestra el nombre del look, una breve recomendación y un enlace a las prendas relacionadas.
- El resultado se anuncia con `aria-live`; el componente se adapta a celular y escritorio. No es un botón decorativo: cada clic genera una recomendación visible.

### Ajustes del plan
- Se amplió `plan.pdf` con la funcionalidad nueva, su propósito, comportamiento, ubicación y criterios visuales, manteniendo la identidad de marca definida en el plan original.

### GitHub y compilación
- Se incorporó un flujo de GitHub Actions para compilar el sitio y publicar `dist/` en GitHub Pages en cada push a `main`.
- Se verificó la generación de las cinco páginas y los recursos estáticos con `npm run build`.
- Los cambios de esta versión se registran en un commit nuevo.

## E2 — Publicado + SEO

- Cinco páginas renderizadas como HTML estático con título, descripción y canonical únicos; se conserva el diseño y los recursos.
- Dominio previsto: `https://rm-verano.pages.dev/` (configurable con SITE_URL).
- Generación de sitemap XML, robots.txt, redirecciones de rutas antiguas y página 404 con noindex.
- Seis cabeceras HTTP mediante public/_headers para Cloudflare Pages; calificación pendiente hasta comprobar el sitio publicado.
- Compilación en raíz para Cloudflare y prefijo de GitHub Pages en el workflow existente.
- Detalles de productos desplegables y generador de looks con enlaces a todas las prendas de cada combinación.
- Validaciones locales: compilación, estructura SEO, rutas, recursos, filtros, menú y generador con DOM.
- Search Console y calificación de seguridad requieren pruebas después de publicar.
