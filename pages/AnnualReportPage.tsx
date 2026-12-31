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

export const annualReport2026 = {
  path: '/rapports/rapport-annuel-2026',
  pdfFr: '/rapport-annuel-2026-fr.pdf',
  pdfEn: '/annual-report-2026-en.pdf',
  pages: 7,
  title: 'Rapport annuel 2026 de MboMa & Co.',
  subtitle: 'Nous ne faisons pas du bruit, nous laissons des traces.',
  summary: 'Le rapport 2026 présente les missions de transformation digitale menées par MboMa & Co. auprès des services juridiques, du commerce, des plateformes de services et de la mobilité, ainsi que ses propres solutions : Vokanta, MboMa Sekiriko, FaceID, Clara.ai et Contexxe, déjà commercialisées, et Contexxe Cloud et Minzoto Labs, en phase expérimentale. Il décrit les territoires d’intervention, le Technology Partnership Program et les priorités pour 2027.',
  highlights: [
    { value: '5', label: 'Solutions commercialisées', text: 'Vokanta (traduction de réunions et d’appels), MboMa Sekiriko (sécurité Web), FaceID (reconnaissance faciale), Clara.ai (IA pour les RH) et Contexxe (intelligence décisionnelle).' },
    { value: '2', label: 'Solutions en expérimentation', text: 'Contexxe Cloud (infrastructure et exploitation) et Minzoto Labs (données linguistiques africaines), testées avec des entreprises partenaires.' },
    { value: '5 villes', label: 'Présence en RDC', text: 'Kinshasa, Kolwezi, Lubumbashi, Matadi et Kananga, avec des interventions à Nairobi, Abidjan, aux Émirats arabes unis et en Chine.' },
  ],
  priorities: [
    'Renforcer la diffusion de Vokanta, MboMa Sekiriko et FaceID dans les entreprises.',
    'Faire évoluer Clara.ai et Contexxe, et poursuivre les expérimentations de Contexxe Cloud et Minzoto Labs.',
    'Relier les travaux logiciels à l’infrastructure, à la documentation, à la maintenance et à la continuité.',
    'Développer des partenariats fondés sur des objectifs explicites et des responsabilités partagées.',
  ],
};

const reportSchema = (r: { path: string; pdfFr: string; pdfEn: string; title: string; summary: string; pages: number }, year: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Report',
  name: r.title,
  headline: r.title,
  description: r.summary,
  datePublished: year + '-12-31',
  inLanguage: ['fr', 'en'],
  numberOfPages: r.pages,
  url: 'https://www.mboma.org' + r.path,
  author: { '@type': 'Person', name: 'Charmant Nyungu K.' },
  publisher: { '@type': 'Organization', name: 'MboMa & Co.', url: 'https://www.mboma.org', logo: 'https://www.mboma.org/mboma-logo-partage.png' },
  associatedMedia: [
    { '@type': 'MediaObject', name: r.title + ' (PDF, français)', encodingFormat: 'application/pdf', inLanguage: 'fr', contentUrl: 'https://www.mboma.org' + r.pdfFr },
    { '@type': 'MediaObject', name: 'MboMa & Co. Annual Report ' + year + ' (PDF, English)', encodingFormat: 'application/pdf', inLanguage: 'en', contentUrl: 'https://www.mboma.org' + r.pdfEn },
  ],
});

const AnnualReport2026Page: React.FC = () => {
  const report = annualReport2026;
  return (
    <article className="bg-white text-institutional-grey">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema(report, '2026')).replace(/</g, '\\u003c') }} />
      <header className="bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto max-w-5xl px-6 lg:px-12 pt-32 pb-16 lg:pt-44 lg:pb-20">
          <nav aria-label="Fil d’Ariane" className="text-sm mb-10">
            <Link to="/rapports" className="underline decoration-institutional-green underline-offset-4">Rapports et publications</Link>
            <span className="mx-3 text-gray-500" aria-hidden="true">/</span>
            <span aria-current="page">Exercice 2026</span>
          </nav>
          <p className="text-xs uppercase tracking-[0.25em] text-institutional-green font-bold mb-5">Publication institutionnelle</p>
          <h1 className="text-4xl md:text-6xl font-sans leading-tight mb-5">{report.title}</h1>
          <p className="text-xl md:text-2xl font-serif mb-7">{report.subtitle}</p>
          <p className="text-sm text-gray-700">Par Charmant Nyungu K. · <time dateTime="2026-12-31">31 décembre 2026</time> · {report.pages} pages · Transformation digitale &amp; innovation technologique</p>
          <div className="flex flex-wrap gap-3 mt-9">
            <a href={report.pdfFr} className="inline-block bg-institutional-green text-white px-6 py-3 font-bold hover:bg-green-800">Lire le PDF en français</a>
            <a href={report.pdfEn} hrefLang="en" className="inline-block border border-institutional-green text-institutional-grey px-6 py-3 font-bold hover:bg-gray-100">Read the PDF in English</a>
          </div>
        </div>
      </header>
      <div className="container mx-auto max-w-5xl px-6 lg:px-12 py-14 lg:py-20 space-y-14">
        <section aria-labelledby="rapport-2026-resume">
          <h2 id="rapport-2026-resume" className="text-3xl font-sans mb-4">Résumé de l’exercice 2026</h2>
          <p className="leading-relaxed text-lg max-w-3xl">{report.summary}</p>
        </section>
        <section aria-labelledby="rapport-2026-points">
          <h2 id="rapport-2026-points" className="text-3xl font-sans mb-5">Points clés du rapport</h2>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {report.highlights.map(h => (
              <div key={h.label} className="bg-gray-50 border border-gray-200 p-5">
                <dt className="text-base font-bold mb-2">{h.label}</dt>
                <dd className="text-2xl text-institutional-green font-bold mb-3">{h.value}</dd>
                <dd className="text-sm leading-relaxed">{h.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm">Sources : <a href={report.pdfFr + '#page=2'} className="underline underline-offset-4">message et bilan, p. 2</a>{' · '}<a href={report.pdfFr + '#page=6'} className="underline underline-offset-4">offres et territoires, p. 6</a>.</p>
        </section>
        <section aria-labelledby="rapport-2026-priorites">
          <h2 id="rapport-2026-priorites" className="text-3xl font-sans mb-4">Priorités pour 2027</h2>
          <ul className="list-disc pl-6 space-y-2 max-w-3xl leading-relaxed">
            {report.priorities.map(p => <li key={p}>{p}</li>)}
          </ul>
          <p className="mt-4 text-sm">Source : <a href={report.pdfFr + '#page=7'} className="underline underline-offset-4">perspectives et engagement, p. 7</a>.</p>
        </section>
        <section aria-labelledby="rapport-2026-confidentialite">
          <h2 id="rapport-2026-confidentialite" className="text-3xl font-sans mb-4">Confidentialité</h2>
          <p className="leading-relaxed max-w-3xl">Les projets des organisations accompagnées sont présentés par domaine d’intervention, sans divulguer leur identité, le nom de leurs plateformes ni leurs informations sensibles. Les solutions de MboMa &amp; Co. sont présentées sous leur propre nom.</p>
        </section>
        <section aria-labelledby="rapport-2026-archives">
          <h2 id="rapport-2026-archives" className="text-2xl font-sans mb-3">Rapport précédent</h2>
          <p><Link to={annualReport2025.path} className="underline underline-offset-4 text-institutional-green font-bold">Rapport annuel 2025 de MboMa &amp; Co.</Link></p>
        </section>
      </div>
    </article>
  );
};

export { AnnualReport2026Page };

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
