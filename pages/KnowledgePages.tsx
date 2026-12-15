import React from 'react';
import { Link } from 'react-router-dom';
import { servicePages } from '../data/services-content.mjs';

import { capabilityGroups } from '../data/capabilities.mjs';

type Section = { title: string; paragraphs: string[]; bullets?: string[] };
type Service = { slug: string; title: string; description: string; intro: string; sections: Section[]; faq: { q: string; a: string }[] };
const items: Service[] = servicePages;
const textLink = 'font-semibold text-[#44602D] underline decoration-[#92A97B] underline-offset-4 hover:text-[#243F17]';
const card = 'block h-full rounded-xl border border-[#D9E1D1] bg-white p-5 transition-colors hover:border-[#6E8F3A] hover:bg-[#F5F8F2]';
const groupList = [
  {title:'Systèmes, sécurité et cloud', why:'Pour comprendre la fiabilité des outils, les risques de sécurité et les conditions de reprise.', ids:['audit-systemes-informatiques-kinshasa','audit-securite-informatique-kinshasa','audit-infrastructure-cloud-kinshasa']},
  {title:'Données et conformité opérationnelle', why:'Pour fiabiliser les chiffres, mieux maîtriser les traitements et construire des analyses utiles.', ids:['audit-donnees-kinshasa','audit-conformite-donnees-kinshasa','data-science-rdc']},
  {title:'Contrôle interne et organisation du travail', why:'Pour clarifier les validations, réduire les attentes et mieux suivre les décisions.', ids:['audit-interne-kinshasa','audit-processus-travail-kinshasa']}
];
const groupFor=(s:string)=>[...groupList,...capabilityGroups].find(g=>g.ids.includes(s));
const focusedLinks:Record<string,string[]> = {
  'securite-numerique-rdc':['audit-securite-informatique-kinshasa'],
  'infrastructure-cloud-rdc':['audit-infrastructure-cloud-kinshasa'],
  'gouvernance-des-donnees-rdc':['audit-donnees-kinshasa'],
  'conformite-protection-donnees-rdc':['audit-conformite-donnees-kinshasa'],
  'traitement-donnees-massives-rdc':['data-science-rdc'],
  'anonymisation-tokenisation-donnees-rdc':['audit-conformite-donnees-kinshasa'],
  'digitalisation-processus-institutionnels-rdc':['interoperabilite-rdc','maitrise-oeuvre-projets-kinshasa'],
};

function Breadcrumb({title, service=false}:{title:string;service?:boolean}) {
  return <nav aria-label="Fil d’Ariane" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[#52614A]">
    <Link to="/" className={textLink}>Accueil</Link><span aria-hidden="true">/</span>
    {service && <><Link to="/domaines" className={textLink}>Domaines</Link><span aria-hidden="true">/</span></>}
    <span aria-current="page">{title}</span>
  </nav>;
}
function ServiceCards({slugs}:{slugs:string[]}) {
  return <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {slugs.map(slug=>{
      const item=items.find(x=>x.slug===slug);
      if(!item)return null;
      return <li key={slug}><Link className={card} to={'/'+slug}>
        <span className="block text-lg font-bold leading-tight text-[#264020]">{item.title}</span>
        <span className="mt-3 block text-sm leading-relaxed text-[#4C5547]">{item.description}</span>
        <span aria-hidden="true" className="mt-4 block text-sm font-semibold text-[#44602D]">Lire la fiche →</span>
      </Link></li>;
    })}
  </ul>;
}
export function AuditDirectory({includeDataScience=false}:{includeDataScience?:boolean}) {
  return <div className="space-y-10">
    {groupList.map(g=><section key={g.title}>
      <h3 className="text-xl font-semibold text-[#20341B]">{g.title}</h3>
      <p className="mb-4 mt-2 text-[#4C5547]">{g.why}</p>
      <ServiceCards slugs={g.ids.filter(s=>includeDataScience||s!=='data-science-rdc')}/>
    </section>)}
  </div>;
}

export function DomainsPage() {
  return <div className="bg-[#F6F8F4] pt-28 pb-16 text-[#20341B] lg:pt-36">
    <div className="container mx-auto px-5 md:px-10">
      <Breadcrumb title="Domaines d’intervention"/>
      <header className="mb-12 max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#44602D]">MboMa &amp; Co. · Kinshasa, RDC</p>
        <h1 className="my-4 text-4xl font-bold tracking-tight md:text-6xl">Domaines d’intervention</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-[#4C5547]">Choisissez la prestation adaptée à votre projet : moderniser une institution, créer un outil métier, structurer une filière, piloter un programme ou exploiter vos données. Chaque fiche détaille les étapes de travail, les livrables et un cas d’usage.</p>
      </header>
      <nav aria-label="Familles de services" className="mb-10 flex flex-wrap gap-5 text-sm">
        {capabilityGroups.map((g,i)=><a key={g.title} className={textLink} href={'#famille-'+(i+1)}>{g.title}</a>)}
        <a className={textLink} href="#audits">Audits et data science</a>
      </nav>
      <section className="mb-14 space-y-10" aria-label="Catalogue des services">
        <h2 className="text-3xl font-bold">Services par domaine</h2>
        <p><Link className={textLink} to="/expertises/transformation-numerique">Transformation numérique à Kinshasa et en RDC</Link></p>
        {capabilityGroups.map((g,i)=><section key={g.title} id={'famille-'+(i+1)} className="scroll-mt-24">
          <h3 className="text-xl font-semibold">{g.title}</h3>
          <p className="mb-4 mt-2 text-[#4C5547]">{g.why}</p>
          <ServiceCards slugs={g.ids}/>
        </section>)}
      </section>
      <section id="audits" className="scroll-mt-24 mb-14 rounded-xl border border-[#D9E1D1] bg-white p-6 md:p-9">
        <h2 className="text-2xl font-bold">Choisir le bon audit</h2>
        <ul className="mt-4 space-y-3 leading-relaxed text-[#465143]">
          <li><strong>Un incident, des accès douteux ou une exposition ?</strong> Commencez par la sécurité informatique.</li>
          <li><strong>Des pannes, des dépendances inconnues ou des coûts cloud mal compris ?</strong> Regardez les systèmes informatiques ou l’infrastructure cloud.</li>
          <li><strong>Des tableaux de bord contradictoires ?</strong> Commencez par l’audit des données, avant d’envisager une prévision ou un projet de data science.</li>
          <li><strong>Des dossiers qui stagnent ?</strong> L’audit des processus reconstitue leur parcours. L’audit interne examine plutôt les validations et la maîtrise des risques.</li>
        </ul>
        <Link className={textLink+' mt-5 inline-block'} to="/audit-informatique-kinshasa">Voir le guide de l’audit informatique</Link>
      </section>
      <section><h2 className="mb-6 text-3xl font-bold">Prestations détaillées</h2><AuditDirectory includeDataScience/></section>
      <section className="mt-14 rounded-xl bg-[#223621] p-7 text-white">
        <h2 className="text-2xl font-bold">Au-delà des audits</h2>
        <p className="mb-5 mt-3 max-w-3xl leading-relaxed">Nos expertises couvrent aussi la transformation numérique, le pilotage des programmes, la structuration d’écosystèmes, l’ingénierie du développement et l’étude de registres partagés.</p>
        <Link to="/expertises" className="font-bold text-[#D7E8C6] underline underline-offset-4">Voir toutes les expertises MboMa</Link>
      </section>
    </div>
  </div>;
}

export function ServiceDetailPage({slug}:{slug:string}) {
  const page=items.find(item=>item.slug===slug);
  if(!page)return null;
  const group=groupFor(slug)!;
  const isAudit=slug.startsWith('audit-');
  const isDataScience=slug==='data-science-rdc';
  const cta=isAudit?'Cadrer votre audit':isDataScience?'Parler de votre projet data':'Parler de votre projet';
  const related=[...new Set([...(focusedLinks[slug]??[]),...group.ids.filter(s=>s!==slug)])].slice(0,3);
  const canonical='https://www.mboma.org/'+slug;
  const schema={
    '@context':'https://schema.org','@type':'Service','name':page.title,'description':page.description,'url':canonical,
    'provider':{'@id':'https://www.mboma.org/#organization'},
    'areaServed':[{'@type':'City','name':'Kinshasa'},{'@type':'Country','name':'République démocratique du Congo'}]
  };
  return <article className="bg-[#F6F8F4] pt-28 pb-16 text-[#20341B] lg:pt-36">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <div className="container mx-auto px-5 md:px-10">
      <Breadcrumb title={page.title} service/>
      <header className="mb-11 max-w-4xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#44602D]">{group.title}</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">{page.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#465143]">{page.intro}</p>
        <a className="mt-6 inline-block rounded-md bg-[#36552B] px-5 py-3 font-bold text-white hover:bg-[#264020]" href={'mailto:co@mboma.org?subject='+encodeURIComponent(page.title)}>{cta}</a>
      </header>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="space-y-5">
          {page.sections.map((section,i)=><section id={'section-'+(i+1)} key={section.title} className="scroll-mt-32 rounded-xl border border-[#D9E1D1] bg-white p-6 md:p-9">
            <h2 className="mb-4 text-2xl font-bold leading-tight md:text-3xl">{section.title}</h2>
            {section.paragraphs.map(p=><p key={p} className="mb-3 max-w-[74ch] leading-relaxed text-[#465143]">{p}</p>)}
            {section.bullets?.length ? <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-[#465143]">{section.bullets.map(b=><li key={b}>{b}</li>)}</ul>:null}
          </section>)}
          {slug==='conformite-protection-donnees-rdc' && <p className="max-w-[74ch] px-2 text-sm leading-relaxed">Texte de référence européen : <a className={textLink} href="https://eur-lex.europa.eu/eli/reg/2016/679/oj/fra">RGPD sur EUR-Lex</a> (voir notamment le champ d’application territorial).</p>}
          <section id="questions" className="scroll-mt-32 rounded-xl border border-[#D9E1D1] bg-white p-6 md:p-9">
            <h2 className="mb-5 text-2xl font-bold">Questions fréquentes</h2>
            {page.faq.map(f=><div key={f.q} className="border-t border-[#E2E8DC] py-4">
              <h3 className="font-semibold">{f.q}</h3><p className="mt-2 max-w-[74ch] leading-relaxed text-[#465143]">{f.a}</p>
            </div>)}
          </section>
        </div>
        <aside className="order-first rounded-xl border border-[#D9E1D1] bg-white p-5 lg:order-none lg:sticky lg:top-28">
          <nav aria-label="Sommaire"><h2 className="mb-3 font-bold">Sur cette page</h2>
          <ul className="space-y-3 text-sm">
            {page.sections.map((s,i)=><li key={s.title}><a className={textLink} href={'#section-'+(i+1)}>{s.title}</a></li>)}
            <li><a href="#questions" className={textLink}>Questions fréquentes</a></li>
          </ul></nav>
        </aside>
      </div>
      <section className="mt-12"><h2 className="mb-5 text-2xl font-bold">À lire aussi</h2><ServiceCards slugs={related}/>
        <Link className={textLink+' mt-5 inline-block'} to={isAudit?'/audit-informatique-kinshasa':isDataScience?'/expertises/donnees':'/domaines'}>{isAudit?'Comparer les types d’audit':isDataScience?'Voir l’expertise Données':'Voir tous les services'}</Link>
      </section>
    </div>
  </article>;
}
