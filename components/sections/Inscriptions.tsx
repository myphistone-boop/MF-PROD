
import React, { useState } from 'react';
import { ASSETS } from '../../assets';
import { Calendar, Download, Phone, ZoomIn } from 'lucide-react';
import Lightbox from '../ui/Lightbox';

/**
 * Section Inscriptions Saison 2026-2027 : fiche d'inscription téléchargeable + contact.
 */
const Inscriptions: React.FC = () => {
  const [zoomed, setZoomed] = useState(false);

  return (
    <section id="inscriptions" className="relative py-12 lg:py-20 bg-brand-light dark:bg-brand-dark lg:transition-colors lg:duration-500 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="relative p-8 lg:p-16 rounded-[2rem] lg:rounded-[4rem] bg-brand-dark text-white border-2 border-white/10 overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/10 via-transparent to-brand-magenta/10 pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border-2 border-brand-orange/50 bg-brand-orange/10 mb-8 animate-breathe">
                <Calendar size={16} className="text-brand-orange" />
                <span className="text-[10px] lg:text-xs uppercase tracking-[0.4em] text-white font-black">Saison 2026-2027 — {ASSETS.SAISON_26_27.DEMARRAGE}</span>
              </div>

              <h2 className="font-sans font-black text-4xl lg:text-6xl uppercase tracking-tighter leading-none mb-6">
                INSCRIPTIONS <br /><span className="gradient-text italic">OUVERTES</span>
              </h2>

              <p className="text-base lg:text-xl font-light text-white/60 leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0">
                Rejoignez MF Prod pour la saison 2026-2027. Téléchargez la fiche d'inscription, complétez-la et contactez-nous pour finaliser votre inscription.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href={ASSETS.SAISON_26_27.FICHE_INSCRIPTION}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 py-5 lg:py-6 px-8 lg:px-12 rounded-full bg-brand-cyan text-brand-dark font-black uppercase tracking-widest text-xs lg:text-sm shadow-[0_15px_30px_rgba(0,210,255,0.3)] hover:scale-[1.02] transition-transform"
                >
                  <Download size={18} /> Fiche d'inscription (PDF)
                </a>
                <a
                  href={ASSETS.SAISON_26_27.TELEPHONE_LINK}
                  className="inline-flex items-center justify-center gap-3 py-5 lg:py-6 px-8 lg:px-12 rounded-full border border-white/20 text-white font-black uppercase tracking-widest text-xs lg:text-sm hover:bg-white/10 transition-colors"
                >
                  <Phone size={18} /> {ASSETS.SAISON_26_27.TELEPHONE}
                </a>
              </div>
            </div>

            {/* Aperçu de la fiche d'inscription - clic pour agrandir */}
            <button
              onClick={() => setZoomed(true)}
              className="hidden lg:block w-72 flex-shrink-0 group cursor-zoom-in"
              aria-label="Agrandir la fiche d'inscription"
            >
              <div className="relative rounded-[2rem] overflow-hidden border-2 border-white/10 bg-white shadow-2xl transition-all duration-500 group-hover:border-brand-cyan/60 group-hover:scale-[1.03]">
                <img
                  src="/fiche-inscription-preview.webp"
                  alt="Aperçu de la fiche d'inscription MF Prod 2026-2027"
                  className="w-full h-auto"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-5">
                  <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white">
                    <ZoomIn size={14} /> Agrandir
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {zoomed && (
        <Lightbox
          src="/fiche-inscription-preview.webp"
          alt="Fiche d'inscription MF Prod 2026-2027"
          onClose={() => setZoomed(false)}
        />
      )}
    </section>
  );
};

export default Inscriptions;
