import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

export function NewsLoadingState() {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center text-slate-400 text-sm space-y-2">
        <Icon icon="lucide:loader-2" className="animate-spin text-brand-blue w-8 h-8 mx-auto" />
        <p>Carregando matéria institucional...</p>
      </div>
    </div>
  );
}

export function NewsNotFoundState() {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center bg-white p-8 rounded-3xl border border-slate-100 shadow-sm max-w-md">
        <h2 className="text-lg font-bold text-brand-navy mb-2">Notícia não encontrada</h2>
        <p className="text-xs text-slate-500 mb-6">
          A matéria que você procura pode ter sido removida ou não está mais disponível.
        </p>
        <Link
          to="/noticias"
          className="px-5 py-2.5 rounded-full bg-brand-navy text-white text-xs font-bold inline-flex items-center gap-2"
        >
          <Icon icon="lucide:arrow-left" />
          Voltar para Notícias
        </Link>
      </div>
    </div>
  );
}

export function NewsCatalogEmptyState() {
  return (
    <div className="py-24 text-center bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col items-center justify-center space-y-4">
      <Icon icon="lucide:newspaper" className="w-12 h-12 text-slate-300" />
      <h3 className="text-base text-slate-500 max-w-xl">
        Acompanhe nossas redes sociais. Novos eventos e notícias serão publicados em breve.
      </h3>
    </div>
  );
}
