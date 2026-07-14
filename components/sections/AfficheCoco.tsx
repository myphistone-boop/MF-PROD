
import React, { useState } from 'react';
import { View } from '../../types';
import { ASSETS } from '../../assets';
import { Sparkles, Ticket, ArrowRight, Zap } from 'lucide-react';
import Lightbox from '../ui/Lightbox';

interface AfficheCocoProps {
  onNavigate: (view: View, context?: any) => void;
}

const AfficheCoco: React.FC<AfficheCocoProps> = ({ onNavigate }) => {
  const [zoomed, setZoomed] = useState(false);

  return (
    <section className="relative pt-8 pb-12 lg:pt-10 lg:pb-20 bg-brand-light dark:bg-brand-dark lg:transition-colors lg:duration-500 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 opacity-50" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-center lg:opacity-0 lg:translate-y-10 lg:animate-fade-in-up">

          {/* Affiche */}
          <div className="w-full lg:w-2/5 order-1">
            <div
              onClick={() => setZoomed(true)}
              className="relative rounded-[2rem] lg:rounded-[3.5rem] overflow-hidden border-4 border-white dark:border-brand-dark-soft shadow-2xl aspect-[2/3] bg-black max-w-[420px] mx-auto cursor-zoom-in"
            >
              <img src={ASSETS.SAISON_26_27.COCO_AFFICHE} className="w-full h-full object-cover" alt="Affiche du spectacle COCO" loading="eager" />

              <div className="absolute top-4 left-4 lg:top-8 lg:left-8 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-xl bg-brand-dark/30 border border-white/20">
                <div className="relative w-2 h-2 rounded-full bg-brand-orange animate-pulse"></div>
                <span className="text-[8px] lg:text-[10px] font-black uppercase tracking-widest text-white">À l'affiche : COCO</span>
              </div>
            </div>
          </div>

          {/* Texte */}
          <div className="w-full lg:w-3/5 order-2">
            <div className="relative p-8 lg:p-12 bg-white dark:bg-brand-dark-soft border border-black/5 dark:border-white/10 rounded-[2rem] lg:rounded-[3.5rem] shadow-2xl transition-all duration-500 hover:border-brand-orange/30 group">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-orange via-brand-magenta to-brand-cyan rounded-t-full"></div>

              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-brand-orange/30 bg-brand-orange/10 mb-6">
                <Sparkles size={14} className="text-brand-orange animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.4em] text-brand-orange font-black">Actuellement à l'affiche</span>
              </div>

              <h2 className="font-sans font-black text-5xl lg:text-7xl text-brand-dark dark:text-white leading-[0.85] tracking-tighter mb-6 uppercase">
                <span className="gradient-text italic">COCO</span>
              </h2>

              <p className="text-lg lg:text-xl text-brand-dark/60 dark:text-brand-light/60 font-light leading-relaxed mb-8">
                Un voyage coloré et émouvant inspiré des traditions et de la magie des souvenirs. Une épopée musicale pour toute la famille.
              </p>

              <div className="flex items-center gap-4 text-brand-dark/40 dark:text-white/40 mb-10">
                <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                  <Zap size={16} />
                </div>
                <span className="text-xs font-black uppercase tracking-widest">Spectacle 100% Live — Pour toute la famille</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={ASSETS.SAISON_26_27.BILLETTERIE_COCO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-between gap-4 py-5 lg:py-6 px-8 rounded-full bg-brand-magenta text-white font-black uppercase tracking-widest text-xs lg:text-sm shadow-xl hover:scale-[1.02] transition-transform"
                >
                  <span className="flex items-center gap-3"><Ticket size={18} /> Billetterie</span>
                  <ArrowRight size={18} />
                </a>
                <button
                  onClick={() => onNavigate(View.PRODUCTION_SPECTACLES, { sectionId: 'coco' })}
                  className="flex-1 inline-flex items-center justify-center gap-3 py-5 lg:py-6 px-8 rounded-full border border-brand-cyan text-brand-cyan font-black uppercase tracking-widest text-xs lg:text-sm hover:bg-brand-cyan/10 transition-colors"
                >
                  En savoir plus
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {zoomed && (
        <Lightbox
          src={ASSETS.SAISON_26_27.COCO_AFFICHE}
          alt="Affiche du spectacle COCO"
          onClose={() => setZoomed(false)}
        />
      )}
    </section>
  );
};

export default AfficheCoco;
