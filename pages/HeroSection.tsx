import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { VALUES, EXPERTISES, IMPACT_METRICS, SECTORS, STRATEGIC_PARTNERSHIPS, FLAGSHIP_PROJECTS, GOVERNANCE_PRINCIPLES, INNOVATION_LABS, CONTINENTAL_PRESENCE, THOUGHT_LEADERSHIP, BRAND_SLOGAN, VISION_STATEMENT, CORE_VALUES_BRIEF, INTERVENTION_DOMAINS, ANNUAL_REPORTS, AUDIT_CAMPAIGN } from '../constants';
import DataProcessingTerminal from '../components/DataProcessingTerminal';
import ExpertiseCards from '../components/ExpertiseCards';
import { BannerVideo, ProfileVideoModal, ProfileVideoPlayer, useIsMobileViewport } from '../components/ProfileVideo';

const domainOverview = ['/expertises/transformation-numerique','/ecosystemes-clusters-industriels-rdc','/pilotage-programmes-projets-rdc'];
const domainServiceLinks = [
  ['/audit-informatique-kinshasa','/gouvernance-des-donnees-rdc','/interoperabilite-rdc'],
  ['/hub-technologique-rdc','/politiques-innovation-rdc','/partenariats-public-prive-rdc'],
  ['/maitrise-oeuvre-projets-kinshasa','/coordination-concertation-rdc','/suivi-evaluation-programmes-rdc']
];
const campaignServices: Record<string,string> = {
  rgpd:'/conformite-protection-donnees-rdc', security:'/securite-numerique-rdc', cloud:'/infrastructure-cloud-rdc'
};

const HeroSection: React.FC = () => {
  const [filmOpen, setFilmOpen] = useState(false);
  const [bannerMuted, setBannerMuted] = useState(true);
  const isMobile = useIsMobileViewport();
  const bannerRef = useRef<HTMLVideoElement>(null);

  // First unmute restarts the film so the voice-over is heard from the beginning.
  const toggleBannerSound = () => {
    const v = bannerRef.current;
    if (!v) return;
    if (v.muted) {
      v.currentTime = 0;
      v.loop = false;
      v.muted = false;
      v.play().catch(() => {});
      setBannerMuted(false);
    } else {
      v.muted = true;
      v.loop = true;
      setBannerMuted(true);
    }
  };

  const openFilm = () => {
    const v = bannerRef.current;
    if (v) { v.muted = true; v.loop = true; }
    setBannerMuted(true);
    setFilmOpen(true);
  };

  return (
    <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Banner: the institutional film, below the fixed header */}
      <section className="relative pt-[96px] bg-[#0A1A10]">
        <div className={`relative w-full overflow-hidden max-h-[calc(100svh-96px)] ${isMobile ? 'aspect-[9/16]' : 'aspect-video'}`}>
          <BannerVideo videoRef={bannerRef} onEnded={() => setBannerMuted(true)} />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/75 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 z-10 pb-6 md:pb-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-12 flex flex-row items-center justify-end gap-3">
              <button onClick={toggleBannerSound} className="flex-1 sm:flex-none flex items-center justify-center gap-2 sm:gap-3 bg-black/40 backdrop-blur-sm border border-white/50 text-white px-3 sm:px-6 py-3 font-sans uppercase tracking-[0.2em] text-[11px] font-bold hover:bg-white hover:text-institutional-grey transition-all">
                {bannerMuted ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" /></svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14" /></svg>
                )}
                {bannerMuted ? 'Activer le son' : 'Couper le son'}
              </button>
              <button onClick={openFilm} className="flex-1 sm:flex-none flex items-center justify-center gap-2 sm:gap-3 bg-institutional-green text-white px-3 sm:px-6 py-3 font-sans uppercase tracking-[0.2em] text-[11px] font-bold hover:bg-institutional-green/90 transition-all shadow-xl shadow-black/30">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                <span className="sm:hidden">Plein écran</span><span className="hidden sm:inline">Regarder en plein écran</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-white">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <div className="grid grid-cols-12 h-full w-full">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="border-r border-institutional-grey h-full" />
            ))}
          </div>
        </div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <motion.div initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="inline-block mb-8 py-2 px-4 border-l border-institutional-orange bg-institutional-orange/5">
             <span className="text-xs uppercase tracking-[0.3em] font-bold text-institutional-orange">Institution Panafricaine</span>
          </motion.div>
          <motion.h1 initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.1 }} className="font-sans font-light text-4xl md:text-6xl lg:text-7xl text-institutional-grey mb-8 tracking-tight leading-[1.1]">
            Conseil en transformation numérique et gouvernance à Kinshasa
          </motion.h1>
          <motion.p initial={false} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} className="font-serif text-lg md:text-xl text-institutional-grey/70 max-w-2xl mx-auto mb-12 leading-relaxed">
            MboMa & Co. accompagne les entreprises et les institutions de Kinshasa et de la RDC en stratégie numérique, audit informatique, valorisation des données et pilotage de projets.
          </motion.p>
          <motion.div initial={false} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/institution" className="bg-institutional-green text-white px-10 py-5 font-sans uppercase tracking-[0.2em] text-xs font-bold hover:bg-institutional-green/90 transition-all shadow-xl shadow-institutional-green/20 w-full sm:w-auto overflow-hidden relative group">
              <span className="relative z-10">Entrer dans l'Institution</span>
              <motion.div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
            <Link to="/domaines" className="w-full sm:w-auto border border-[#44602D] px-8 py-5 text-xs font-bold uppercase tracking-widest text-[#44602D] transition hover:bg-[#F1F6EB]">Voir nos domaines et audits</Link>
          </motion.div>
        </div>
      </section>
      <ProfileVideoModal open={filmOpen} onClose={() => setFilmOpen(false)} />

      {/* Section: Metrics */}
      <section className="py-20 bg-institutional-grey text-white border-y border-white/5">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-10 lg:grid-cols-4 lg:gap-8">
            {IMPACT_METRICS.map((metric, i) => (
              <motion.div key={i} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <span className="mb-2 block font-sans text-[clamp(1.125rem,5.5vw,2.25rem)] font-bold leading-tight text-institutional-lightGreen [overflow-wrap:anywhere] lg:text-4xl xl:text-5xl">{metric.value}</span>
                <span className="block text-[10px] font-medium uppercase tracking-wider text-white/70 sm:tracking-[0.25em]">{metric.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Vision Souveraine */}
      <section className="py-24 lg:py-40 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <motion.h2 
                initial={false}
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
                className="text-xs uppercase tracking-[0.3em] font-bold text-institutional-green mb-8"
              >
                {VISION_STATEMENT.title}
              </motion.h2>
              <motion.p 
                initial={false}
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-serif text-lg text-institutional-grey/80 leading-relaxed mb-12"
              >
                {VISION_STATEMENT.description}
              </motion.p>
              <motion.div 
                initial={false}
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-institutional-grey p-8 text-white"
              >
                <p className="font-sans text-xl italic text-institutional-lightGreen">
                  "{VISION_STATEMENT.motto}"
                </p>
              </motion.div>

              <div className="mt-16 space-y-8">
                {CORE_VALUES_BRIEF.map((value, i) => (
                  <motion.div 
                    key={i}
                    initial={false}
                    whileInView={{ opacity: 1, x: 0 }} 
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-6 group"
                  >
                    <div className="w-12 h-12 border-2 border-institutional-orange flex items-center justify-center flex-shrink-0 group-hover:bg-institutional-orange transition-colors">
                      <span className="font-bold text-institutional-orange group-hover:text-white transition-colors text-sm">{value.number}</span>
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-lg text-institutional-grey mb-2">{value.title}</h4>
                      <p className="text-sm text-institutional-grey/60 font-serif">{value.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <motion.h3 
                initial={false}
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
                className="text-xs uppercase tracking-[0.3em] font-bold text-institutional-orange mb-8"
              >
                Domaines d'Intervention
              </motion.h3>
              <div className="space-y-12">
                {INTERVENTION_DOMAINS.map((domain, i) => (
                  <motion.div 
                    key={i}
                    initial={false}
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="border-l-4 border-institutional-green pl-8 hover:border-institutional-orange transition-colors group"
                  >
                    <h4 className="font-sans font-bold text-xl text-institutional-grey mb-4 group-hover:text-institutional-green transition-colors">
                      <Link className="underline decoration-[#BDCAA9] underline-offset-4" to={domainOverview[i] ?? '/domaines'}>{domain.title}</Link>
                    </h4>
                    <p className="text-institutional-grey/70 font-serif leading-relaxed mb-6">
                      {domain.description}
                    </p>
                    <ul className="space-y-2">
                      {domain.services.map((service, j) => (
                        <li key={j} className="flex items-center gap-3 text-sm text-institutional-grey/60">
                          <span className="w-1 h-1 bg-institutional-orange rounded-full"></span>
                          <Link className="font-semibold text-[#36552B] underline underline-offset-4" to={domainServiceLinks[i]?.[j] ?? '/domaines'}>{service}</Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Audit Campaign CTA */}
      <section className="py-16 bg-gradient-to-r from-institutional-green to-institutional-lightGreen text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center">
            <motion.div
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-institutional-orange rounded-full animate-pulse"></span>
              <span className="text-xs uppercase tracking-widest font-bold">Campagne Spéciale 2026</span>
            </motion.div>
            
            <motion.h2
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-sans text-3xl lg:text-4xl font-bold mb-4"
            >
              {AUDIT_CAMPAIGN.title}
            </motion.h2>
            
            <motion.p
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-serif text-lg mb-8 max-w-2xl mx-auto opacity-90"
            >
              {AUDIT_CAMPAIGN.description}
            </motion.p>

            <motion.div
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              {AUDIT_CAMPAIGN.audits.map((audit, i) => (
                <Link to={campaignServices[audit.id] ?? "/audit-informatique-kinshasa"}
                  key={audit.id}
                  className="bg-white text-institutional-green px-6 py-3 font-sans text-sm font-bold uppercase tracking-widest hover:bg-institutional-orange hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:scale-105 group"
                >
                  <span className="flex items-center gap-2">
                    {audit.shortTitle}
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              ))}
            </motion.div>

            <motion.p
              initial={false}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-xs mt-6 opacity-70"
            >
              Offre limitée • Réservez votre audit dès maintenant
            </motion.p>
          </div>
        </div>
      </section>

      {/* Section: African Manifest */}
      <section className="py-24 lg:py-40 bg-white overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl">
            <motion.h2 initial={false} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-xs uppercase tracking-[0.3em] font-bold text-institutional-orange mb-8">Notre Manifeste</motion.h2>
            <motion.p initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-serif text-3xl lg:text-5xl text-institutional-grey leading-tight italic mb-12">
              « Nous croyons en une Afrique qui conçoit ses propres solutions, qui protège ses écosystèmes et qui déploie son excellence sans jamais sacrifier son intégrité. »
            </motion.p>
            <motion.div initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="mt-16 pt-8 border-t border-institutional-grey/10">
              <p className="font-sans text-xl text-institutional-green font-medium italic">
                « {BRAND_SLOGAN} »
              </p>
            </motion.div>
            <div className="h-px w-32 bg-institutional-green mt-8"></div>
          </div>
        </div>
      </section>

      {/* Section: Data Processing & Tokenization */}
      <section className="py-24 lg:py-40 bg-institutional-grey text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="grid grid-cols-12 h-full w-full">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="border-r border-white h-full" />
            ))}
          </div>
        </div>
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-institutional-orange/20 px-4 py-2 rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-institutional-orange rounded-full animate-pulse"></span>
              <span className="text-xs uppercase tracking-widest font-bold">Technologie Avancée</span>
            </motion.div>
            
            <motion.h2
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-sans text-3xl lg:text-5xl font-bold mb-6"
            >
              Traitement & Tokenisation des Données
            </motion.h2>
            
            <motion.p
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-serif text-lg max-w-3xl mx-auto opacity-90"
            >
              De la collecte à l’analyse, découvrez comment préparer des données fiables, limiter les informations sensibles et évaluer leurs usages.
            </motion.p>
          </div>

          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <DataProcessingTerminal />
          </motion.div>

          <p className="mt-4 text-center text-sm text-white/75">Simulation illustrative : les valeurs affichées ne représentent ni des résultats clients ni une estimation de rendement.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {[
              ['/traitement-donnees-massives-rdc','Collecte et traitement des données'],
              ['/anonymisation-tokenisation-donnees-rdc','Anonymisation et tokenisation'],
              ['/valorisation-donnees-rdc','Évaluation et valorisation']
            ].map(([path,label])=><Link key={path} to={path} className="rounded-md border border-white/40 px-4 py-3 text-sm font-bold text-white hover:bg-white/10">{label}</Link>)}
          </div>
        </div>
      </section>

      {/* Section: Interactive Expertise Cards */}
      <section className="py-24 lg:py-40 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <motion.h2
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-[0.3em] font-bold text-institutional-green mb-6"
            >
              Nos Expertises
            </motion.h2>
            <motion.p
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-sans text-3xl lg:text-4xl text-institutional-grey leading-tight max-w-4xl mx-auto"
            >
              Cliquez sur chaque carte pour découvrir nos <span className="text-institutional-green italic">capacités détaillées</span>
            </motion.p>
          </div>

          <motion.div
            initial={false}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <ExpertiseCards expertises={EXPERTISES} />
          </motion.div>
        </div>
      </section>

      {/* Section: Institutional film */}
      <section id="film" className="py-24 lg:py-32 bg-institutional-grey text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-12 lg:mb-16">
            <motion.h2 initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xs uppercase tracking-[0.3em] font-bold text-institutional-lightGreen mb-6">
              Film Institutionnel
            </motion.h2>
            <motion.h3 initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-sans text-3xl lg:text-5xl leading-tight mb-6">
              MboMa & Co. en <span className="text-institutional-lightGreen italic">1 min 50</span>.
            </motion.h3>
            <motion.p initial={false} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="font-serif text-lg text-white/60 leading-relaxed">
              Notre vision, nos expertises, notre méthode et notre impact : découvrez comment nous structurons l'Afrique de demain.
            </motion.p>
          </div>
          <motion.div initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <ProfileVideoPlayer className="border border-white/10" />
          </motion.div>
        </div>
      </section>

      {/* Section: Annual Report CTA */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center">
            <motion.h2 
              initial={false}
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              className="font-sans text-3xl lg:text-4xl text-institutional-grey mb-8"
            >
              Lire notre dernier rapport de l'année <span className="text-institutional-green font-bold">2025</span>
            </motion.h2>
            <motion.p 
              initial={false}
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-institutional-grey/70 font-serif text-lg max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              Découvrez nos réalisations majeures, nos projets structurants et notre vision pour l'émergence d'une Afrique technologiquement souveraine.
            </motion.p>
            <Link to="/rapports/rapport-annuel-2025"
              className="bg-institutional-green text-white px-12 py-4 font-sans uppercase tracking-[0.2em] text-sm font-bold hover:bg-institutional-green/90 transition-all shadow-xl shadow-institutional-green/20 group"
            >
              <span className="flex items-center gap-3">
                Consulter le Rapport 2025
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default HeroSection;
