import { Icon } from '@iconify/react';

const steps = [
  {
    icon: 'lucide:store',
    t: 'Acesse o Magazine',
    d: 'Dirija-se ao Magazine do colégio durante o horário de funcionamento escolar.',
  },
  {
    icon: 'lucide:clipboard-list',
    t: 'Informe o ano/série',
    d: 'A equipe localiza os materiais específicos da turma do seu filho e registra o pedido.',
  },
  {
    icon: 'lucide:package-check',
    t: 'Retire no prazo combinado',
    d: 'O material é separado e você é avisado quando estiver disponível para retirada.',
  },
];

export const StoreOrderSteps = () => {
  return (
    <section className="bg-white px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
            Encomendas
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
            Como funciona a encomenda de material didático
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Processo simples e rápido direto com a equipe do Magazine no colégio.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.t}
              className="group flex flex-col gap-3 rounded-3xl border border-sky-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 text-brand-blue">
                <Icon icon={step.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-2 text-lg font-extrabold text-brand-navy">{step.t}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{step.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
