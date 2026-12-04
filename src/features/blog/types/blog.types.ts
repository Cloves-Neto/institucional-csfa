export interface BlogPost {
  id: string | number;
  title: string;
  excerpt?: string | null;
  content?: string;
  slug?: string;
  coverImageId?: string | null;
  date: string;
  tag: string;
  author?: string;
  views?: number | string;
  category?: string;
  published?: boolean;
  tags?: Array<{ tag: { id: string; name: string; slug: string; color?: string } }>;
  album?: {
    id: string;
    slug: string;
    title: string;
    photos: Array<{ id: string; url: string; caption?: string | null }>;
  } | null;
}

export interface BlogPaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedBlogPosts {
  items: BlogPost[];
  meta: BlogPaginationMeta;
}
