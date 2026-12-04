export interface GalleryPhoto {
  id: string;
  url: string;
  alt: string;
  caption?: string;
}

export interface GalleryAlbum {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  coverUrl: string;
  photos: GalleryPhoto[];
  postSlug?: string;
}
