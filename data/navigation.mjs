import { capabilities, capabilityGroups } from './capabilities.mjs';
import { servicePages } from './services-content.mjs';

export const quickNavigation = [
  {
    "title": "Accès rapides",
    "links": [
      {
        "path": "/",
        "label": "Accueil"
      },
      {
        "path": "/domaines",
        "label": "Services et domaines"
      },
      {
        "path": "/expertises",
        "label": "Expertises"
      },
      {
        "path": "/audit-informatique-kinshasa",
        "label": "Comparer les audits"
      },
      {
        "path": "/audit-booking",
        "label": "Réserver un audit"
      },
      {
        "path": "/technology-partnership-program",
        "label": "Programme partenaires"
      }
    ]
  },
  {
    "title": "Institution et ressources",
    "links": [
      {
        "path": "/institution",
        "label": "Institution"
      },
      {
        "path": "/vision",
        "label": "Vision et valeurs"
      },
      {
        "path": "/architecture",
        "label": "Architecture institutionnelle"
      },
      {
        "path": "/rapports",
        "label": "Rapports et publications"
      },
      {
        "path": "/rapports/rapport-annuel-2026",
        "label": "Rapport annuel 2026"
      },
      {
        "path": "/rapports/rapport-annuel-2025",
        "label": "Rapport annuel 2025"
      },
      {
        "path": "/masterclass",
        "label": "Masterclass"
      },
      {
        "path": "/moni_offer",
        "label": "Offre Moni"
      }
    ]
  },
  {
    "title": "Expertises",
    "links": [
      {
        "path": "/expertises/transformation-numerique",
        "label": "Transformation numérique"
      },
      {
        "path": "/expertises/ecosystemes-innovation",
        "label": "Écosystèmes d’innovation"
      },
      {
        "path": "/expertises/gouvernance-programmes",
        "label": "Gouvernance des programmes"
      },
      {
        "path": "/expertises/ingenierie-developpement",
        "label": "Ingénierie du développement"
      },
      {
        "path": "/expertises/donnees",
        "label": "Expertise Données"
      },
      {
        "path": "/expertises/blockchain",
        "label": "Expertise Blockchain"
      }
    ]
  }
,{title:'Audits et data science',links:servicePages.filter(p=>!capabilities.includes(p)).map(p=>({path:'/'+p.slug,label:p.title}))},...capabilityGroups.map(g=>({title:g.title,links:g.ids.map(slug=>({path:'/'+slug,label:capabilities.find(p=>p.slug===slug).title}))}))];
