import React, { useEffect } from 'react';
import { Link, useRoutes, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import SEOHead from './components/SEOHead';
import { servicePages } from './data/services-content.mjs';
import { routes } from './routes';
import { publicPaths, canonicalPathFor } from './site-paths.mjs';

// SEO Data for each page
type SeoEntry = {
  title: string;
  description: string;
  keywords?: string;
  image: string;
  imageAlt: string;
  type?: 'website' | 'article';
  robots?: string;
};

const defaultSeo: SeoEntry = {
  title: 'Conseil en transformation numérique et gouvernance à Kinshasa',
  description: 'À Kinshasa et en RDC, MboMa & Co. accompagne entreprises et institutions en transformation numérique, audit informatique, gouvernance et valorisation des données.',
  keywords: 'MboMa, Afrique, gouvernance, innovation, developpement, souverainete, technologie, panafricain, consulting',
  image: '/mboma-logo-partage.png',
  imageAlt: 'Logo MboMa & Co.',
  type: 'website',
  robots: 'index, follow'
};

const seoData: Record<string, SeoEntry> = {
  ...Object.fromEntries(servicePages.map((p: {slug:string;title:string;description:string}) => ['/'+p.slug, {...defaultSeo,title:p.title,description:p.description}])),
  '/domaines': {
    ...defaultSeo, title:'Domaines d’intervention et audits en RDC',
    description:'Comparez les domaines d’intervention de MboMa & Co. à Kinshasa : audits, data science, transformation numérique et gouvernance.'
  },
  '/': {
    ...defaultSeo
  },
  '/institution': {
    title: 'Institution',
    description: 'Découvrez MboMa & Co., une institution panafricaine dédiée au pilotage stratégique et à la gouvernance de projets complexes en Afrique.',
    keywords: 'institution panafricaine, gouvernance, Afrique, pilotage strategique, MboMa',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'website',
    robots: 'index, follow'
  },
  '/vision': {
    title: 'Vision & Valeurs',
    description: 'Notre vision : bâtir une Afrique souveraine par l\'innovation et la gouvernance. Découvrez les valeurs qui guident MboMa & Co.',
    keywords: 'vision, valeurs, Afrique souveraine, innovation africaine, MboMa',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'website',
    robots: 'index, follow'
  },
  '/expertises': {
    title: 'Expertises du cabinet MboMa & Co.',
    description: 'Découvrez toutes les expertises de MboMa & Co. à Kinshasa et en RDC : transformation numérique, gouvernance de programmes, données, blockchain, ingénierie du développement et structuration d’écosystèmes.',
    keywords: 'expertises Kinshasa, expertises RDC, cabinet conseil Kinshasa, transformation numérique RDC, gouvernance, pilotage de projets, données, blockchain, MboMa & Co.',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'website',
    robots: 'index, follow'
  },
  '/expertises/transformation-numerique': {
    title: 'Transformation numérique en RDC',
    description: 'Conseil et transformation numérique en RDC : audit, stratégie, gouvernance des données, interopérabilité, cybersécurité institutionnelle et services publics numériques.',
    keywords: 'transformation numérique RDC, transformation digitale Kinshasa, audit numérique RDC, gouvernance des données, cybersécurité Kinshasa, MboMa & Co.',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'article',
    robots: 'index, follow'
  },
  '/expertises/ecosystemes-innovation': {
    title: 'Structuration d’écosystèmes d’innovation',
    description: 'Structuration de hubs technologiques, écosystèmes d’innovation, partenariats stratégiques et incubateurs en RDC et en Afrique centrale.',
    keywords: 'structuration écosystèmes RDC, hub technologique Kinshasa, innovation Kinshasa, incubateur RDC, partenariat public privé, MboMa & Co.',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'article',
    robots: 'index, follow'
  },
  '/expertises/gouvernance-programmes': {
    title: 'Gouvernance de programmes et pilotage de projets',
    description: 'Pilotage de projets complexes, gestion de portefeuilles, coordination multi-acteurs et suivi-évaluation d’impact pour institutions publiques et privées en RDC.',
    keywords: 'gouvernance de programmes RDC, pilotage projets Kinshasa, gestion de portefeuille, suivi évaluation, coordination projets, MboMa & Co.',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'article',
    robots: 'index, follow'
  },
  '/expertises/ingenierie-developpement': {
    title: 'Ingénierie du développement',
    description: 'Ingénierie du développement, conception de politiques publiques, accompagnement des réformes et transfert technologique en République démocratique du Congo.',
    keywords: 'ingénierie développement RDC, conseil politiques publiques Kinshasa, accompagnement réforme, transfert technologique RDC, MboMa & Co.',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'article',
    robots: 'index, follow'
  },
  '/expertises/donnees': {
    title: 'Traitement et valorisation des données',
    description: 'Collecte, nettoyage, analyse, visualisation, machine learning, monétisation et valorisation stratégique des données en RDC.',
    keywords: 'traitement données RDC, analyse données Kinshasa, business intelligence RDC, machine learning Kinshasa, valorisation données, MboMa & Co.',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'article',
    robots: 'index, follow'
  },
  '/expertises/blockchain': {
    title: 'Tokenisation et blockchain',
    description: 'Services de tokenisation, smart contracts, numérisation d’actifs et écosystèmes blockchain pour entreprises et institutions en RDC.',
    keywords: 'blockchain RDC, tokenisation Kinshasa, smart contracts RDC, numérisation actifs, blockchain Afrique centrale, MboMa & Co.',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'article',
    robots: 'index, follow'
  },
  '/architecture': {
    title: 'Architecture',
    description: 'L\'architecture organisationnelle de MboMa & Co. : une structure agile et innovante au service de l\'excellence africaine.',
    keywords: 'architecture, organisation, structure, MboMa, Afrique',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'website',
    robots: 'index, follow'
  },
  '/rapports': {
    title: 'Rapports Annuels',
    description: 'Consultez nos rapports annuels et découvrez l\'impact de MboMa & Co. sur le développement et l\'innovation en Afrique.',
    keywords: 'rapports annuels, impact, developpement, Afrique, MboMa, resultats',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'website',
    robots: 'index, follow'
  },
  '/audit-booking': {
    title: 'Réservation d\'Audit Gratuit',
    description: 'Réservez votre audit gratuit avec MboMa & Co. Audit de conformité RGPD, sécurité numérique et infrastructure cloud pour votre entreprise.',
    keywords: 'audit gratuit, RGPD, securite numerique, cloud, conformite, MboMa',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'website',
    robots: 'index, follow'
  },
  '/masterclass': {
    title: 'Masterclass Dormez & Gagnez',
    description: 'Inscrivez-vous à notre masterclass exclusive "Dormez & Gagnez" - L\'art de l\'automatisation totale. 19-21 Février 2026 à Kinshasa.',
    keywords: 'masterclass, formation, automatisation, revenus passifs, Kinshasa, MboMa, Dormez et Gagnez',
    image: '/masterclass-og.jpeg',
    imageAlt: 'Affiche officielle Masterclass Dormez & Gagnez',
    type: 'article',
    robots: 'index, follow'
  },
  '/moni_offer': {
    title: 'Offre Moni.IO - Opportunite d acquisition',
    description: 'Super-app Fintech Moni.IO en vente: paiement, encaissement et transfert via email, telephone, QR code ou numero Moni, retrait Mobile Money en Afrique centrale, achat credit & forfait. Application finalisee a 100 % et prete a la commercialisation.',
    keywords: 'moni.io, moni offer, acquisition fintech, app fintech en vente, mobile money afrique centrale, paiement qr code, transfert argent',
    image: '/moni-offer-og.png',
    imageAlt: 'Affiche officielle de l offre Moni.IO',
    type: 'article',
    robots: 'index, follow'
  },
  '/audit-informatique-kinshasa': {
    ...defaultSeo, title: 'Audit informatique à Kinshasa',
    description: 'Évaluez la sécurité, le cloud et la protection des données de votre organisation. Découvrez les livrables d’un audit informatique à Kinshasa et demandez un rendez-vous.'
  },
  '/technology-partnership-program': {
    ...defaultSeo, title: 'Programme partenaires',
    description: 'Découvrez comment recommander les solutions de MboMa & Co. ou proposer une collaboration technologique en tant qu’entreprise.'
  },
  '/rapports/rapport-annuel-2026': {
    ...defaultSeo, title: 'Rapport annuel 2026', type: 'article',
    keywords: 'rapport annuel 2026, MboMa & Co., transformation digitale RDC, innovation technologique Kinshasa, Vokanta, MboMa Sekiriko, FaceID, Clara.ai, Contexxe, Minzoto Labs, annual report 2026',
    description: 'Rapport annuel 2026 de MboMa & Co. : transformation digitale, solutions Vokanta, MboMa Sekiriko, FaceID, Clara.ai et Contexxe, territoires et priorités 2027. PDF en français et en anglais.'
  },
  '/rapports/rapport-annuel-2025': {
    ...defaultSeo, title: 'Rapport annuel 2025', type: 'article',
    description: 'Consultez la synthèse, les indicateurs et le PDF du rapport annuel 2025 de MboMa & Co. : innovation, gouvernance et souveraineté.'
  },
  '/verification': {
    title: 'Vérification d\'Inscription',
    description: 'Vérifiez votre inscription à la masterclass MboMa & Co. avec votre numéro de référence.',
    keywords: 'verification, inscription, masterclass, MboMa',
    image: defaultSeo.image,
    imageAlt: defaultSeo.imageAlt,
    type: 'website',
    robots: 'noindex, nofollow'
  }
};

const normalizePath = (pathname: string): string => {
  if (!pathname || pathname === '/') {
    return '/';
  }

  const noTrailingSlash = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  if (noTrailingSlash.startsWith('/verify/')) {
    return '/verification';
  }
  if (noTrailingSlash === '/moni-offer') {
    return '/moni_offer';
  }
  const alias = canonicalPathFor(noTrailingSlash);
  if (alias !== noTrailingSlash) return alias;

  return noTrailingSlash;
};

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

// Dynamic SEO component
const DynamicSEO = () => {
  const location = useLocation();
  const normalizedPath = normalizePath(location.pathname);
  const currentSEO = seoData[normalizedPath] || defaultSeo;
  const indexable = publicPaths.includes(normalizedPath);
  const fullTitle = indexable || normalizedPath === '/verification'
    ? `${currentSEO.title} | MboMa & Co.`
    : 'Page introuvable | MboMa & Co.';
  const canonicalPath = normalizedPath;
  const currentUrl = `https://www.mboma.org${location.pathname}`;
  const canonicalUrl = `https://www.mboma.org${canonicalPath}`;
  const imageUrl = currentSEO.image.startsWith('http') ? currentSEO.image : `https://www.mboma.org${currentSEO.image}`;

  const [imageWidth, imageHeight] = currentSEO.image === '/masterclass-og.jpeg'
    ? [1810, 2560] : currentSEO.image === '/moni-offer-og.png' ? [2938, 2463] : [1200, 630];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={currentSEO.description} />
      <meta name="keywords" content={currentSEO.keywords} />
      <meta name="robots" content={indexable ? 'index, follow' : 'noindex, follow'} />
      
      {/* Open Graph */}
      <meta property="og:type" content={currentSEO.type || 'website'} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={currentSEO.description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content={String(imageWidth)} />
      <meta property="og:image:height" content={String(imageHeight)} />
      <meta property="og:image:alt" content={currentSEO.imageAlt} />
      <meta property="og:site_name" content="MboMa & Co." />
      <meta property="og:locale" content="fr_FR" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={currentUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={currentSEO.description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={currentSEO.imageAlt} />
      
      {/* Canonical */}
      {indexable && <link rel="canonical" href={canonicalUrl} />}
    </Helmet>
  );
};

const App: React.FC = () => {
  const location = useLocation();
  const element = useRoutes(routes);

  return (
    <div className="min-h-screen selection:bg-institutional-green selection:text-white bg-white">
      <DynamicSEO />
      <SEOHead />
      <ScrollToTop />
      <Header />
      <main id="contenu-principal" tabIndex={-1} className="relative pt-0">
        <AnimatePresence mode="wait" initial={false}>
          {element || <section className="container mx-auto px-6 py-40">
            <h1 className="text-4xl font-bold mb-6">Page introuvable</h1>
            <p className="mb-6">Cette adresse ne correspond pas à une page de MboMa &amp; Co.</p>
            <Link className="text-institutional-green font-bold underline" to="/">Revenir à l’accueil</Link>
          </section>}
        </AnimatePresence>

        {location.pathname !== '/' && element && (
          <motion.section initial={false} whileInView={{ opacity: 1 }} className="py-24 lg:py-40 bg-white border-t border-gray-100">
            <div className="container mx-auto px-6 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div>
                  <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-institutional-orange mb-8">Engager le Dialogue</h2>
                  <h3 className="font-sans text-4xl lg:text-6xl text-institutional-grey mb-12 leading-tight">Bâtir ensemble <br /> le futur souverain.</h3>
                  <a href="mailto:co@mboma.org" className="text-2xl lg:text-4xl font-sans font-light text-institutional-grey hover:text-institutional-green transition-all pb-2 border-b-2 border-transparent hover:border-institutional-green">co@mboma.org</a>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <h4 className="text-institutional-green uppercase text-[10px] font-bold tracking-[0.3em] mb-4">Brazzaville</h4>
                    <p className="text-sm text-institutional-grey/50 font-serif italic">Siège institutionnel et stratégique pour l'Afrique Centrale.</p>
                  </div>
                  <div>
                    <h4 className="text-institutional-green uppercase text-[10px] font-bold tracking-[0.3em] mb-4">Kinshasa</h4>
                    <p className="text-sm text-institutional-grey/50 font-serif italic">16 Avenue Adama, Kinshasa, République démocratique du Congo.</p>
                    <a className="text-sm font-bold text-institutional-green hover:underline" href="tel:+243978324865">+243 978 324 865</a>
                  </div>
                  <div>
                    <h4 className="text-institutional-green uppercase text-[10px] font-bold tracking-[0.3em] mb-4">Paris</h4>
                    <p className="text-sm text-institutional-grey/50 font-serif italic">Interface internationale et relations investisseurs.</p>
                  </div>
                  <div>
                    <a href="/" className="text-[10px] uppercase font-bold tracking-[0.3em] text-institutional-orange hover:text-institutional-grey transition-colors mt-auto inline-block">← Retour à l'accueil</a>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
