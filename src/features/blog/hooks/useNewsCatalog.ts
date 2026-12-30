import { useState, useEffect } from "react";
import { blogService } from "../services/blog.service";
import type { BlogPaginationMeta, BlogPost } from "../types/blog.types";

const POSTS_PER_PAGE = 7;

export function useNewsCatalog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedTag, setSelectedTag] = useState<string>("TODAS");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [fixedTags, setFixedTags] = useState<string[]>(["TODAS"]);
  const [publishedTags, setPublishedTags] = useState<string[]>(["TODAS"]);
  const [meta, setMeta] = useState<BlogPaginationMeta>({
    page: 1,
    limit: POSTS_PER_PAGE,
    total: 0,
    totalPages: 1,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    let active = true;
    blogService.getTagsConfig().then(({ fixedTags: fixed, publishedTags: published }) => {
      if (!active) return;
      setFixedTags(Array.from(new Set(["TODAS", ...fixed.slice(0, 6)])));
      setPublishedTags(Array.from(new Set(["TODAS", ...published])));
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    setIsLoading(true);

    blogService
      .getPaginated({
        page: currentPage,
        limit: POSTS_PER_PAGE,
        tag: selectedTag,
        search: debouncedSearch,
      })
      .then((res) => {
        if (!active) return;
        setPosts(res.items);
        setMeta(res.meta);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [currentPage, selectedTag, debouncedSearch]);

  const handleTagChange = (tag: string) => {
    setSelectedTag(tag);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const featuredPost = currentPage === 1 ? posts[0] : undefined;
  const gridPosts = currentPage === 1 ? posts.slice(1) : posts;

  return {
    posts,
    featuredPost,
    gridPosts,
    tags: fixedTags,
    publishedTags,
    selectedTag,
    searchQuery,
    currentPage,
    meta,
    isLoading,
    handleTagChange,
    handleSearchChange,
    setCurrentPage,
  };
}
