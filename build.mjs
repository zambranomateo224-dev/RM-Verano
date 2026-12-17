import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { renderPage } from './src/render.mjs';

const root = process.cwd();
const out = path.join(root, 'dist');
const defaultSite = 'https://rm-verano.pages.dev/';
const site = new URL(process.env.SITE_URL || defaultSite);
if (site.protocol !== 'https:' || site.pathname !== '/' || site.search || site.hash) {
  throw new Error('SITE_URL debe ser el dominio público HTTPS, sin subruta.');
}
const base = process.env.DEPLOY_BASE_PATH || '/';
if (!/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(base)) throw new Error('DEPLOY_BASE_PATH inválido.');
const pages = [
  ['index.html', 'inicio', ''],
  ['coleccion.html', 'coleccion', 'coleccion/'],
  ['nosotros.html', 'nosotros', 'nosotros/'],
  ['inspiracion.html', 'inspiracion', 'inspiracion/'],
  ['contacto.html', 'contacto', 'contacto/'],
];
const pageURLs = new Map(pages.map(([name, , route]) => ['/' + name, base + route]));
const rewritePaths = content => content.replace(/(["'(])\/(?!\/)([^"'()\s]*)(?=["')])/g, (_, quote, route) =>
  quote + (pageURLs.get('/' + route) || base + route));
const absolute = route => new URL(route, site.href).href;

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(path.join(root, 'public'), out, { recursive: true });

for (const [file, key, route] of pages) {
  let html = await readFile(path.join(root, file), 'utf8');
  html = html.replaceAll(defaultSite, site.href);
  html = html.replace('<head>', '<head><link rel="stylesheet" href="/style.css">');
  html = html.replace('src="/src/main.js"', 'src="/main.js"');
  html = html.replace('<div id="app"></div>', '<div id="app">' + renderPage(key) + '</div>');
  html = rewritePaths(html);
  const dir = path.join(out, route);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
  // Compatibility for old GitHub Pages .html links (Cloudflare uses _redirects).
  if (base !== '/' && route) {
    const target = base + route;
    const redirect = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="' + absolute(route) + '"><meta http-equiv="refresh" content="0; url=' + target + '"><title>Redirección | RM Verano</title></head><body><a href="' + target + '">Continuar a RM Verano</a></body></html>';
    await writeFile(path.join(out, file), redirect);
  }

}
await writeFile(path.join(out, 'main.js'), await readFile(path.join(root,'src/main.js'),'utf8'));
await writeFile(path.join(out, 'style.css'), rewritePaths(await readFile(path.join(root,'src/style.css'),'utf8')));

const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map(([, , route]) => '  <url><loc>' + absolute(route) + '</loc></url>').join('\n') + '\n</urlset>\n';
await writeFile(path.join(out, 'sitemap.xml'), sitemap);
await writeFile(path.join(out, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + absolute('sitemap.xml') + '\n');
const errorHtml = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Página no encontrada | RM Verano</title><link rel="stylesheet" href="' + base + 'style.css"></head><body><main class="wrap page-hero"><span class="eyebrow">Error 404</span><h1>Esta página no existe.</h1><p>Regresa a RM Verano para descubrir la colección.</p><a class="btn" href="' + base + '">Volver al inicio</a></main></body></html>';
await writeFile(path.join(out, '404.html'), errorHtml);
console.log('Build correcto: 5 páginas estáticas con SEO, sitemap, robots.txt y cabeceras, en dist/.');
