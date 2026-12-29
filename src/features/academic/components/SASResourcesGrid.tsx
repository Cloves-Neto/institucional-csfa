import { Icon } from '@iconify/react';
import { sasRecursos } from '../data/sas.data';

export const SASResourcesGrid = () => {
  return (
    <section className="bg-brand-navy px-6 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Recursos da Plataforma
            </span>
            <h2 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
              O que o Portal SAS oferece
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-blue-100/80">
            Ferramentas integradas que complementam a sala de aula para uma experiência
            educacional completa.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sasRecursos.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-brand-blue/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/15 text-brand-blue">
                <Icon icon={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-extrabold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-blue-100/80">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
