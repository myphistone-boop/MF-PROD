
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxProps {
  src: string;
  alt?: string;
  onClose: () => void;
}

/**
 * Visionneuse plein écran : affiche une image par-dessus la page,
 * fermeture par la croix, un clic en dehors de l'image ou la touche Échap.
 */
const Lightbox: React.FC<LightboxProps> = ({ src, alt, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-brand-dark/95 backdrop-blur-xl flex items-center justify-center p-4 lg:p-10"
      onClick={onClose}
    >
      <button
        aria-label="Fermer l'image"
        onClick={onClose}
        className="absolute top-6 right-6 lg:top-10 lg:right-10 w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-brand-magenta transition-all z-[110] shadow-2xl active:scale-90"
      >
        <X size={28} />
      </button>

      <img
        src={src}
        alt={alt || ''}
        className="max-w-full max-h-full object-contain rounded-2xl shadow-[0_50px_100px_rgba(0,0,0,0.9)] border border-white/10"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};

export default Lightbox;
