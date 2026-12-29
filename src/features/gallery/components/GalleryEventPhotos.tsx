import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import type { GalleryPhoto } from '@/features/gallery/types/gallery.types';

interface GalleryEventPhotosProps {
  photos: GalleryPhoto[];
  onSelectPhoto: (index: number) => void;
}

export function GalleryEventPhotos({ photos, onSelectPhoto }: GalleryEventPhotosProps) {
  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-extrabold text-brand-navy">
          Todas as fotos do evento ({photos.length})
        </h2>
        <span className="text-xs text-slate-500">
          Clique em qualquer foto para ampliar
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => onSelectPhoto(index)}
            className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden text-left hover:border-brand-blue/60 transition-colors cursor-pointer"
          >
            <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
              <img
                src={photo.url}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            {photo.caption && (
              <p className="p-4 text-xs text-slate-600 leading-relaxed">
                {photo.caption}
              </p>
            )}
          </button>
        ))}
      </div>
    </>
  );
}

export function GalleryEventNotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center gap-4">
      <Icon icon="lucide:image-off" className="w-12 h-12 text-slate-300" />
      <h1 className="text-2xl font-black text-brand-navy">Álbum não encontrado</h1>
      <p className="text-sm text-slate-500 max-w-md">
        Não encontramos fotos para este evento. Você pode explorar todos os álbuns disponíveis na nossa galeria.
      </p>
      <Link
        to="/galeria"
        className="px-6 py-2.5 rounded-full bg-brand-blue text-white text-xs font-bold hover:bg-brand-navy transition-colors"
      >
        Voltar para a Galeria
      </Link>
    </div>
  );
}
