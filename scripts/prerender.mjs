import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { render } from '../dist-ssr/prerender.js';
import { publicPaths } from '../site-paths.mjs';
const base = 'https://www.mboma.org';
const template = await readFile('dist/index.html','utf8');
const renderFile = async (filename, body, head) => {
  if (!template.includes('<!--mboma-seo-->') || !template.includes('<div id="root"></div>')) throw new Error('Gabarit HTML incompatible');
  await mkdir(dirname(filename),{recursive:true});
  await writeFile(filename, template.replace('<!--mboma-seo-->',()=>head)
    .replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>'));
};
for(const path of publicPaths) {
  const { html,head } = render(path);
  if(!html.includes('<main') || (head.match(/rel="canonical"/g)||[]).length !== 1 ||
       !head.includes('href="'+base+path+'"')) throw new Error('SEO invalide : '+path);
  await renderFile(path === '/' ? 'dist/index.html' : join('dist',path.slice(1)+'.html'),html,head);
}
let notFound=render('/404');
await renderFile('dist/404.html',notFound.html,notFound.head);
await renderFile('dist/verification.html','','<title>Vérification d’inscription | MboMa &amp; Co.</title><meta name="robots" content="noindex, follow">');
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+publicPaths.map(p=>'  <url><loc>'+base+p+'</loc></url>').join('\n')+'\n</urlset>\n';
await writeFile('dist/sitemap.xml',sitemap);
console.log('SEO : '+publicPaths.length+' pages pré-générées, sitemap, 404 et route de vérification.');
