import { useMemo, useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { PhotoLightbox, extractPhotosFromHtml } from "@/features/gallery";
import type { BlogPost } from "../types/blog.types";

interface NewsArticleContentProps {
  post: BlogPost;
  copied: boolean;
  onCopyLink: () => void;
}

function sanitizePostHtml(html: string): string {
  if (!html) return "";
  if (typeof window === "undefined" || typeof DOMParser === "undefined") {
    return html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");
  }

  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("script, iframe, object, embed, form, style, link, meta, base").forEach((el) => {
    el.remove();
  });

  doc.body.querySelectorAll("*").forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim().toLowerCase();
      if (name.startsWith("on")) {
        el.removeAttribute(attr.name);
        continue;
      }
      if (
        (name === "href" || name === "src" || name === "xlink:href" || name === "formaction") &&
        (val.startsWith("javascript:") || val.startsWith("data:text/html"))
      ) {
        el.removeAttribute(attr.name);
      }
    }
  });

  return doc.body.innerHTML;
}

export function NewsArticleContent({
  post,
  copied,
  onCopyLink,
}: NewsArticleContentProps) {
  const hasHtml = /<[a-z][\s\S]*>/i.test(post.content || "");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const sanitizedHtml = useMemo(
    () => (hasHtml ? sanitizePostHtml(post.content || "") : ""),
    [hasHtml, post.content]
  );

  const albumPhotos = useMemo(() => {
    if (post.album?.photos && post.album.photos.length > 0) {
      return post.album.photos.map((p, idx) => ({
        id: String(p.id),
        url: p.url,
        alt: p.caption || `${post.title} - Foto ${idx + 1}`,
        ...(p.caption ? { caption: p.caption } : {}),
      }));
    }
    return hasHtml ? extractPhotosFromHtml(sanitizedHtml, post.title) : [];
  }, [hasHtml, post.album, post.title, sanitizedHtml]);

  const targetAlbumSlug = post.album?.slug || post.slug || String(post.id);

  const handleArticleClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const clickedImg = target.closest("img");
    if (!clickedImg || albumPhotos.length === 0) return;

    const clickedSrc = clickedImg.getAttribute("src")?.trim();
    const matchedIndex = albumPhotos.findIndex((photo) => photo.url === clickedSrc);
    setLightboxIndex(matchedIndex >= 0 ? matchedIndex : 0);
  };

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
            onClick={handleArticleClick}
            className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-4 [&_img]:cursor-zoom-in"
            dangerouslySetInnerHTML={{
              __html: sanitizedHtml,
            }}
          />
        ) : (
          <div className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line">
            {post.content}
          </div>
        )}

        {/* Álbum de miniaturas anexado à matéria */}
        {albumPhotos.length > 0 && (
          <div className="mt-8 p-5 sm:p-6 rounded-3xl bg-sky-50/70 border border-sky-100 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand-blue text-white flex items-center justify-center shadow-xs">
                  <Icon icon="lucide:images" className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-brand-navy">
                    Álbum da Matéria ({albumPhotos.length} fotos)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Clique em qualquer miniatura para abrir em tela cheia
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-brand-blue text-white text-xs font-bold hover:bg-brand-navy transition-colors cursor-pointer"
                >
                  <Icon icon="lucide:expand" className="w-3.5 h-3.5" />
                  Visualizar álbum
                </button>
                <Link
                  to={`/galeria/${targetAlbumSlug}`}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white border border-sky-200 text-brand-navy text-xs font-bold hover:border-brand-blue hover:text-brand-blue transition-colors"
                >
                  Página do evento
                </Link>
                <Link
                  to="/galeria"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white border border-sky-200 text-slate-600 text-xs font-bold hover:border-brand-blue hover:text-brand-blue transition-colors"
                >
                  Galeria
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {albumPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Ampliar foto ${idx + 1}: ${photo.alt}`}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-sky-200/80 hover:border-brand-blue transition-all cursor-pointer bg-white"
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/25 transition-colors flex items-center justify-center">
                    <span className="w-8 h-8 rounded-full bg-white/90 text-brand-navy flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all shadow-sm">
                      <Icon icon="lucide:zoom-in" className="w-4 h-4" />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs font-bold text-slate-500">
            Compartilhe esta matéria com outros pais e alunos:
          </span>
          <button
            type="button"
            onClick={onCopyLink}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Icon icon={copied ? "lucide:check" : "lucide:copy"} />
            {copied ? "Link Copiado!" : "Copiar Link"}
          </button>
        </div>
      </div>

      {lightboxIndex !== null && albumPhotos.length > 0 && (
        <PhotoLightbox
          title={post.title}
          photos={albumPhotos}
          currentIndex={lightboxIndex}
          onSelectIndex={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
