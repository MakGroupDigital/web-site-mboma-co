import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { publicPaths } from '../site-paths.mjs';
const root = 'https://www.mboma.org';
const htmlFor=(path)=>readFile(path==='/'?'dist/index.html':'dist'+path+'.html','utf8');
const sitemap=await readFile('dist/sitemap.xml','utf8');
const indexHtml=await htmlFor('/');
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]),publicPaths.map(p=>root+p));
for(const path of publicPaths){
  const html=await htmlFor(path);
  assert.deepEqual([...html.matchAll(/<link[^>]* rel="canonical"[^>]* href="([^"]+)"/g)].map(m=>m[1]),[root+path],path);
  assert.equal((html.match(/<title[\s>]/g)||[]).length,1,path);
  assert.equal((html.match(/<meta[^>]* name="description"/g)||[]).length,1,path);
  assert.ok(html.includes('<main'),path);
  assert.ok(!html.includes('<div id="root"></div>'),path);
}
for(const [p,label] of [
  ['/','Conseil en transformation numérique et gouvernance à Kinshasa'],
  ['/expertises/transformation-numerique','Transformation Numérique à Kinshasa et en RDC'],
  ['/expertises/donnees','Cas d’usage'],
  ['/audit-informatique-kinshasa','Audit informatique à Kinshasa'],
  ['/technology-partnership-program','Programme partenaires'],
  ['/rapports/rapport-annuel-2025','Rapport annuel 2025']
]) assert.ok((await htmlFor(p)).includes(label),p);
for (const p of ['/expertises/transformation-numerique','/expertises/donnees','/rapports/rapport-annuel-2025','/technology-partnership-program'])
  assert.ok(indexHtml.includes('href="'+p+'"'),p);
assert.ok(indexHtml.includes('16 Avenue Adama'));
assert.ok(indexHtml.includes('href="tel:+243978324865"'));
assert.ok((await htmlFor('/404')).includes('Page introuvable'));
assert.ok((await htmlFor('/404')).includes('noindex'));
assert.ok((await htmlFor('/verification')).includes('noindex'));
assert.ok((await htmlFor('/rapports/rapport-annuel-2025')).includes('/rapport-annuel-2025-fr.pdf'));
assert.ok((await htmlFor('/rapports')).includes('href="/rapports/rapport-annuel-2025"'));
const vercel=JSON.parse(await readFile('vercel.json','utf8'));
assert.equal(vercel.cleanUrls,true);
assert.deepEqual(vercel.rewrites,[{source:'/verify/:type/:id',destination:'/verification'}]);
console.log('Vérifié : '+publicPaths.length+' pages, URL uniques, navigation, contacts, PDF, sitemap et page 404.');
