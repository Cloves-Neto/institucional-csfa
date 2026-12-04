import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import type { GalleryPhoto } from '../types/gallery.types';

interface PhotoLightboxProps {
  title: string;
  photos: GalleryPhoto[];
  currentIndex: number;
  postSlug?: string;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export function PhotoLightbox({
  title,
  photos,
  currentIndex,
  postSlug,
  onSelectIndex,
  onClose,
}: PhotoLightboxProps) {
  const total = photos.length;
  const safeIndex = total > 0 ? Math.min(Math.max(currentIndex, 0), total - 1) : 0;
  const currentPhoto = photos[safeIndex];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && total > 1) {
        onSelectIndex((safeIndex + 1) % total);
      } else if (event.key === 'ArrowLeft' && total > 1) {
        onSelectIndex((safeIndex - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onSelectIndex, safeIndex, total]);

  if (!currentPhoto) return null;

  const handlePrev = () => onSelectIndex((safeIndex - 1 + total) % total);
  const handleNext = () => onSelectIndex((safeIndex + 1) % total);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Visualizador de fotos: ${title}`}
      className="fixed inset-0 z-[100] bg-brand-navy/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-popup-in"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="w-full max-w-6xl mx-auto flex items-center justify-between gap-4 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full bg-brand-blue/25 border border-brand-blue/40 text-sky-200 text-xs font-bold shrink-0">
              {safeIndex + 1} / {total}
            </span>
            <h3 className="text-sm sm:text-base font-bold truncate">{title}</h3>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {postSlug && (
            <Link
              to={`/noticias/${postSlug}`}
              onClick={onClose}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-brand-blue text-white text-xs font-bold border border-white/15 transition-colors"
            >
              <span>Ler matéria</span>
              <Icon icon="lucide:external-link" className="w-3.5 h-3.5" />
            </Link>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualizador"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main image stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto anterior"
            className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-full bg-white/12 hover:bg-brand-blue text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
          >
            <Icon icon="lucide:chevron-left" className="w-6 h-6" />
          </button>
        )}

        <figure className="max-w-5xl max-h-full flex flex-col items-center justify-center px-12 sm:px-16">
          <img
            src={currentPhoto.url}
            alt={currentPhoto.alt}
            className="max-h-[65vh] max-w-full w-auto h-auto object-contain rounded-2xl shadow-2xl border border-white/10 bg-black/20"
          />
          {currentPhoto.caption && (
            <figcaption className="mt-3 text-center text-xs sm:text-sm text-sky-100/90 max-w-2xl leading-relaxed">
              {currentPhoto.caption}
            </figcaption>
          )}
        </figure>

        {total > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Próxima foto"
            className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-full bg-white/12 hover:bg-brand-blue text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
          >
            <Icon icon="lucide:chevron-right" className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Thumbnail strip */}
      {total > 1 && (
        <div
          className="w-full max-w-4xl mx-auto flex items-center justify-center gap-2.5 overflow-x-auto py-1"
          onClick={(e) => e.stopPropagation()}
        >
          {photos.map((photo, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-label={`Ver foto ${idx + 1}`}
                className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                  isActive
                    ? 'border-brand-blue scale-105 shadow-lg shadow-brand-blue/30 opacity-100'
                    : 'border-white/15 opacity-55 hover:opacity-90'
                }`}
              >
                <img
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
