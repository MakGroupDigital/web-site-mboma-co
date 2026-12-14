import React from 'react';
import { Link } from 'react-router-dom';

const ITAuditPage = () => (
  <article className="bg-white text-institutional-grey">
    <header className="bg-institutional-grey py-24 lg:py-36 text-white">
      <div className="container mx-auto px-6 lg:px-12">
        <p className="mb-5 text-sm font-bold uppercase tracking-widest text-institutional-lightGreen">Conseil et services numériques</p>
        <h1 className="max-w-4xl text-4xl font-bold leading-tight lg:text-6xl">Audit informatique à Kinshasa</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">Identifiez les risques informatiques, les dépenses évitables et les améliorations à traiter en priorité. MboMa &amp; Co. adapte l’audit à vos systèmes et au périmètre convenu avec votre organisation.</p>
      </div>
    </header>
    <div className="container mx-auto space-y-10 px-6 py-16 lg:px-12">
      <section>
        <h2 className="mb-4 text-3xl font-bold">Ce que l’audit vous remet</h2>
        <p className="mb-6 max-w-3xl leading-relaxed">Un état des lieux, un rapport sur les risques et écarts constatés, et des actions classées par priorité. Les livrables dépendent de la mission retenue :</p>
        <ul className="grid gap-5 md:grid-cols-3">
          <li className="border border-institutional-green/30 p-6"><h3 className="mb-3 text-xl font-bold">Sécurité numérique</h3><p>Évaluation des accès et des risques, rapport de vulnérabilités et plan de remédiation.</p></li>
          <li className="border border-institutional-green/30 p-6"><h3 className="mb-3 text-xl font-bold">Infrastructure cloud</h3><p>Revue d’architecture, pistes d’optimisation des coûts et recommandations de sécurité.</p></li>
          <li className="border border-institutional-green/30 p-6"><h3 className="mb-3 text-xl font-bold">Protection des données</h3><p>Cartographie des données, rapport de conformité selon le référentiel applicable et plan d’action prioritaire.</p></li>
        </ul>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-bold">Avant la réservation</h2>
        <p className="mb-6 max-w-3xl leading-relaxed">Indiquez les outils concernés, le problème à résoudre et vos contraintes. Le périmètre et les modalités sont définis avant le démarrage.</p>
        <Link className="inline-block bg-institutional-grey px-5 py-3 font-bold text-white" to="/audit-booking">Demander un audit</Link>
        <Link className="ml-0 mt-4 block font-bold underline underline-offset-4 sm:ml-5 sm:mt-0 sm:inline-block" to="/expertises/transformation-numerique">Voir notre expertise en transformation numérique</Link>
      </section>
    </div>
  </article>
);

export default ITAuditPage;
