const stats = [
  { num: '+2.000', label: 'Títulos no acervo' },
  { num: 'Todos', label: 'Segmentos atendidos' },
  { num: '100%', label: 'Gratuito para alunos' },
  { num: 'Diário', label: 'Acesso livre' },
];

export const LibraryHeroBanner = () => {
  return (
    <section className="bg-white px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
            Acervo CSFA
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
            Um acervo que cresce junto com os alunos
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Da Educação Infantil ao Ensino Médio, nossa biblioteca reúne obras de todos os
            anos letivos — histórias, didáticos, paradidáticos e muito mais.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-sky-100 bg-white p-6 text-center shadow-sm"
            >
              <p className="text-2xl font-black text-brand-navy sm:text-3xl">{item.num}</p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
