export const SloganSection = () => {
  return (
    <section className="w-full py-14 md:py-20 px-6 bg-white border-b border-slate-100">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
        <div className="w-10 h-0.5 bg-brand-blue mb-6" />

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-navy leading-[1.12] tracking-tight mb-7">
          Formando Jovens <br />
          <span className="text-brand-blue">Transformadores</span> da Sociedade
        </h2>

        <div className="inline-flex flex-wrap justify-center items-center gap-x-5 gap-y-2 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-[0.22em] pt-5 border-t border-slate-200/80">
          <span className="text-brand-navy">Educação</span>
          <span className="text-brand-blue">/</span>
          <span className="text-brand-navy">Espiritualidade</span>
          <span className="text-brand-blue">/</span>
          <span className="text-brand-navy">Valores Humanos</span>
        </div>
      </div>
    </section>
  );
};
