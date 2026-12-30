import { useState } from "react";
import { Icon } from "@iconify/react";

interface NewsCatalogHeroFiltersProps {
  tags: string[];
  publishedTags: string[];
  selectedTag: string;
  searchQuery: string;
  onTagChange: (tag: string) => void;
  onSearchChange: (value: string) => void;
}

export function NewsCatalogHeroFilters({
  tags,
  publishedTags,
  selectedTag,
  searchQuery,
  onTagChange,
  onSearchChange,
}: NewsCatalogHeroFiltersProps) {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const handleSelectMobileTag = (tag: string) => {
    onTagChange(tag);
    setIsMobileFilterOpen(false);
  };

  return (
    <>
      {/* Hero — Azul Escuro com logo branco inclinado ao fundo */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 25%, #44abff 0, transparent 35%), radial-gradient(circle at 85% 15%, #44abff 0, transparent 32%)",
          }}
        />
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl" />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden">
          <img
            src="/logo-white.svg"
            alt=""
            aria-hidden="true"
            className="h-[420px] w-[420px] translate-x-16 -rotate-12 object-contain opacity-15 blur-[0.5px] sm:h-[520px] sm:w-[520px] lg:translate-x-10 lg:opacity-25"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 45%, black 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 45%, black 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
              Comunicação · Portal CSFA
            </span>

            <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">
              Notícias &amp; <span className="text-brand-blue">Acontecimentos</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
              Acompanhe nossas conquistas pedagógicas, eventos esportivos, comunicados e
              projetos acadêmicos em um só lugar.
            </p>
          </div>
        </div>
      </section>

      {/* Barra de Filtros e Busca */}
      <div className="bg-slate-50/80 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-3">
          {/* Desktop: Todas + até 6 tags fixas configuradas no CMS */}
          <div className="hidden md:flex items-center gap-2 overflow-x-auto">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onTagChange(tag)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedTag === tag
                    ? "bg-brand-navy text-white shadow-xs"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-brand-blue/50 hover:text-brand-navy"
                }`}
              >
                {tag === "TODAS" ? "Todas" : tag}
              </button>
            ))}
          </div>

          {/* Busca + Botão de Filtro Mobile */}
          <div className="flex items-center gap-2.5 w-full md:w-auto">
            <div className="relative flex-1 md:w-72 shrink-0">
              <Icon
                icon="lucide:search"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4"
              />
              <input
                type="text"
                placeholder="Buscar notícia..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue text-brand-navy"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              aria-label="Filtrar notícias por categoria"
              className={`md:hidden relative inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                selectedTag !== "TODAS"
                  ? "bg-brand-navy text-white border-brand-navy"
                  : "bg-white text-brand-navy border-slate-200 hover:border-brand-blue"
              }`}
            >
              <Icon icon="lucide:sliders-horizontal" className="w-4 h-4" />
              {selectedTag !== "TODAS" && (
                <span className="w-2 h-2 rounded-full bg-brand-blue" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Modal / Sheet de Filtros no Mobile (todas as tags disponíveis em notícias publicadas) */}
      {isMobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-brand-navy/50 backdrop-blur-[1px] flex items-end justify-center"
          onClick={() => setIsMobileFilterOpen(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-6 space-y-5 max-h-[75vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-black text-brand-navy">Filtrar por categoria</h3>
                <p className="text-xs text-slate-500">
                  Tags disponíveis em notícias publicadas
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center"
                aria-label="Fechar filtros"
              >
                <Icon icon="lucide:x" className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {publishedTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleSelectMobileTag(tag)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedTag === tag
                      ? "bg-brand-navy text-white shadow-xs"
                      : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-brand-blue"
                  }`}
                >
                  {tag === "TODAS" ? "Todas" : tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
