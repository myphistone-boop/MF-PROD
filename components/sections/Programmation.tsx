
import React, { useState } from 'react';
import { ASSETS } from '../../assets';
import { CalendarDays, Phone, Star, MapPin } from 'lucide-react';
import Lightbox from '../ui/Lightbox';

/**
 * Section Programmation : l'affiche des événements de L'Atelier MF Prod à Cornas.
 */
const Programmation: React.FC = () => {
  const [zoomed, setZoomed] = useState(false);

  return (
    <section id="programmation" className="relative py-12 lg:py-20 bg-brand-light dark:bg-brand-dark lg:transition-colors lg:duration-500 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-magenta/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center">

          {/* Texte */}
          <div className="w-full lg:w-2/5 text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-brand-magenta/30 bg-brand-magenta/10 mb-6">
              <CalendarDays size={14} className="text-brand-magenta" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand-magenta font-black">L'Atelier MF Prod — Cornas</span>
            </div>

            <h2 className="font-sans font-black text-4xl lg:text-6xl text-brand-dark dark:text-white uppercase tracking-tighter leading-none mb-6">
              PROGRAM<wbr />MATION<br /><span className="gradient-text italic">2026-2027</span>
            </h2>

            <p className="text-base lg:text-xl text-brand-dark/60 dark:text-brand-light/60 font-light leading-relaxed mb-8">
              Chaque mois, un événement ou un spectacle dans votre salle de spectacle à Cornas : concerts, karaokés, blind tests et spectacles pour toute la famille.
            </p>

            <div className="flex flex-col gap-4 mb-10 items-center lg:items-start">
              <div className="flex items-center gap-4 text-brand-dark/40 dark:text-white/40">
                <div className="w-8 h-8 rounded-full bg-brand-magenta/10 flex items-center justify-center text-brand-magenta flex-shrink-0">
                  <Star size={16} />
                </div>
                <span className="text-xs font-black uppercase tracking-widest">Ouverture de saison le 18 septembre 2026</span>
              </div>
              <div className="flex items-center gap-4 text-brand-dark/40 dark:text-white/40">
                <div className="w-8 h-8 rounded-full bg-brand-cyan/10 flex items-center justify-center text-brand-cyan flex-shrink-0">
                  <MapPin size={16} />
                </div>
                <span className="text-xs font-black uppercase tracking-widest">L'Atelier MF Prod — Cornas (07)</span>
              </div>
            </div>

            <a
              href={ASSETS.SAISON_26_27.TELEPHONE_LINK}
              className="inline-flex items-center justify-center gap-3 py-5 lg:py-6 px-10 lg:px-12 rounded-full bg-brand-magenta text-white font-black uppercase tracking-widest text-xs lg:text-sm shadow-xl hover:scale-[1.02] transition-transform"
            >
              <Phone size={18} /> Réservations : {ASSETS.SAISON_26_27.TELEPHONE}
            </a>
          </div>

          {/* Affiche programmation */}
          <div className="w-full lg:w-3/5 order-1 lg:order-2">
            <button
              onClick={() => setZoomed(true)}
              className="block w-full max-w-[540px] mx-auto group cursor-zoom-in"
              aria-label="Voir la programmation en grand"
            >
              <div className="relative rounded-[2rem] lg:rounded-[3rem] overflow-hidden border-4 border-white dark:border-brand-dark-soft shadow-2xl transition-all duration-500 group-hover:border-brand-magenta/40 group-hover:scale-[1.01] bg-brand-dark-soft">
                <img
                  src={ASSETS.SAISON_26_27.PROGRAMMATION}
                  alt="Programmation 2026-2027 de L'Atelier MF Prod à Cornas"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {zoomed && (
        <Lightbox
          src={ASSETS.SAISON_26_27.PROGRAMMATION}
          alt="Programmation 2026-2027 de L'Atelier MF Prod à Cornas"
          onClose={() => setZoomed(false)}
        />
      )}
    </section>
  );
};

export default Programmation;
