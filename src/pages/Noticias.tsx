import {
  useNewsCatalog,
  NewsCatalogHeroFilters,
  NewsFeaturedCard,
  NewsPostGrid,
  NewsCatalogEmptyState,
} from "@/features/blog";

export const NoticiasPage = () => {
  const {
    posts,
    featuredPost,
    gridPosts,
    tags,
    selectedTag,
    searchQuery,
    currentPage,
    meta,
    isLoading,
    handleTagChange,
    handleSearchChange,
    setCurrentPage,
  } = useNewsCatalog();

  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <NewsCatalogHeroFilters
        tags={tags}
        selectedTag={selectedTag}
        searchQuery={searchQuery}
        onTagChange={handleTagChange}
        onSearchChange={handleSearchChange}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="py-24 text-center text-slate-400 text-sm">
            Carregando notícias do colégio...
          </div>
        ) : posts.length === 0 ? (
          <NewsCatalogEmptyState />
        ) : (
          <div className="space-y-12">
            {featuredPost && <NewsFeaturedCard post={featuredPost} />}
            <NewsPostGrid
              posts={gridPosts}
              meta={meta}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default NoticiasPage;
