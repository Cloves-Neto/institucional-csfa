import { Icon } from '@iconify/react';
import { storeCategories } from '../data/store.data';

export const StoreCategoriesList = () => {
  return (
    <section className="bg-brand-navy px-6 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Catálogo
            </span>
            <h2 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
              O que você encontra no Magazine
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-blue-100/80">
            Itens disponíveis para pronta entrega e materiais didáticos sob encomenda.
          </p>
        </div>

        <div className="mt-8 flex items-start gap-3.5 rounded-3xl border border-brand-blue/30 bg-brand-blue/10 p-5">
          <Icon icon="lucide:info" className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
          <div>
            <p className="text-sm font-extrabold text-white">
              Livros didáticos e apostilas: apenas por encomenda
            </p>
            <p className="mt-1 text-sm leading-relaxed text-blue-100/85">
              Os materiais didáticos (livros SAS, apostilas e coleções por ano/série) são
              personalizados e não ficam em estoque. Procure o Magazine com antecedência para
              realizar o pedido.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {storeCategories.map((cat) => (
            <article
              key={cat.titulo}
              className="flex items-start gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-brand-blue/40"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue/15 text-brand-blue">
                <Icon icon={cat.icon} className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-extrabold text-white">{cat.titulo}</h3>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-blue/15 px-3 py-1 text-[11px] font-bold text-brand-blue">
                    <Icon
                      icon={cat.status === 'available' ? 'lucide:check-circle-2' : 'lucide:clock'}
                      className="h-3 w-3"
                    />
                    {cat.disponibilidade}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/80">{cat.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
