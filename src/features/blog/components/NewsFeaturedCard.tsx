import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import type { BlogPost } from "../types/blog.types";

interface NewsFeaturedCardProps {
  post: BlogPost;
}

export function NewsFeaturedCard({ post }: NewsFeaturedCardProps) {
  return (
    <Link
      to={`/noticias/${post.slug || post.id}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-lg hover:border-brand-blue/40 transition-all duration-300"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        <div className="lg:col-span-7 h-64 sm:h-80 lg:h-[380px] overflow-hidden relative bg-slate-100">
          <img
            src={post.coverImageId || "/posts/post-1-robotica.jpg"}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-brand-navy/90 backdrop-blur-xs text-white shadow-sm">
              <Icon icon="lucide:star" className="w-3.5 h-3.5 text-brand-blue" />
              Matéria em Destaque
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between text-left">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span className="font-bold text-brand-blue uppercase tracking-wider">{post.tag}</span>
              <span>•</span>
              <span>{post.date}</span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-brand-navy group-hover:text-brand-blue transition-colors leading-tight">
              {post.title}
            </h2>

            {post.excerpt && (
              <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            )}
          </div>

          <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Por {post.author || "Redação CSFA"}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue group-hover:translate-x-1 transition-transform">
              Ler artigo completo
              <Icon icon="lucide:arrow-right" className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
