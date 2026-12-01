import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import type { BlogPost } from "../types/blog.types";

interface NewsArticleContentProps {
  post: BlogPost;
  copied: boolean;
  onCopyLink: () => void;
}

function sanitizePostHtml(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "");
}

export function NewsArticleContent({
  post,
  copied,
  onCopyLink,
}: NewsArticleContentProps) {
  const hasHtml = /<[a-z][\s\S]*>/i.test(post.content || "");

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <Link
          to="/noticias"
          className="inline-flex items-center gap-2 text-xs font-bold text-brand-navy hover:text-brand-blue transition-colors bg-white px-4 py-2 rounded-full border border-slate-200 shadow-xs"
        >
          <Icon icon="lucide:arrow-left" />
          Voltar para todas as Notícias
        </Link>

        <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue uppercase tracking-wider">
          {post.tag}
        </span>
      </div>

      <div className="space-y-4">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-navy leading-tight tracking-tight">
          {post.title}
        </h1>

        {post.excerpt && (
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
            {post.excerpt}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-200">
          <span className="flex items-center gap-1.5 font-semibold text-slate-700">
            <Icon icon="lucide:user" className="text-brand-blue" />
            {post.author || "Redação CSFA"}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Icon icon="lucide:calendar" />
            Publicado em {post.date}
          </span>
        </div>
      </div>

      {post.coverImageId && (
        <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-100 max-h-[460px] bg-slate-100">
          <img
            src={post.coverImageId}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-xs">
        {hasHtml ? (
          <div
            className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{
              __html: sanitizePostHtml(post.content || ""),
            }}
          />
        ) : (
          <div className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line">
            {post.content}
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs font-bold text-slate-500">
            Compartilhe esta matéria com outros pais e alunos:
          </span>
          <button
            type="button"
            onClick={onCopyLink}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <Icon icon={copied ? "lucide:check" : "lucide:copy"} />
            {copied ? "Link Copiado!" : "Copiar Link"}
          </button>
        </div>
      </div>
    </>
  );
}
