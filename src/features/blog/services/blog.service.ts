import { httpClient, type HttpClient } from "@/core/http";
import type { BlogPost, PaginatedBlogPosts } from "../types/blog.types";

const FALLBACK_POSTS: BlogPost[] = [];
const DEFAULT_TAGS = ["Institucional", "Tecnologia", "Esportes", "Acadêmico", "Pastoral"];

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export interface GetPostsParams {
  search?: string;
  tag?: string;
  page?: number;
  limit?: number;
}

export class BlogService {
  private readonly client: HttpClient;

  constructor(client: HttpClient = httpClient) {
    this.client = client;
  }

  private normalizePost(raw: any): BlogPost {
    let rawTag = "Institucional";
    if (Array.isArray(raw.tags) && raw.tags.length > 0) {
      rawTag = raw.tags[0]?.tag?.name || raw.tags[0]?.name || "Institucional";
    } else if (raw.tag) {
      rawTag = raw.tag;
    } else if (raw.category) {
      rawTag = raw.category;
    }

    let authorName = "Redação CSFA";
    if (raw.author) {
      if (typeof raw.author === "string") {
        authorName = raw.author;
      } else if (raw.author.firstName) {
        authorName = `${raw.author.firstName} ${raw.author.lastName ?? ""}`.trim();
      }
    }

    return {
      id: raw.id,
      title: raw.title,
      slug: raw.slug || String(raw.id),
      excerpt:
        raw.excerpt ||
        (raw.content
          ? `${stripHtml(raw.content).slice(0, 160)}...`
          : ""),
      content: raw.content || "",
      coverImageId: raw.coverImageId || raw.coverImage || "/posts/post-1-robotica.jpg",
      date:
        raw.publishedAt || raw.createdAt
          ? new Date(raw.publishedAt || raw.createdAt).toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })
          : raw.date || "Setembro, 2026",
      tag: rawTag,
      author: authorName,
      views: raw.views ?? 0,
      published: raw.published !== false && raw.status !== "DRAFT" && raw.status !== "PENDING_REVIEW",
      tags: raw.tags,
      album: raw.album ?? null,
    };
  }

  async getPaginated(params?: GetPostsParams): Promise<PaginatedBlogPosts> {
    const page = params?.page && params.page > 0 ? params.page : 1;
    const limit = params?.limit && params.limit > 0 ? params.limit : 7;

    try {
      const queryParams: Record<string, string | number> = { page, limit };
      if (params?.search?.trim()) queryParams.search = params.search.trim();
      if (params?.tag && params.tag !== "TODAS") queryParams.tag = params.tag;

      const res = await this.client.get<any>("/posts", { params: queryParams });
      const rawList = Array.isArray(res) ? res : res?.data || [];
      const rawMeta = res?.meta;

      const items = Array.isArray(rawList)
        ? rawList.map((p: any) => this.normalizePost(p)).filter((p: BlogPost) => p.published)
        : FALLBACK_POSTS;

      return {
        items: items.length > 0 ? items : FALLBACK_POSTS,
        meta: {
          page: Number(rawMeta?.page) || page,
          limit: Number(rawMeta?.limit) || limit,
          total: Number(rawMeta?.total) || items.length,
          totalPages: Number(rawMeta?.totalPages) || 1,
        },
      };
    } catch {
      return {
        items: FALLBACK_POSTS,
        meta: { page: 1, limit, total: 0, totalPages: 1 },
      };
    }
  }

  async getAll(params?: GetPostsParams): Promise<BlogPost[]> {
    const result = await this.getPaginated({ ...params, limit: params?.limit ?? 50 });
    return result.items;
  }

  async getByIdOrSlug(idOrSlug: string): Promise<BlogPost | null> {
    try {
      const res = await this.client.get<any>(`/posts/${idOrSlug}`);
      const item = res?.data || res;
      if (item && item.id) {
        return this.normalizePost(item);
      }
      const found = FALLBACK_POSTS.find((p) => String(p.id) === idOrSlug || p.slug === idOrSlug);
      return found || null;
    } catch {
      const found = FALLBACK_POSTS.find((p) => String(p.id) === idOrSlug || p.slug === idOrSlug);
      return found || null;
    }
  }

  async getTags(): Promise<string[]> {
    const config = await this.getTagsConfig();
    return config.publishedTags.length > 0 ? config.publishedTags : DEFAULT_TAGS;
  }

  async getTagsConfig(): Promise<{ fixedTags: string[]; publishedTags: string[] }> {
    try {
      const res = await this.client.get<any>("/tags");
      const list = Array.isArray(res) ? res : res?.data || [];
      if (Array.isArray(list) && list.length > 0) {
        const publishedTags = list
          .filter((t: any) =>
            typeof t.publishedPostsCount === "number"
              ? t.publishedPostsCount > 0
              : (t._count?.posts ?? 1) > 0
          )
          .map((t: any) => t.name || t.title)
          .filter(Boolean);

        const pinnedTags = list
          .filter((t: any) => Boolean(t.isPinned))
          .sort((a: any, b: any) => (a.pinOrder ?? 99) - (b.pinOrder ?? 99))
          .slice(0, 6)
          .map((t: any) => t.name || t.title)
          .filter(Boolean);

        const fixedTags =
          pinnedTags.length > 0 ? pinnedTags : publishedTags.slice(0, 6);

        return { fixedTags, publishedTags };
      }
      return { fixedTags: DEFAULT_TAGS.slice(0, 6), publishedTags: DEFAULT_TAGS };
    } catch {
      return { fixedTags: DEFAULT_TAGS.slice(0, 6), publishedTags: DEFAULT_TAGS };
    }
  }
}

export const blogService = new BlogService();
