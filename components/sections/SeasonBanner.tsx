
import React from 'react';
import { ASSETS } from '../../assets';
import { Sparkles, Phone } from 'lucide-react';

/**
 * Banderole d'annonce Saison 2026-2027 affichée en haut de la page d'accueil.
 * Texte défilant en continu (marquee) avec le téléphone cliquable.
 */
const SeasonBanner: React.FC = () => {
  const items = Array.from({ length: 6 });

  return (
    <div className="w-full pt-24 lg:pt-36">
      <a
        href={ASSETS.SAISON_26_27.TELEPHONE_LINK}
        className="block w-full overflow-hidden bg-gradient-to-r from-brand-cyan via-brand-magenta to-brand-orange py-2.5 lg:py-3 shadow-[0_10px_30px_rgba(255,0,122,0.3)]"
        aria-label="Saison 2026-2027, démarrage le 7 septembre. Appeler le 06 06 57 89 51"
      >
        <div className="flex whitespace-nowrap animate-marquee" style={{ animationDuration: '30s' }}>
          {[0, 1].map((half) => (
            <div key={half} className="flex" aria-hidden={half === 1}>
              {items.map((_, i) => (
                <span key={i} className="flex items-center gap-3 px-6 text-white text-[10px] lg:text-xs font-black uppercase tracking-[0.25em]">
                  <Sparkles size={12} className="flex-shrink-0" />
                  Saison 2026-2027 — {ASSETS.SAISON_26_27.DEMARRAGE}
                  <Phone size={12} className="flex-shrink-0 ml-3" />
                  {ASSETS.SAISON_26_27.TELEPHONE}
                </span>
              ))}
            </div>
          ))}
        </div>
      </a>
    </div>
  );
};

export default SeasonBanner;
