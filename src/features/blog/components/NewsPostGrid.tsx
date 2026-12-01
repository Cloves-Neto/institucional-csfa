import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import type { BlogPaginationMeta, BlogPost } from "../types/blog.types";

interface NewsPostGridProps {
  posts: BlogPost[];
  meta: BlogPaginationMeta;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export function NewsPostGrid({
  posts,
  meta,
  currentPage,
  onPageChange,
}: NewsPostGridProps) {
  if (posts.length === 0 && meta.totalPages <= 1) return null;

  const pages = Array.from({ length: meta.totalPages }, (_, i) => i + 1);

  return (
    <div className="space-y-8">
      {posts.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-xl font-black text-brand-navy tracking-tight text-left">
            {currentPage === 1 ? "Outras Notícias Recentes" : "Notícias Publicadas"}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/noticias/${post.slug || post.id}`}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-left"
              >
                <div>
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={post.coverImageId || "/posts/post-2-rematriculas.jpg"}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-white/90 backdrop-blur-xs text-brand-navy shadow-xs">
                        {post.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <span className="text-[11px] text-slate-400 font-medium block">
                      {post.date}
                    </span>
                    <h4 className="text-base font-bold text-brand-navy group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h4>
                    {post.excerpt && (
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-slate-50 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium truncate max-w-[150px]">
                    {post.author}
                  </span>
                  <span className="font-bold text-brand-blue group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Ler mais
                    <Icon icon="lucide:chevron-right" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {meta.totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200/70">
          <span className="text-xs font-medium text-slate-500">
            Página {meta.page} de {meta.totalPages} • {meta.total} publicação(ões)
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-brand-navy hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1"
            >
              <Icon icon="lucide:chevron-left" />
              Anterior
            </button>

            {pages.map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                className={`w-9 h-9 rounded-xl text-xs font-bold transition-colors ${
                  page === currentPage
                    ? "bg-brand-navy text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage >= meta.totalPages}
              onClick={() => onPageChange(currentPage + 1)}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-brand-navy hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1"
            >
              Próxima
              <Icon icon="lucide:chevron-right" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
