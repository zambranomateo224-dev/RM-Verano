# RM Verano — Sitio web (Proyecto 2 UIDE, Entrega E3)

Sitio web estático multipágina de la marca ficticia RM Verano.

## Páginas
- `index.html` — Inicio
- `coleccion.html` — Colección (incluye filtros interactivos)
- `nosotros.html` — Nosotros
- `inspiracion.html` — Inspiración
- `contacto.html` — Contacto
- `PRESENTACION.md` — Guion breve para la exposición en clase

## Requisitos
- Node.js 18 o superior

## Ejecutar en desarrollo
```bash
npm run dev
```
Abre `http://localhost:4173`.

## Compilar para producción
```bash
npm run build
```
El resultado se genera en `dist/`.

## Vista previa de producción
```bash
npm run preview
```

## Entrega E3
El ZIP incluye el código fuente, recursos gráficos, tipografías, documentación, `CAMBIOS.md`, `PRESENTACION.md` y el sitio compilado en `dist/`. No incluye `node_modules`.

**Nota:** RM Verano es una marca ficticia. El correo `hola@rmverano.example` y los perfiles sociales son demostrativos.


## TC1 — Complementos
- Favicon: `public/favicon.ico`, `public/favicon.svg` y `public/favicon.png`.
- Ícono cuadrado para Google: `public/icons/google-icon-48.png` (48 × 48 px), además de versiones 96, 192 y 512 px.
- Imagen Open Graph: `public/og-rm-verano.jpg` (1200 × 630 px).
- Las cinco páginas incluyen favicon, canonical y metadatos Open Graph/Twitter.

### Antes de publicar en GitHub
Busca `TU-DOMINIO-PUBLICO.com` en los cinco archivos HTML y reemplázalo por la URL pública real del sitio, incluyendo las rutas correspondientes. Las URL absolutas son necesarias para que las plataformas sociales puedan leer correctamente `og:url` y `og:image`.

### Git
El historial incluye dos commits: uno para la entrega P2 y otro para los complementos TC1.
El repositorio está preparado sin `node_modules/` ni `dist/`. Ejecuta `npm run build` para generar `dist/` localmente.


## Proyecto 3 — Truco interactivo
En **Colección**, prueba “Sorpréndeme con un look”: el generador propone al azar combinaciones con prendas del catálogo y enlaza a los productos relacionados.

## Publicación en GitHub Pages
El flujo `.github/workflows/deploy.yml` compila el sitio y publica la carpeta `dist/` al hacer push a `main`. En GitHub, configura **Settings → Pages → Build and deployment → Source: GitHub Actions**.
