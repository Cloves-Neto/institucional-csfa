import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PageHero, ContactCTA } from '@/components/shared';
import { galleryService, PhotoLightbox, type GalleryAlbum } from '@/features/gallery';

export const GaleriaEventoPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [album, setAlbum] = useState<GalleryAlbum | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    if (!slug) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    galleryService
      .getAlbumBySlug(slug)
      .then((data) => {
        if (active) setAlbum(data);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-sm font-medium text-slate-500">
        Carregando álbum do evento...
      </div>
    );
  }

  if (!album) {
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

  return (
    <div className="bg-white min-h-screen font-sans text-slate-800 flex flex-col">
      <PageHero
        eyebrow={`${album.category} · ${album.date}`}
        title={album.title}
        subtitle={album.subtitle}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/galeria"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-200 text-brand-navy text-xs font-bold hover:border-brand-blue transition-colors"
          >
            <Icon icon="lucide:arrow-left" className="w-4 h-4" />
            Todos os Álbuns
          </Link>
          {album.postSlug && (
            <Link
              to={`/noticias/${album.postSlug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-blue text-white text-xs font-bold hover:bg-brand-navy transition-colors"
            >
              <Icon icon="lucide:newspaper" className="w-4 h-4" />
              Ler matéria completa
            </Link>
          )}
        </div>
      </PageHero>

      <main className="flex-1 pb-20">
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-extrabold text-brand-navy">
              Todas as fotos do evento ({album.photos.length})
            </h2>
            <span className="text-xs text-slate-500">
              Clique em qualquer foto para ampliar
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {album.photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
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

          <ContactCTA />
        </section>
      </main>

      {lightboxIndex !== null && (
        <PhotoLightbox
          title={album.title}
          photos={album.photos}
          currentIndex={lightboxIndex}
          postSlug={album.postSlug}
          onSelectIndex={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
};

export default GaleriaEventoPage;
