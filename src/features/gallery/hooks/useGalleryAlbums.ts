import { useEffect, useMemo, useState } from 'react';
import { galleryService } from '../services/gallery.service';
import type { GalleryAlbum } from '../types/gallery.types';

export function useGalleryAlbums() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  useEffect(() => {
    let active = true;

    galleryService
      .getAlbums()
      .then((data) => {
        if (active) {
          setAlbums(data);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(albums.map((album) => album.category).filter(Boolean)));
    return ['Todos', ...unique];
  }, [albums]);

  const filteredAlbums = useMemo(() => {
    if (selectedCategory === 'Todos') return albums;
    return albums.filter((album) => album.category === selectedCategory);
  }, [albums, selectedCategory]);

  return {
    albums: filteredAlbums,
    categories,
    selectedCategory,
    setSelectedCategory,
    isLoading,
  };
}
