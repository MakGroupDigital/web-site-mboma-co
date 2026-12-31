import { servicePages } from "./data/services-content.mjs";
export const publicPaths = [
 '/', '/institution','/vision','/expertises','/architecture','/rapports','/audit-booking','/masterclass','/moni_offer',
 '/expertises/transformation-numerique','/expertises/ecosystemes-innovation','/expertises/gouvernance-programmes',
 '/expertises/ingenierie-developpement','/expertises/donnees','/expertises/blockchain',
 '/audit-informatique-kinshasa','/technology-partnership-program','/rapports/rapport-annuel-2026','/rapports/rapport-annuel-2025', '/domaines',
 ...servicePages.map(p => '/'+p.slug)
];
const slugs = publicPaths.filter(p=>p.startsWith('/expertises/')).map(p=>p.split('/').at(-1));
const oldSlugs = {'pilotage-programmes':'gouvernance-programmes','traitement-donnees':'donnees','valorisation-donnees':'donnees'};
export function isKnownExpertise(slug){return slugs.includes(slug) || Object.hasOwn(oldSlugs,slug??'');}
export function canonicalPathFor(path){
 if(path==='/moni-offer')return '/moni_offer';
 const match=path.match(/^\/(expertises|domaines)\/([^/]+)$/);
 if(match && isKnownExpertise(match[2]))return '/expertises/'+(oldSlugs[match[2]]??match[2]);
 return path;
}
