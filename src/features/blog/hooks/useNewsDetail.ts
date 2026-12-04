import { useState, useEffect } from "react";
import { blogService } from "../services/blog.service";
import type { BlogPost } from "../types/blog.types";

export function useNewsDetail(slug: string | undefined) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!slug) {
      setIsLoading(false);
      return;
    }

    let active = true;
    setIsLoading(true);
    setCopied(false);

    blogService
      .getByIdOrSlug(slug)
      .then(async (data) => {
        if (!active) return;
        setPost(data);

        const sameTagPosts = data?.tag
          ? await blogService.getAll({ tag: data.tag, limit: 4 })
          : [];
        const filteredSameTag = sameTagPosts.filter(
          (p) => p.slug !== slug && String(p.id) !== slug
        );

        if (filteredSameTag.length >= 3) {
          if (active) setRelatedPosts(filteredSameTag.slice(0, 3));
          return;
        }

        const recent = await blogService.getAll({ limit: 4 });
        if (!active) return;
        const merged = [
          ...filteredSameTag,
          ...recent.filter(
            (p) =>
              p.slug !== slug &&
              String(p.id) !== slug &&
              !filteredSameTag.some((existing) => existing.id === p.id)
          ),
        ];
        setRelatedPosts(merged.slice(0, 3));
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return {
    post,
    relatedPosts,
    isLoading,
    copied,
    copyShareLink,
  };
}
