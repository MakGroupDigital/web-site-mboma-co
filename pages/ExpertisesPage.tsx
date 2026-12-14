import React from 'react';
import { Link, useParams } from 'react-router-dom';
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
  const visibleExpertises = selected ? [selected, ...EXPERTISES.filter((item) => item.title !== selected.title)] : EXPERTISES;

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
                {visibleExpertises.map((item, i) => (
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
      {selected?.title === 'Transformation Numérique' && (
        <section className="container mx-auto px-6 py-16 lg:px-12">
          <h2 className="mb-5 text-3xl font-bold">De l’état des lieux au premier pilote</h2>
          <p className="mb-6 max-w-3xl leading-relaxed">Une transformation numérique commence par les processus qui font perdre du temps : validations, documents dispersés ou données saisies plusieurs fois. MboMa aide à identifier les priorités, à définir une feuille de route et à piloter sa mise en œuvre.</p>
          <ol className="mb-6 list-decimal space-y-3 pl-6">
            <li>Cartographier les processus, les outils et les données à fiabiliser.</li>
            <li>Choisir un premier cas d’usage et convenir d’indicateurs de réussite.</li>
            <li>Préciser les responsabilités, les étapes de déploiement et le suivi.</li>
          </ol>
          <p className="mb-6 max-w-3xl leading-relaxed">Exemple : remplacer les demandes d’achat dispersées dans des courriels par un formulaire, un circuit de validation et un suivi pour la finance.</p>
          <nav aria-label="Autres ressources" className="flex flex-wrap gap-5">
            <Link className="font-bold underline underline-offset-4" to="/audit-informatique-kinshasa">Découvrir l’audit informatique à Kinshasa</Link>
            <Link className="font-bold underline underline-offset-4" to="/expertises/donnees">Découvrir l’expertise données</Link>
          </nav>
        </section>
      )}
      {(selected?.title === 'Traitement des Données' || selected?.title === 'Valorisation de Données') && (
        <section className="container mx-auto px-6 py-16 lg:px-12">
          <h2 className="mb-5 text-3xl font-bold">Cas d’usage : suivre les ventes et les stocks par site</h2>
          <p className="mb-4 max-w-3xl leading-relaxed">Dans cet exemple illustratif, une entreprise consolide chaque semaine les fichiers Excel de ses points de vente. Elle veut savoir dans quel magasin un article risque d’être en rupture et où il se vend le mieux.</p>
          <p className="mb-4 max-w-3xl leading-relaxed">MboMa peut inventorier les sources, harmoniser les références produits et mettre en place un tableau qui compare les ventes et les stocks par site.</p>
          <p className="mb-6 max-w-3xl leading-relaxed"><strong>Livrables possibles :</strong> un dictionnaire des indicateurs, un tableau de bord et une procédure de mise à jour des données.</p>
          <a className="font-bold underline underline-offset-4" href="https://mboma-demos-partenaires.pages.dev/contexxe-cloud/">Explorer la démo Contexxe Cloud (données fictives)</a>
        </section>
      )}
    </div>
  );
};

export default ExpertisesPage;
