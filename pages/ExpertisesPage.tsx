import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { expertiseDepth } from '../data/expertise-depth.mjs';
import { EXPERTISES } from '../constants';

const slugMap: Record<string, string> = {
  'transformation-numerique': 'Transformation Numérique',
  'ecosystemes-innovation': "Structuration d'Écosystèmes",
  'gouvernance-programmes': 'Gouvernance de Programmes',
  'pilotage-programmes': 'Gouvernance de Programmes',
  'ingenierie-developpement': 'Ingénierie de Développement',
  'traitement-donnees': 'Traitement des Données',
  'donnees': 'Traitement des Données',
  'valorisation-donnees': 'Valorisation de Données',
  'blockchain': 'Tokenisation & Blockchain',
};

const titlePaths: Record<string, string> = {
  'Transformation Numérique': 'transformation-numerique',
  "Structuration d'Écosystèmes": 'ecosystemes-innovation',
  'Gouvernance de Programmes': 'gouvernance-programmes',
  'Ingénierie de Développement': 'ingenierie-developpement',
  'Traitement des Données': 'donnees',
  'Valorisation de Données': 'donnees',
  'Tokenisation & Blockchain': 'blockchain',
};

const ExpertisesPage: React.FC = () => {
  const { slug } = useParams();
  const selectedTitle = slug ? slugMap[slug] : undefined;
  const selected = selectedTitle ? EXPERTISES.find((item) => item.title === selectedTitle) : undefined;
  const currentPath = selected ? titlePaths[selected.title] : undefined;
  const visibleExpertises = selected ? EXPERTISES.filter((item) => titlePaths[item.title] !== currentPath) : EXPERTISES;
  const seenPaths = new Set<string>();
  const uniqueExpertises = visibleExpertises.filter(item => {
    const path = titlePaths[item.title];
    if (!path || seenPaths.has(path)) return false;
    seenPaths.add(path);
    return true;
  });
  const sections: {title:string;paragraphs:string[];bullets?:string[]}[] = currentPath ? (expertiseDepth[currentPath] ?? []) : [];

  return (
    <div>
      <section className="py-24 lg:py-40 bg-institutional-grey text-white overflow-hidden relative">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h1 className="text-xs uppercase tracking-[0.3em] font-bold text-institutional-lightGreen mb-6">
                {selected ? `${selected.title} à Kinshasa et en RDC` : 'Expertises Prioritaires'}
              </h1>
              <h2 className="font-sans text-4xl lg:text-5xl leading-tight mb-12">Concevoir le cadre. <br /> <span className="text-institutional-lightGreen italic">Garantir l'impact</span>.</h2>
              {selected && (
                <div className="mb-10 p-6 border-l-2 border-institutional-orange bg-white/5">
                  <h3 className="text-2xl font-bold mb-3">{selected.title}</h3>
                  <p className="font-serif text-white/70 leading-relaxed">{selected.desc} MboMa & Co. accompagne les institutions, entreprises et organisations à Kinshasa, en République démocratique du Congo et en Afrique centrale.</p>
                </div>
              )}
              <div className="space-y-8">
                {uniqueExpertises.map((item, i) => (
                  <Link key={i} to={`/expertises/${titlePaths[item.title]}`} className="flex items-start gap-6 group focus-visible:outline focus-visible:outline-institutional-lightGreen">
                    <div className="mt-4 w-8 h-[1px] bg-institutional-orange group-hover:w-16 transition-all" />
                    <div>
                      <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                      <p className="text-sm text-white/70 font-serif italic">{item.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 opacity-30" aria-hidden="true">
              <div className="aspect-square bg-white/10 border border-white/5"></div>
              <div className="aspect-square bg-institutional-green border border-white/5"></div>
              <div className="aspect-square bg-white border border-white/5"></div>
              <div className="aspect-square bg-institutional-orange border border-white/5"></div>
            </div>
          </div>
        </div>
      </section>
      <div className="container mx-auto px-6 py-16 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-3">
          {sections.map(section => <section key={section.title} className="rounded-xl border border-[#D9E1D1] p-6">
            <h2 className="mb-4 text-2xl font-bold text-[#223621]">{section.title}</h2>
            {section.paragraphs.map(p=><p className="mb-3 leading-relaxed text-[#465143]" key={p}>{p}</p>)}
            {section.bullets?.length ? <ul className="ml-5 mt-4 list-disc space-y-2 text-[#465143]">{section.bullets.map(b=><li key={b}>{b}</li>)}</ul> : null}
          </section>)}
        </div>
        {!currentPath && <section className="max-w-3xl">
          <h2 className="mb-4 text-3xl font-bold">Choisir une expertise à partir de votre besoin</h2>
          <p className="mb-3 leading-relaxed">Les six expertises couvrent le cadrage, le pilotage, l’analyse et le développement de projets. Les fiches précisent les méthodes, les livrables et des cas d’usage. Pour une difficulté déjà identifiée, le guide des domaines aide à choisir entre diagnostic, audit, projet data et accompagnement de transformation.</p>
        </section>}
        <nav aria-label="Prestations associées" className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-[#44602D]">
          <Link className="font-semibold underline underline-offset-4" to="/domaines">Consulter tous les domaines d’intervention</Link>
          {currentPath === 'transformation-numerique' && <>
            <Link className="font-semibold underline underline-offset-4" to="/digitalisation-processus-institutionnels-rdc">Digitalisation des processus étatiques</Link>
            <Link className="font-semibold underline underline-offset-4" to="/creation-applications-logiciels-kinshasa-rdc">Création d’applications et logiciels métiers</Link>
            <Link className="font-semibold underline underline-offset-4" to="/interoperabilite-rdc">Interopérabilité des systèmes</Link>
            <Link className="font-semibold underline underline-offset-4" to="/audit-informatique-kinshasa">Comparer les formes d’audit informatique</Link>
            <Link className="font-semibold underline underline-offset-4" to="/audit-processus-travail-kinshasa">Audit des processus de travail</Link>
          </>}
          {currentPath === 'donnees' && <>
            <Link className="font-semibold underline underline-offset-4" to="/gouvernance-des-donnees-rdc">Gouvernance des données</Link>
            <Link className="font-semibold underline underline-offset-4" to="/traitement-donnees-massives-rdc">Collecte et traitement des données massives</Link>
            <Link className="font-semibold underline underline-offset-4" to="/audit-donnees-kinshasa">Audit des données à Kinshasa</Link>
            <Link className="font-semibold underline underline-offset-4" to="/data-science-rdc">Data science pour les entreprises en RDC</Link>
            <a className="font-semibold underline underline-offset-4" href="https://mboma-demos-partenaires.pages.dev/contexxe-cloud/">Voir le tableau de bord de démonstration (données fictives)</a>
          </>}
          {currentPath === 'ingenierie-developpement' && <Link className="font-semibold underline underline-offset-4" to="/ingenierie-developpement-rdc">Méthode et livrables en ingénierie de développement</Link>}
          {currentPath === 'blockchain' && <Link className="font-semibold underline underline-offset-4" to="/blockchain-rdc-afrique-australe">Conseil et développement blockchain</Link>}
          {currentPath === 'ecosystemes-innovation' && <Link className="font-semibold underline underline-offset-4" to="/ecosystemes-clusters-industriels-rdc">Structurer un cluster industriel</Link>}
          {currentPath === 'gouvernance-programmes' && <Link className="font-semibold underline underline-offset-4" to="/pilotage-programmes-projets-rdc">Pilotage de programmes complexes</Link>}
          {currentPath === 'gouvernance-programmes' && <Link className="font-semibold underline underline-offset-4" to="/audit-interne-kinshasa">Audit interne et contrôle interne</Link>}
        </nav>
      </div>
    </div>
  );
};

export default ExpertisesPage;
