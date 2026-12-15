import React from 'react';
import { Link } from 'react-router-dom';
import { AuditDirectory } from './KnowledgePages';

const ITAuditPage = () => (
  <article className="bg-[#F6F8F4] text-[#20341B]">
    <header className="bg-[#223621] px-5 pt-28 pb-14 text-white lg:pt-36">
      <div className="container mx-auto md:px-5">
        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#D7E8C6]">Services numériques · Kinshasa, RDC</p>
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">Audit informatique à Kinshasa</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/90">Choisissez un point de départ : des pannes qui se répètent, des accès mal documentés, des chiffres contradictoires ou un circuit de validation trop lent. MboMa &amp; Co. définit avec vous le périmètre, examine des preuves et remet des actions classées par priorité.</p>
        <Link className="mt-6 inline-block rounded-md bg-white px-6 py-3 font-bold text-[#223621] hover:bg-[#E7EFD9]" to="/audit-booking">Demander un rendez-vous d’audit</Link>
      </div>
    </header>
    <div className="container mx-auto space-y-12 px-5 py-12 md:px-10">
      <section className="max-w-4xl">
        <h2 className="mb-4 text-3xl font-bold">Comment se déroule une mission ?</h2>
        <ol className="list-decimal space-y-3 pl-6 leading-relaxed text-[#465143]">
          <li><strong>Cadrer la demande.</strong> Définir les systèmes concernés, les questions à résoudre, les interlocuteurs et les limites d’intervention.</li>
          <li><strong>Recueillir les éléments utiles.</strong> Examiner les documents et les configurations disponibles, conduire les entretiens et vérifier un échantillon convenu, en lecture lorsque c’est possible.</li>
          <li><strong>Rapprocher les constats.</strong> Distinguer les problèmes établis, les hypothèses et les points restés non vérifiables. Discuter les faits avec l’équipe qui exploite le système.</li>
          <li><strong>Restituer et prioriser.</strong> Présenter les mesures rapides, les travaux à préparer et une façon de vérifier les corrections.</li>
        </ol>
      </section>
      <section aria-label="Fiches des audits">
        <h2 className="mb-6 text-3xl font-bold">Quel audit correspond à votre besoin ?</h2>
        <AuditDirectory/>
      </section>
      <section className="rounded-xl border border-[#D9E1D1] bg-white p-6 md:p-9">
        <h2 className="mb-4 text-2xl font-bold">À préparer avant le rendez-vous</h2>
        <p className="mb-4 max-w-3xl leading-relaxed">Notez le problème observé, les personnes qui utilisent l’outil et les conséquences d’un arrêt ou d’une erreur. Préparez, si vous les avez, un inventaire, un exemple de dossier masqué ou un rapport d’incident. N’envoyez pas de mots de passe ni d’extraits confidentiels par e-mail.</p>
        <p className="mb-6 max-w-3xl leading-relaxed">La durée, les frais et les livrables définitifs dépendent du périmètre. La mise en œuvre des corrections ou tout essai qui pourrait affecter un service se décide séparément.</p>
        <Link className="inline-block rounded-md bg-[#36552B] px-6 py-3 font-bold text-white hover:bg-[#264020]" to="/audit-booking">Demander un audit</Link>
        <Link className="mt-4 block font-semibold text-[#44602D] underline underline-offset-4 sm:ml-5 sm:mt-0 sm:inline-block" to="/domaines">Voir aussi la data science et les autres domaines</Link>
      </section>
    </div>
  </article>
);

export default ITAuditPage;
