import { Link, useParams } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PageHero, ContactCTA } from '@/components/shared';
import {
  useGalleryAlbum,
  GalleryEventPhotos,
  GalleryEventNotFound,
  PhotoLightbox,
} from '@/features/gallery';

export const GaleriaEventoPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { album, isLoading, lightboxIndex, setLightboxIndex } = useGalleryAlbum(slug);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-sm font-medium text-slate-500">
        Carregando álbum do evento...
      </div>
    );
  }

  if (!album) {
    return <GalleryEventNotFound />;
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
          <GalleryEventPhotos photos={album.photos} onSelectPhoto={setLightboxIndex} />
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
