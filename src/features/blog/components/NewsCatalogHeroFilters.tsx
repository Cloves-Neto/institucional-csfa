import { Icon } from "@iconify/react";

interface NewsCatalogHeroFiltersProps {
  tags: string[];
  selectedTag: string;
  searchQuery: string;
  onTagChange: (tag: string) => void;
  onSearchChange: (value: string) => void;
}

export function NewsCatalogHeroFilters({
  tags,
  selectedTag,
  searchQuery,
  onTagChange,
  onSearchChange,
}: NewsCatalogHeroFiltersProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue uppercase tracking-wider">
          <Icon icon="lucide:newspaper" />
          Notícias & Acontecimentos
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-navy tracking-tight">
          Fique por dentro de tudo o que acontece no CSFA
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Acompanhe nossas conquistas pedagógicas, eventos esportivos, comunicados e projetos acadêmicos em um só lugar.
        </p>
      </div>

      <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl shadow-xs border border-slate-100">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onTagChange(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedTag === tag
                  ? "bg-brand-navy text-white shadow-md shadow-brand-navy/15"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Icon
            icon="lucide:search"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4"
          />
          <input
            type="text"
            placeholder="Buscar notícia..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue text-brand-navy"
          />
        </div>
      </div>
    </div>
  );
}
