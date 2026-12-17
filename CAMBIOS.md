
# CAMBIOS — RM Verano

## Versión 1.1 — 12 de noviembre de 2026 (Entrega E3)

### Contenido y estructura
- Se completaron las cinco páginas: Inicio, Colección, Nosotros, Inspiración y Contacto.
- Inicio incluye hero, colección destacada, categorías, esencia de marca y llamada a la acción.
- Colección incluye filtros funcionales por categoría, grilla de productos, novedades y CTA.
- Nosotros incluye historia, valores, materiales y recomendaciones de cuidado.
- Inspiración incluye artículos editoriales, consejos y galería visual.
- Contacto incluye correo, redes sociales, ubicación general en Ecuador y CTA.
- Se mantiene el contenido de marca sin inventar precios ni disponibilidad.

### Diseño y experiencia
- Se conserva la identidad visual: paleta (#F7F3EA, #FFFFFF, #242820, #5F6258, #D8D2C6 y #B85C38).
- Se mantiene DejaVu Sans, logotipo, esquinas de 8 px y ancho máximo de 1180 px.
- Se conserva el encabezado fijo, menú de escritorio y menú móvil.
- Se mantiene el pie de página común.
- Se adaptaron las grillas para 360 px, 768 px y 1280 px.
- Se añadieron animaciones sutiles y soporte para prefers-reduced-motion.

### Accesibilidad
- Cada página tiene un único H1.
- Se añadieron textos alternativos a las imágenes.
- Se incorporó un enlace para saltar al contenido principal.
- Se reforzaron los estados de foco visible.
- Los filtros usan aria-pressed y aria-live.
- El menú móvil comunica su estado mediante aria-expanded y aria-controls.

### Código y compilación
- Se organizó src/main.js por componentes y comportamientos.
- Se mantuvo src/style.css como hoja central.
- npm run build genera dist/ con las cinco páginas y recursos.
- El ZIP contiene fuentes, recursos y documentación, sin node_modules.

### Limitaciones
- RM Verano es una marca ficticia para un proyecto académico.
- El correo y perfiles de redes son demostrativos.
- Privacidad y Términos son informativos.
- No se implementaron pagos, inventario ni suscripciones.

## Versión 1.2 — 25 de noviembre de 2026 (TC1: Complementos)

- Se incorporó favicon en formatos ICO, SVG y PNG.
- Se creó un ícono cuadrado de marca para Google de 48 × 48 px y variantes de 96, 192 y 512 px.
- Se diseñó una imagen Open Graph de 1200 × 630 px.
- Se añadieron metadatos Open Graph completos en las cinco páginas.
- Se añadieron tarjetas de Twitter y enlaces canonical.
- Se documentó el reemplazo del dominio provisional por la URL real.

## Versión 1.3 — 16 de diciembre de 2026 (Proyecto 3)

### Truco adaptado a RM Verano
- Se añadió en Colección el generador interactivo "Arma tu look de verano".
- El botón "Sorpréndeme con un look" selecciona aleatoriamente una de tres combinaciones construidas con productos del catálogo.
- El resultado muestra el nombre del look, una recomendación y enlaces a las prendas relacionadas.
- El resultado se anuncia con aria-live y se adapta a celulares y escritorios.
- Cada clic genera una recomendación visible.

### Ajustes del plan
- Se actualizó plan.pdf con la nueva funcionalidad, su propósito, comportamiento, ubicación y criterios visuales.

### GitHub y compilación
- Se incorporó GitHub Actions para compilar el sitio y publicar dist/ en GitHub Pages.
- Se verificó la generación de las cinco páginas y los recursos estáticos con npm run build.
- Los cambios se registran en un commit nuevo.
