import { Icon } from '@iconify/react';
import { libraryCatalog } from '../data/library.data';

export const LibraryCatalogGrid = () => {
  return (
    <section className="bg-white px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
            Categorias
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
            Nosso Acervo
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Organizado por categoria, o acervo cobre todas as etapas da Educação Básica e
            preserva a história do colégio.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {libraryCatalog.map((item) => (
            <article
              key={item.cat}
              className="group flex items-start gap-3.5 rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-md"
            >
              <Icon
                icon="lucide:check-circle-2"
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue"
              />
              <div>
                <h3 className="text-base font-extrabold text-brand-navy">{item.cat}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
