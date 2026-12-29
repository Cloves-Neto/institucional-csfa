import { Icon } from '@iconify/react';

const quickItems = [
  { icon: 'lucide:shopping-bag', label: 'Materiais' },
  { icon: 'lucide:shirt', label: 'Uniformes' },
  { icon: 'lucide:book-open', label: 'Livros' },
  { icon: 'lucide:package', label: 'Acessórios' },
];

export const StoreHeroBanner = () => {
  return (
    <section className="bg-white px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
            Loja do Colégio
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
            Tudo para o seu filho se preparar para as aulas
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Uniformes, materiais, livros, apostilas, mochilas e muito mais — com a
            praticidade de estar dentro do próprio colégio.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {quickItems.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-3 rounded-3xl border border-sky-100 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-brand-blue">
                <Icon icon={item.icon} className="h-6 w-6" />
              </span>
              <span className="text-sm font-extrabold text-brand-navy">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-brand-blue">
              <Icon icon="lucide:calendar-days" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-brand-navy">
                Horário de funcionamento
              </p>
              <p className="text-xs text-slate-500">
                Segunda a Sexta, durante o horário escolar
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
            <Icon icon="lucide:shield-check" className="h-4 w-4 text-brand-blue" />
            Acesso exclusivo para alunos matriculados
          </span>
        </div>
      </div>
    </section>
  );
};
