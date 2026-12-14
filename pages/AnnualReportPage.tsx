import React from 'react';
import { Link } from 'react-router-dom';

export const annualReport2025 = {
  path: '/rapports/rapport-annuel-2025',
  pdfFr: '/rapport-annuel-2025-fr.pdf',
  pdfEn: '/annual-report-2025-en.pdf',
  pages: 11,
  title: 'Rapport annuel 2025 de MboMa & Co.',
  subtitle: 'Élever les standards. Créer l’impact.',
  summary: 'Le bilan 2025 revient sur les missions de conseil et d’audit, les projets logiciels, la transformation numérique et les travaux en intelligence artificielle de MboMa & Co. Il décrit les contraintes rencontrées sur le terrain et présente les orientations de l’entreprise pour 2026.',
  indicators: [
    { value: '+35 %', label: 'Croissance estimée des revenus', text: 'Estimation publiée par MboMa & Co. pour l’exercice 2025.' },
    { value: '45 / 30 / 25 %', label: 'Répartition du chiffre d’affaires', text: '45 % conseil et audit de crise, 30 % solutions logicielles, 25 % formation et ressources humaines.' },
    { value: '90 %', label: 'Renouvellement des partenaires', text: 'Part des partenaires de 2024 ayant renouvelé leur confiance pour 2026, selon le rapport.' },
  ],
};

const AnnualReportPage: React.FC = () => {
  const report = annualReport2025;
  return (
    <article className="bg-white text-institutional-grey">
      <header className="bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto max-w-5xl px-6 lg:px-12 pt-32 pb-16 lg:pt-44 lg:pb-20">
          <nav aria-label="Fil d’Ariane" className="text-sm mb-10">
            <Link to="/rapports" className="underline decoration-institutional-green underline-offset-4">Rapports et publications</Link>
            <span className="mx-3 text-gray-500" aria-hidden="true">/</span>
            <span aria-current="page">Exercice 2025</span>
          </nav>
          <p className="text-xs uppercase tracking-[0.25em] text-institutional-green font-bold mb-5">Publication institutionnelle</p>
          <h1 className="text-4xl md:text-6xl font-sans leading-tight mb-5">{report.title}</h1>
          <p className="text-xl md:text-2xl font-serif mb-7">{report.subtitle}</p>
          <p className="text-sm text-gray-700">Par Charmant Nyungu K. · <time dateTime="2025-12-31">31 décembre 2025</time> · {report.pages} pages</p>
          <div className="flex flex-wrap gap-3 mt-9">
            <a href={report.pdfFr} className="inline-block bg-institutional-green text-white px-6 py-3 font-bold hover:bg-green-800">Lire le PDF en français</a>
            <a href={report.pdfEn} className="inline-block border border-institutional-green text-institutional-grey px-6 py-3 font-bold hover:bg-gray-100">Lire le PDF en anglais</a>
          </div>
        </div>
      </header>
      <div className="container mx-auto max-w-5xl px-6 lg:px-12 py-14 lg:py-20 space-y-14">
        <section aria-labelledby="rapport-resume">
          <h2 id="rapport-resume" className="text-3xl font-sans mb-4">Résumé de l’exercice 2025</h2>
          <p className="leading-relaxed text-lg max-w-3xl">{report.summary}</p>
        </section>
        <section aria-labelledby="rapport-chiffres">
          <h2 id="rapport-chiffres" className="text-3xl font-sans mb-5">Indicateurs présentés dans le rapport</h2>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {report.indicators.map(indicator => (
              <div key={indicator.label} className="bg-gray-50 border border-gray-200 p-5">
                <dt className="text-base font-bold mb-2">{indicator.label}</dt>
                <dd className="text-2xl text-institutional-green font-bold mb-3">{indicator.value}</dd>
                <dd className="text-sm leading-relaxed">{indicator.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm">Source : <a href={report.pdfFr + '#page=9'} className="underline underline-offset-4">rapport annuel 2025, p. 9</a>.</p>
        </section>
        <section aria-labelledby="rapport-methode">
          <h2 id="rapport-methode" className="text-3xl font-sans mb-4">Méthode et limites</h2>
          <p className="leading-relaxed max-w-3xl">
            Le rapport indique que les chiffres financiers proviennent d’analyses internes consolidées et décrivent des tendances opérationnelles. Il précise que certaines références ne sont pas détaillées pour respecter les engagements de confidentialité. Le PDF ne présente ni le détail des calculs ni un audit indépendant de ces indicateurs.
          </p>
          <p className="mt-4 text-sm">Sources : <a href={report.pdfFr + '#page=2'} className="underline underline-offset-4">note de confidentialité, p. 2</a>{' · '}<a href={report.pdfFr + '#page=10'} className="underline underline-offset-4">note méthodologique, p. 10</a>.</p>
        </section>
      </div>
    </article>
  );
};

export default AnnualReportPage;
