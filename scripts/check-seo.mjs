import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { servicePages } from '../data/services-content.mjs';
import { expertiseDepth } from '../data/expertise-depth.mjs';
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
  ['/expertises/donnees','Choisir entre audit, tableau de bord et data science'],
  ['/audit-informatique-kinshasa','Audit informatique à Kinshasa'],
  ['/technology-partnership-program','Programme partenaires'],
  ['/rapports/rapport-annuel-2025','Rapport annuel 2025'],
  ['/rapports/rapport-annuel-2026','Rapport annuel 2026']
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
assert.ok((await htmlFor('/rapports/rapport-annuel-2026')).includes('/annual-report-2026-en.pdf'));
assert.ok((await htmlFor('/rapports')).includes('href="/rapports/rapport-annuel-2026"'));
assert.ok(indexHtml.includes('href="/rapports/rapport-annuel-2026"'));
const vercel=JSON.parse(await readFile('vercel.json','utf8'));
assert.equal(vercel.cleanUrls,true);
assert.deepEqual(vercel.rewrites,[{source:'/verify/:type/:id',destination:'/verification'}]);
console.log('Vérifié : '+publicPaths.length+' pages, URL uniques, navigation, contacts, PDF, sitemap et page 404.');

const domainPage = await htmlFor('/domaines');
const auditPage = await htmlFor('/audit-informatique-kinshasa');
assert.equal(servicePages.length, 28);
const legacyServiceSlugs=new Set(servicePages.slice(0,8).map(p=>p.slug));
for(const {slug,sections,intro,faq} of servicePages){
  const path='/'+slug;
  const html=await htmlFor(path);
  const editorial=[intro,...sections.flatMap(section=>[...section.paragraphs,...(section.bullets??[])]),...faq.map(x=>x.a)].join(' ');
  assert.ok(editorial.split(/\s+/).length>=(legacyServiceSlugs.has(slug)?340:270),path);
  assert.ok(sections.length>=4 && faq.length>=2,path);
  assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,path);
  assert.ok(html.includes('Questions fréquentes'),path);
  assert.ok(html.includes('"@type":"Service"'),path);
  assert.ok(domainPage.includes('href="'+path+'"'),path);
  if(slug.startsWith('audit-'))assert.ok(auditPage.includes('href="'+path+'"'),path);
}
assert.equal(Object.keys(expertiseDepth).length,6);
for(const [slug,sections] of Object.entries(expertiseDepth)){
  const body=await htmlFor('/expertises/'+slug);
  assert.ok(body.includes(sections[0].title.replaceAll('&','&amp;').replaceAll("'",'&#x27;')),slug);
}
assert.ok(indexHtml.includes('href="/domaines"'));
console.log('Vérifié : les 28 fiches sont reliées au catalogue et au sitemap ; les 6 expertises ont un contenu distinct.');

assert.equal(new Set(publicPaths).size,48);
assert.equal(/<header[^>]*>/.test(indexHtml),true);
assert.ok(indexHtml.includes('aria-controls="menu-navigation"'));
assert.ok(indexHtml.includes('id="contenu-principal"'));
const footer = indexHtml.match(/<footer[\s\S]*?<\/footer>/)?.[0];
assert.ok(footer?.includes('Liens utiles et accès rapides'));
for (const path of publicPaths) assert.ok(footer.includes('href="'+path+'"'),path);
console.log('Vérifié : les 48 URL publiques sont accessibles depuis les liens du pied de page.');
