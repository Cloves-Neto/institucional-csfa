import { Link } from "react-router-dom";
import type { BlogPost } from "../types/blog.types";

interface NewsRelatedGridProps {
  posts: BlogPost[];
}

export function NewsRelatedGrid({ posts }: NewsRelatedGridProps) {
  if (posts.length === 0) return null;

  return (
    <div className="pt-10 space-y-6">
      <h3 className="text-xl font-black text-brand-navy tracking-tight">
        Leia Também
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((item) => (
          <Link
            key={item.id}
            to={`/noticias/${item.slug || item.id}`}
            className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="h-36 overflow-hidden">
              <img
                src={item.coverImageId || "/posts/post-1-robotica.jpg"}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 space-y-2">
              <span className="text-[10px] font-bold text-brand-blue uppercase">{item.tag}</span>
              <h4 className="text-xs font-bold text-brand-navy line-clamp-2 leading-snug group-hover:text-brand-blue transition-colors">
                {item.title}
              </h4>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
