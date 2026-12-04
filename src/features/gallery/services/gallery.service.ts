import { httpClient, type HttpClient } from '@/core/http';
import type { GalleryAlbum, GalleryPhoto } from '../types/gallery.types';

const FALLBACK_ALBUMS: GalleryAlbum[] = [
  {
    id: 'album-estrutura-csfa',
    slug: 'estrutura-e-laboratorios-csfa',
    title: 'Estrutura & Laboratórios CSFA',
    subtitle: 'Espaços planejados para aprendizado prático, ciências, tecnologia e convivência segura.',
    category: 'Estrutura',
    date: 'Institucional',
    coverUrl: '/interno-colegio.jpg',
    photos: [
      {
        id: 'est-1',
        url: '/interno-colegio.jpg',
        alt: 'Pátio e áreas internas do Colégio São Francisco de Assis',
        caption: 'Ambiente acolhedor e seguro para a convivência diária dos estudantes.',
      },
      {
        id: 'est-2',
        url: '/ensino-medio/laboratorio.jpg',
        alt: 'Laboratório de Ciências do Ensino Médio',
        caption: 'Laboratório equipado para aulas experimentais de Química, Física e Biologia.',
      },
      {
        id: 'est-3',
        url: '/ensino-fundamental/lab-ciencias.jpg',
        alt: 'Laboratório de Ciências do Ensino Fundamental',
        caption: 'Descobertas científicas na prática desde o Ensino Fundamental.',
      },
      {
        id: 'est-4',
        url: '/educacao-infantil/informatica.jpg',
        alt: 'Laboratório de Informática Educacional',
        caption: 'Tecnologia educacional integrada ao desenvolvimento lógico dos alunos.',
      },
    ],
  },
  {
    id: 'album-educacao-infantil',
    slug: 'educacao-infantil-e-vivencias',
    title: 'Educação Infantil & Vivências',
    subtitle: 'Momentos lúdicos de culinária, leitura, esporte e criatividade nos primeiros anos.',
    category: 'Pedagógico',
    date: 'Dia a dia',
    coverUrl: '/educacao-infantil/culinaria.jpg',
    photos: [
      {
        id: 'inf-1',
        url: '/educacao-infantil/culinaria.jpg',
        alt: 'Oficina de culinária na Educação Infantil',
        caption: 'Oficinas de culinária que estimulam autonomia e hábitos saudáveis.',
      },
      {
        id: 'inf-2',
        url: '/educacao-infantil/projeto-leitura.jpg',
        alt: 'Projeto de leitura com alunos',
        caption: 'Incentivo à leitura, imaginação e oralidade desde cedo.',
      },
      {
        id: 'inf-3',
        url: '/educacao-infantil/educacao-fisica.jpg',
        alt: 'Atividades de Educação Física',
        caption: 'Desenvolvimento motor, integração e trabalho em equipe nas quadras.',
      },
      {
        id: 'inf-4',
        url: '/poli/curso-de-ferias.jpg',
        alt: 'Atividades lúdicas e integração',
        caption: 'Vivências criativas e recreativas no período integral e oficinas.',
      },
    ],
  },
];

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
      const apiAlbums = Array.isArray(rawList)
        ? rawList.map(mapApiAlbumToGalleryAlbum).filter((a) => a.photos.length > 0)
        : [];

      if (apiAlbums.length > 0) {
        return apiAlbums;
      }
      return FALLBACK_ALBUMS;
    } catch {
      return FALLBACK_ALBUMS;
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
      // Fallback para álbuns estáticos ou busca pelo post
    }

    const fallbackMatch = FALLBACK_ALBUMS.find((a) => a.slug === slug || a.id === slug);
    if (fallbackMatch) return fallbackMatch;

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
