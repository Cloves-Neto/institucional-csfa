import { ContactCTA } from "@/components/shared/ContactCTA";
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
    publishedTags,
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
    <div className="bg-white font-sans text-slate-800 flex flex-col">
      <NewsCatalogHeroFilters
        tags={tags}
        publishedTags={publishedTags}
        selectedTag={selectedTag}
        searchQuery={searchQuery}
        onTagChange={handleTagChange}
        onSearchChange={handleSearchChange}
      />

      <main id="noticias" className="flex-1 bg-white py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-6">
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

          <div className="mt-16">
            <ContactCTA />
          </div>
        </div>
      </main>
    </div>
  );
};

export default NoticiasPage;
