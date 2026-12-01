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
      .then((data) => {
        if (active) setPost(data);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    blogService.getAll({ limit: 4 }).then((all) => {
      if (!active) return;
      setRelatedPosts(
        all.filter((p) => p.slug !== slug && String(p.id) !== slug).slice(0, 3)
      );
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
