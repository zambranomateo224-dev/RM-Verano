
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'dist');
const base = '/RM-Verano';

const prefixPaths = (content) =>
  content.replace(/(["'(])\/(?!\/)/g, `$1${base}/`);

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const pages = [
  'index.html',
  'coleccion.html',
  'nosotros.html',
  'inspiracion.html',
  'contacto.html'
];

for (const file of pages) {
  let html = await readFile(path.join(root, file), 'utf8');

  html = html.replace(
    '<link rel="stylesheet" href="/src/style.css">',
    ''
  );

  html = html.replace(
    'src="/src/main.js"',
    'src="/main.js"'
  );

  html = prefixPaths(html);

  html = html.replace(
    '<head>',
    `<head><link rel="stylesheet" href="${base}/style.css">`
  );

  await writeFile(path.join(out, file), html);
}

let js = await readFile(path.join(root, 'src/main.js'), 'utf8');
js = js.replace("import './style.css';", '');
js = prefixPaths(js);

await writeFile(path.join(out, 'main.js'), js);

let css = await readFile(path.join(root, 'src/style.css'), 'utf8');
css = prefixPaths(css);

await writeFile(path.join(out, 'style.css'), css);

await cp(path.join(root, 'public'), out, { recursive: true });

for (const file of ['CAMBIOS.md', 'README.md', 'PRESENTACION.md']) {
  await cp(path.join(root, file), path.join(out, file));
}

console.log('Build correcto: sitio generado en dist/');
