import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useGalleryAlbums } from '../hooks/useGalleryAlbums';
import type { GalleryAlbum } from '../types/gallery.types';
import { PhotoLightbox } from './PhotoLightbox';

export function GalleryAlbumGrid() {
  const { albums, categories, selectedCategory, setSelectedCategory, isLoading } = useGalleryAlbums();
  const [activeAlbum, setActiveAlbum] = useState<GalleryAlbum | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const openAlbumAt = (album: GalleryAlbum, photoIndex = 0) => {
    setActiveAlbum(album);
    setActivePhotoIndex(photoIndex);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      {/* Filtros por categoria */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const isActive = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/25'
                    : 'bg-white text-slate-600 border border-sky-100 hover:border-brand-blue/40 hover:text-brand-navy'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-semibold text-slate-500">
          {albums.length} {albums.length === 1 ? 'álbum disponível' : 'álbuns disponíveis'}
        </span>
      </div>

      {/* Estado de carregamento */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((skeleton) => (
            <div
              key={skeleton}
              className="rounded-3xl bg-white border border-sky-100 p-5 space-y-4 animate-pulse"
            >
              <div className="h-56 rounded-2xl bg-sky-50" />
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((thumb) => (
                  <div key={thumb} className="h-14 rounded-xl bg-sky-50" />
                ))}
              </div>
              <div className="h-5 w-2/3 rounded bg-slate-100" />
              <div className="h-4 w-full rounded bg-slate-100" />
            </div>
          ))}
        </div>
      ) : albums.length === 0 ? (
        <div className="rounded-3xl bg-white border border-sky-100 p-12 text-center shadow-xs">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-sky-50 text-brand-blue flex items-center justify-center">
            <Icon icon="lucide:images" className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-extrabold text-brand-navy mb-2">
            Nenhum álbum publicado ainda
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            Em breve compartilharemos aqui os registros de eventos, projetos pedagógicos e momentos especiais do Colégio São Francisco de Assis.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {albums.map((album) => {
            const previewThumbs = album.photos.slice(0, 4);
            const remainingCount = Math.max(album.photos.length - 4, 0);

            return (
              <article
                key={album.id}
                className="group bg-white rounded-3xl border border-sky-100 shadow-sm shadow-brand-navy/5 overflow-hidden hover:shadow-xl hover:shadow-brand-blue/15 hover:border-brand-blue/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Capa principal clicável */}
                  <button
                    type="button"
                    onClick={() => openAlbumAt(album, 0)}
                    className="relative block w-full aspect-[16/10] overflow-hidden bg-sky-50 text-left cursor-pointer"
                  >
                    <img
                      src={album.coverUrl}
                      alt={album.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/55 via-transparent to-transparent opacity-80 group-hover:opacity-65 transition-opacity" />

                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-white/95 text-brand-navy text-[11px] font-bold uppercase tracking-wider shadow-xs">
                        {album.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-navy/85 text-white text-xs font-bold backdrop-blur-xs">
                      <Icon icon="lucide:images" className="w-3.5 h-3.5 text-brand-blue" />
                      <span>
                        {album.photos.length} {album.photos.length === 1 ? 'foto' : 'fotos'}
                      </span>
                    </div>
                  </button>

                  {/* Tira de miniaturas do álbum */}
                  <div className="px-5 pt-4">
                    <div className="grid grid-cols-4 gap-2">
                      {previewThumbs.map((photo, idx) => {
                        const isLastWithMore = idx === 3 && remainingCount > 0;
                        return (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() => openAlbumAt(album, idx)}
                            aria-label={`Abrir foto ${idx + 1} do álbum ${album.title}`}
                            className="relative aspect-[4/3] rounded-xl overflow-hidden border border-sky-100 hover:border-brand-blue transition-all cursor-pointer group/thumb bg-sky-50"
                          >
                            <img
                              src={photo.url}
                              alt={photo.alt}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover/thumb:scale-110 transition-transform duration-300"
                            />
                            {isLastWithMore && (
                              <span className="absolute inset-0 bg-brand-navy/70 text-white text-xs font-extrabold flex items-center justify-center">
                                +{remainingCount}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Título e descrição */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-2">
                      <Icon icon="lucide:calendar" className="w-3.5 h-3.5 text-brand-blue" />
                      <span>{album.date}</span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-extrabold text-brand-navy mb-2 leading-snug group-hover:text-brand-blue transition-colors">
                      {album.title}
                    </h2>

                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {album.subtitle}
                    </p>
                  </div>
                </div>

                {/* Ações do card */}
                <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    to={`/galeria/${album.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-blue hover:text-brand-navy transition-colors"
                  >
                    <Icon icon="lucide:images" className="w-4 h-4" />
                    <span>Abrir página do álbum</span>
                  </Link>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openAlbumAt(album, 0)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-brand-blue transition-colors cursor-pointer"
                    >
                      <Icon icon="lucide:expand" className="w-3.5 h-3.5" />
                      <span>Ampliar</span>
                    </button>
                    {album.postSlug && (
                      <Link
                        to={`/noticias/${album.postSlug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-brand-blue transition-colors"
                      >
                        <span>Matéria</span>
                        <Icon icon="lucide:arrow-right" className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {activeAlbum && (
        <PhotoLightbox
          title={activeAlbum.title}
          photos={activeAlbum.photos}
          currentIndex={activePhotoIndex}
          postSlug={activeAlbum.postSlug}
          onSelectIndex={setActivePhotoIndex}
          onClose={() => setActiveAlbum(null)}
        />
      )}
    </section>
  );
}
