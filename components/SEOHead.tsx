import React from 'react';

const SEOHead: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService", "Corporation"],
        "@id": "https://www.mboma.org/#organization",
        "name": "MboMa & Co.",
        "alternateName": ["MboMa", "MboMa and Company", "Cabinet MboMa & Co.", "Institution MboMa & Co.", "Structure MboMa & Co.", "Entreprise MboMa & Co."],
        "description": "Cabinet institutionnel, entreprise et structure panafricaine de pilotage, gouvernance, conseil, transformation numérique, innovation et ingénierie du développement.",
        "url": "https://www.mboma.org/",
        "logo": { "@type": "ImageObject", "url": "https://www.mboma.org/mboma-logo-icon.png" },
        "image": "https://www.mboma.org/mboma-logo-partage.png",
        "email": "co@mboma.org",
        "telephone": "+243978324865",
        "foundingDate": "2024",
        "slogan": "Nous ne faisons pas du bruit. Nous laissons une trace.",
        "inLanguage": "fr",
        "areaServed": [
          { "@type": "Country", "name": "République démocratique du Congo" },
          { "@type": "City", "name": "Kinshasa" },
          { "@type": "Country", "name": "République du Congo" },
          { "@type": "Place", "name": "Afrique centrale" },
          { "@type": "Place", "name": "Afrique" }
        ],
        "address": [
          { "@type": "PostalAddress", "streetAddress": "16 Avenue Adama", "addressLocality": "Kinshasa", "addressRegion": "Kinshasa", "addressCountry": "CD" },
          { "@type": "PostalAddress", "addressLocality": "Brazzaville", "addressCountry": "CG" },
          { "@type": "PostalAddress", "addressLocality": "Paris", "addressCountry": "FR" }
        ],
        "knowsAbout": [
          "Gouvernance institutionnelle",
          "Pilotage de projets complexes",
          "Conseil en transformation numérique",
          "Cybersécurité",
          "Audit de conformité RGPD",
          "Infrastructure cloud",
          "Structuration d'écosystèmes",
          "Tokenisation",
          "Blockchain",
          "Traitement des données",
          "Ingénierie du développement",
          "Innovation africaine",
          "Souveraineté technologique"
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Services et expertises MboMa & Co.",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Transformation numérique" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Gouvernance de programmes" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Audit de conformité RGPD" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Audit de sécurité numérique" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Audit d'infrastructure cloud" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Structuration d'écosystèmes" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Ingénierie du développement" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Traitement et valorisation des données" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Tokenisation et blockchain" } }
          ]
        },
        "sameAs": ["https://www.mboma.org/"]
      },
      {
        "@type": "WebSite",
        "@id": "https://www.mboma.org/#website",
        "name": "MboMa & Co.",
        "alternateName": "Cabinet MboMa & Co.",
        "url": "https://www.mboma.org/",
        "inLanguage": ["fr-CD", "fr-CG", "fr-FR"],
        "publisher": { "@id": "https://www.mboma.org/#organization" },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://www.mboma.org/?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
};

export default SEOHead;
