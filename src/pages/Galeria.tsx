import { PageHero, ContactCTA } from '@/components/shared';
import { GalleryAlbumGrid } from '@/features/gallery';

export const GaleriaPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800 flex flex-col">
      <PageHero
        eyebrow="Memórias e Eventos"
        title={
          <>
            Galeria de <span className="text-brand-blue">Fotos</span>
          </>
        }
        subtitle="Explore os álbuns de eventos, campeonatos, projetos pedagógicos e a estrutura do Colégio São Francisco de Assis. Clique nas miniaturas para ampliar."
      />

      <main className="flex-1 pb-20">
        <GalleryAlbumGrid />

        <div className="max-w-6xl mx-auto px-6">
          <ContactCTA />
        </div>
      </main>
    </div>
  );
};

export default GaleriaPage;
