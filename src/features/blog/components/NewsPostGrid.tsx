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
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-brand-navy tracking-tight text-left">
              {currentPage === 1 ? "Outras Notícias Recentes" : "Notícias Publicadas"}
            </h3>
            <span className="text-xs font-semibold text-slate-400">
              {meta.total} publicação(ões)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/noticias/${post.slug || post.id}`}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md hover:border-brand-blue/40 transition-all duration-300 flex flex-col justify-between text-left"
              >
                <div>
                  <div className="h-48 overflow-hidden relative bg-slate-100">
                    <img
                      src={post.coverImageId || "/posts/post-2-rematriculas.jpg"}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-lg text-[10px] font-bold bg-white/95 backdrop-blur-xs text-brand-navy shadow-xs">
                        {post.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <span className="text-[11px] text-slate-400 font-semibold block">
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

                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium truncate max-w-[150px]">
                    {post.author}
                  </span>
                  <span className="font-bold text-brand-blue group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Ler mais
                    <Icon icon="lucide:chevron-right" className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {meta.totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200/80">
          <span className="text-xs font-medium text-slate-500">
            Página {meta.page} de {meta.totalPages} • {meta.total} publicação(ões)
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-brand-navy hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1 cursor-pointer"
            >
              <Icon icon="lucide:chevron-left" />
              Anterior
            </button>

            {pages.map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                className={`w-9 h-9 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  page === currentPage
                    ? "bg-brand-navy text-white shadow-xs"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage >= meta.totalPages}
              onClick={() => onPageChange(currentPage + 1)}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-brand-navy hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1 cursor-pointer"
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
