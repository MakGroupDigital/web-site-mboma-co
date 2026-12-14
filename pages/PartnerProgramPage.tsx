import React from 'react';

const PartnerProgramPage = () => (
  <article className="bg-white text-institutional-grey">
    <header className="bg-institutional-grey py-24 lg:py-36 text-white">
      <div className="container mx-auto px-6 lg:px-12">
        <p className="mb-5 text-sm font-bold uppercase tracking-widest text-institutional-lightGreen">Technology Partnership Program</p>
        <h1 className="max-w-4xl text-4xl font-bold leading-tight lg:text-6xl">Programme partenaires de MboMa &amp; Co.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">Faites connaître les solutions de MboMa &amp; Co. ou construisez avec nous un projet technologique. Le programme s’adresse aux jeunes, aux indépendants et aux entreprises qui souhaitent collaborer avec nous.</p>
      </div>
    </header>
    <div className="container mx-auto grid gap-6 px-6 py-16 md:grid-cols-2 lg:px-12">
      <section className="border border-institutional-green/30 p-6 lg:p-10">
        <h2 className="mb-4 text-2xl font-bold">Recommander ou vendre nos solutions</h2>
        <p className="mb-6 leading-relaxed">Vous connaissez une organisation qui cherche à mieux gérer ses activités, ses données ou ses opérations ? Présentez-lui une solution adaptée et mettez-nous en relation. Nous convenons ensemble des modalités du partenariat avant de démarrer.</p>
        <a className="font-bold text-institutional-grey underline decoration-institutional-green underline-offset-4" href="mailto:co@mboma.org?subject=Partenariat%20commercial%20MboMa">Proposer un partenariat commercial</a>
      </section>
      <section className="border border-institutional-green/30 p-6 lg:p-10">
        <h2 className="mb-4 text-2xl font-bold">Collaborer en tant qu’entreprise</h2>
        <p className="mb-6 leading-relaxed">Vous souhaitez porter un projet commun, intégrer une de nos solutions à votre offre ou associer vos expertises aux nôtres ? Présentez-nous votre organisation et l’idée que vous souhaitez développer.</p>
        <a className="font-bold text-institutional-grey underline decoration-institutional-green underline-offset-4" href="mailto:co@mboma.org?subject=Collaboration%20entreprise%20MboMa">Proposer une collaboration d’entreprise</a>
      </section>
      <div className="md:col-span-2">
        <a className="inline-block bg-institutional-grey px-5 py-3 font-bold text-white" href="https://mboma-demos-partenaires.pages.dev/">Voir les démonstrations</a>
        <p className="mt-3 text-sm">Ces démonstrations illustrent les solutions avec des données fictives.</p>
      </div>
    </div>
  </article>
);

export default PartnerProgramPage;
