import { useParams } from "react-router-dom";
import {
  useNewsDetail,
  NewsLoadingState,
  NewsNotFoundState,
  NewsArticleContent,
  NewsRelatedGrid,
} from "@/features/blog";

export const NoticiaDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { post, relatedPosts, isLoading, copied, copyShareLink } = useNewsDetail(slug);

  if (isLoading) {
    return <NewsLoadingState />;
  }

  if (!post) {
    return <NewsNotFoundState />;
  }

  return (
    <article className="pt-28 pb-20 bg-slate-50 min-h-screen text-left">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <NewsArticleContent
          post={post}
          copied={copied}
          onCopyLink={copyShareLink}
        />
        <NewsRelatedGrid posts={relatedPosts} />
      </div>
    </article>
  );
};

export default NoticiaDetailPage;
