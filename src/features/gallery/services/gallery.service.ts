import { httpClient, type HttpClient } from '@/core/http';
import type { GalleryAlbum, GalleryPhoto } from '../types/gallery.types';

export function extractPhotosFromHtml(html: string, fallbackTitle: string): GalleryPhoto[] {
  if (!html) return [];

  if (typeof window !== 'undefined' && typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const galleryImgs = Array.from(doc.querySelectorAll('.post-gallery img'));
    const targetImgs = galleryImgs.length > 0 ? galleryImgs : Array.from(doc.querySelectorAll('img'));

    const photos: GalleryPhoto[] = [];
    targetImgs.forEach((img, index) => {
      const src = img.getAttribute('src')?.trim() || '';
      if (!src) return;
      const figure = img.closest('figure');
      const caption = figure?.querySelector('figcaption')?.textContent?.trim() || undefined;
      const alt = img.getAttribute('alt')?.trim() || `${fallbackTitle} - Foto ${index + 1}`;
      photos.push({
        id: `html-img-${index}-${src.slice(-12)}`,
        url: src,
        alt,
        ...(caption ? { caption } : {}),
      });
    });

    return photos;
  }

  return [];
}

function mapApiAlbumToGalleryAlbum(raw: any): GalleryAlbum {
  const photos: GalleryPhoto[] = Array.isArray(raw.photos)
    ? raw.photos.map((p: any, idx: number) => ({
        id: String(p.id || `photo-${idx}`),
        url: p.url,
        alt: p.caption || `${raw.title} - Foto ${idx + 1}`,
        ...(p.caption ? { caption: p.caption } : {}),
      }))
    : [];

  const publishedPosts = Array.isArray(raw.posts)
    ? raw.posts.filter((p: any) => p.published !== false)
    : [];
  const linkedPost = publishedPosts[0];

  const date = raw.eventDate || raw.createdAt
    ? new Date(raw.eventDate || raw.createdAt).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : 'Evento';

  return {
    id: String(raw.id),
    slug: raw.slug || String(raw.id),
    title: raw.title,
    subtitle: raw.description || 'Confira os registros fotográficos deste evento no CSFA.',
    category: raw.category || 'Eventos',
    date,
    coverUrl: raw.coverUrl || photos[0]?.url || '/interno-colegio.jpg',
    photos,
    ...(linkedPost?.slug ? { postSlug: linkedPost.slug } : {}),
  };
}

export class GalleryService {
  private readonly client: HttpClient;

  constructor(client: HttpClient = httpClient) {
    this.client = client;
  }

  async getAlbums(): Promise<GalleryAlbum[]> {
    try {
      const res = await this.client.get<any>('/gallery/albums');
      const rawList = Array.isArray(res) ? res : res?.data || [];
      return Array.isArray(rawList)
        ? rawList.map(mapApiAlbumToGalleryAlbum).filter((a) => a.photos.length > 0)
        : [];
    } catch {
      return [];
    }
  }

  async getAlbumBySlug(slug: string): Promise<GalleryAlbum | null> {
    try {
      const res = await this.client.get<any>(`/gallery/albums/${slug}`);
      const raw = res?.data || res;
      if (raw && raw.id) {
        return mapApiAlbumToGalleryAlbum(raw);
      }
    } catch {
      // Fallback para busca pelo post vinculado
    }

    try {
      const postRes = await this.client.get<any>(`/posts/${slug}`);
      const post = postRes?.data || postRes;
      if (post?.album?.id) {
        return mapApiAlbumToGalleryAlbum({
          ...post.album,
          posts: [{ id: post.id, title: post.title, slug: post.slug, published: true }],
        });
      }
    } catch {
      // ignore
    }

    return null;
  }
}

export const galleryService = new GalleryService();
