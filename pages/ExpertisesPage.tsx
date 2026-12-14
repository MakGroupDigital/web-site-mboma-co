import React from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { EXPERTISES } from '../constants';

const slugMap: Record<string, string> = {
  'transformation-numerique': 'Transformation Numérique',
  'ecosystemes-innovation': 'Structuration d’Écosystèmes',
  'gouvernance-programmes': 'Gouvernance de Programmes',
  'pilotage-programmes': 'Gouvernance de Programmes',
  'ingenierie-developpement': 'Ingénierie de Développement',
  'traitement-donnees': 'Traitement des Données',
  'donnees': 'Traitement des Données',
  'valorisation-donnees': 'Valorisation de Données',
  'blockchain': 'Tokenisation & Blockchain',
};

const ExpertisesPage: React.FC = () => {
  const { slug } = useParams();
  const selectedTitle = slug ? slugMap[slug] : undefined;
  const selected = selectedTitle ? EXPERTISES.find((item) => item.title === selectedTitle) : undefined;
  const visibleExpertises = selected ? [selected, ...EXPERTISES.filter((item) => item.title !== selected.title)] : EXPERTISES;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <section className="py-24 lg:py-40 bg-institutional-grey text-white overflow-hidden relative">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}>
              <h1 className="text-xs uppercase tracking-[0.3em] font-bold text-institutional-lightGreen mb-6">
                {selected ? `${selected.title} à Kinshasa et en RDC` : 'Expertises Prioritaires'}
              </h1>
              <h2 className="font-sans text-4xl lg:text-5xl leading-tight mb-12">Concevoir le cadre. <br /> <span className="text-institutional-lightGreen italic">Garantir l'impact</span>.</h2>
              {selected && (
                <div className="mb-10 p-6 border-l-2 border-institutional-orange bg-white/5">
                  <h3 className="text-2xl font-bold mb-3">{selected.title}</h3>
                  <p className="font-serif text-white/70 leading-relaxed">{selected.desc} MboMa & Co. accompagne les institutions, entreprises et organisations à Kinshasa, en République démocratique du Congo et en Afrique centrale.</p>
                </div>
              )}
              <div className="space-y-8">
                {visibleExpertises.map((item, i) => (
                  <div key={i} className="flex items-start gap-6 group">
                    <div className="mt-4 w-8 h-[1px] bg-institutional-orange group-hover:w-16 transition-all" />
                    <div>
                      <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                      <p className="text-sm text-white/50 font-serif italic">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-4 opacity-30" aria-hidden="true">
              <div className="aspect-square bg-white/10 border border-white/5"></div>
              <div className="aspect-square bg-institutional-green border border-white/5"></div>
              <div className="aspect-square bg-white border border-white/5"></div>
              <div className="aspect-square bg-institutional-orange border border-white/5"></div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default ExpertisesPage;
