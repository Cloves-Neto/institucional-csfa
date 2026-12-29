import { Icon } from '@iconify/react';
import { libraryCardSteps } from '../data/library.data';

const rules = [
  'Prazo de devolução: a combinar com a equipe da biblioteca',
  'Limite de empréstimos simultâneos: conforme orientação da equipe',
  'Materiais de referência (dicionários, enciclopédias) disponíveis apenas para consulta local',
  'Em caso de perda ou dano, o responsável deverá repor o exemplar',
];

export const LibraryCardSteps = () => {
  return (
    <section className="bg-brand-navy px-6 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Empréstimo de Livros
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Carteirinha da Biblioteca
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-blue-100/80">
            Obrigatória para empréstimo domiciliar de obras do acervo.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {libraryCardSteps.map((p) => (
            <article
              key={p.titulo}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-brand-blue/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-blue/15 text-sm font-black text-brand-blue">
                {p.passo}
              </span>
              <h3 className="mt-5 text-lg font-extrabold text-white">{p.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-blue-100/80">{p.desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <Icon icon="lucide:info" className="h-5 w-5 text-brand-blue shrink-0" />
            <h3 className="text-base font-extrabold text-white">Regras de empréstimo</h3>
          </div>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {rules.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2.5 text-sm text-blue-100/85"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
