import { useEffect, useState } from 'react';
import { galleryService } from '@/features/gallery/services/gallery.service';
import type { GalleryAlbum } from '@/features/gallery/types/gallery.types';

export function useGalleryAlbum(slug?: string) {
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

  return {
    album,
    isLoading,
    lightboxIndex,
    setLightboxIndex,
  };
}
