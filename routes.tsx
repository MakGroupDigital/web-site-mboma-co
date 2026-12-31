import React from 'react';
import { RouteObject } from 'react-router-dom';

// Import page components (will be created/updated)
import HeroSection from './pages/HeroSection';
import InstitutionPage from './pages/InstitutionPage';
import VisionPage from './pages/VisionPage';
import ExpertisesPage from './pages/ExpertisesPage';
import ArchitecturePage from './pages/ArchitecturePage';
import RapportsPage from './pages/RapportsPage';
import AuditBookingPage from './pages/AuditBookingPage';
import MasterclassPage from './pages/MasterclassPage';
import VerificationPage from './pages/VerificationPage';
import MoniOfferPage from './pages/MoniOfferPage';
import PartnerProgramPage from './pages/PartnerProgramPage';
import ITAuditPage from './pages/ITAuditPage';
import AnnualReportPage, { AnnualReport2026Page } from './pages/AnnualReportPage';
import { isKnownExpertise } from './site-paths.mjs';
import { DomainsPage, ServiceDetailPage } from './pages/KnowledgePages';
import { servicePages } from './data/services-content.mjs';
import { useParams } from 'react-router-dom';

const ExpertiseRoute = () => { const { slug } = useParams(); return isKnownExpertise(slug) ? <ExpertisesPage /> : <NotFound />; };
const NotFound = () => <section className="container mx-auto px-6 py-40"><h1 className="text-4xl font-bold mb-6">Page introuvable</h1><a className="text-institutional-green underline" href="/">Revenir à l’accueil</a></section>;

export const routes: RouteObject[] = [
  { path: '/domaines', element: <DomainsPage /> },
  ...servicePages.map((page: {slug:string}) => ({path:'/'+page.slug, element:<ServiceDetailPage slug={page.slug}/> })),
  { path: '/technology-partnership-program', element: <PartnerProgramPage /> },
  { path: '/audit-informatique-kinshasa', element: <ITAuditPage /> },
  { path: '/rapports/rapport-annuel-2026', element: <AnnualReport2026Page /> },
  { path: '/rapports/rapport-annuel-2025', element: <AnnualReportPage /> },
  {
    path: '/',
    element: <HeroSection />,
  },
  {
    path: '/institution',
    element: <InstitutionPage />,
  },
  {
    path: '/vision',
    element: <VisionPage />,
  },
  {
    path: '/expertises',
    element: <ExpertisesPage />,
  },
  {
    path: '/expertises/:slug',
    element: <ExpertiseRoute />,
  },
  {
    path: '/domaines/:slug',
    element: <ExpertiseRoute />,
  },
  {
    path: '/architecture',
    element: <ArchitecturePage />,
  },
  {
    path: '/rapports',
    element: <RapportsPage />,
  },
  {
    path: '/audit-booking',
    element: <AuditBookingPage />,
  },
  {
    path: '/masterclass',
    element: <MasterclassPage />,
  },
  {
    path: '/verify/:type/:id',
    element: <VerificationPage />,
  },
  {
    path: '/moni_offer',
    element: <MoniOfferPage />,
  },
  {
    path: '/moni_offer/',
    element: <MoniOfferPage />,
  },
  {
    path: '/moni-offer',
    element: <MoniOfferPage />,
  },
  {
    path: '/moni-offer/',
    element: <MoniOfferPage />,
  },
];
