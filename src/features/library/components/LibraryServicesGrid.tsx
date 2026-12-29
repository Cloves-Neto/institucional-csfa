import { Icon } from '@iconify/react';
import { libraryServices } from '../data/library.data';

export const LibraryServicesGrid = () => {
  return (
    <section className="bg-brand-navy px-6 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Serviços
            </span>
            <h2 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
              O que oferecemos na Biblioteca
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-blue-100/80">
            Serviços pensados para apoiar o aprendizado dentro e fora da sala de aula.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {libraryServices.map((s) => (
            <article
              key={s.title}
              className="flex items-start gap-5 rounded-3xl border border-white/10 bg-white/5 p-7 transition-colors hover:border-brand-blue/40"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue/15 text-brand-blue">
                <Icon icon={s.icon} className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/80">{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
