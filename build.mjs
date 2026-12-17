import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd(), out=path.join(root,'dist');
await rm(out,{recursive:true,force:true}); await mkdir(out,{recursive:true});
for (const file of ['index.html','coleccion.html','nosotros.html','inspiracion.html','contacto.html']) {
  let html=await readFile(path.join(root,file),'utf8');
  html=html.replace('<head>','<head><link rel="stylesheet" href="/style.css">');
  html=html.replace('src="/src/main.js"','src="/main.js"');
  await writeFile(path.join(out,file),html);
}
await writeFile(path.join(out,'main.js'),(await readFile(path.join(root,'src/main.js'),'utf8')).replace("import './style.css';",''));
await cp(path.join(root,'src/style.css'),path.join(out,'style.css'));
await cp(path.join(root,'public'),out,{recursive:true});
await cp(path.join(root,'CAMBIOS.md'),path.join(out,'CAMBIOS.md'));
await cp(path.join(root,'README.md'),path.join(out,'README.md'));
await cp(path.join(root,'PRESENTACION.md'),path.join(out,'PRESENTACION.md'));
// GitHub Pages publica este repositorio bajo /RM-Verano/ (no en la raíz del dominio).
for (const file of ['index.html','coleccion.html','nosotros.html','inspiracion.html','contacto.html','main.js','style.css']) {
  const target=path.join(out,file);
  let content=await readFile(target,'utf8');
  content=content.replace(/([\"'\(])\/(?!\/)/g, '$1/RM-Verano/');
  await writeFile(target,content);
}
console.log('Build correcto: sitio estático generado en dist/ para GitHub Pages.');
