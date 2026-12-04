import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

export const SobreNosSection = () => {
  return (
    <section className="py-14 md:py-20 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
        {/* Texto */}
        <div className="w-full lg:w-1/2">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-brand-blue mb-3">
            Tradição desde 1985
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-navy leading-tight mb-5">
            Sobre o Colégio <br />
            <span className="text-brand-blue">São Francisco de Assis</span>
          </h2>
          <p className="text-slate-600 leading-relaxed text-base mb-8">
            No Colégio São Francisco de Assis, educar vai além da transmissão de conteúdos: significa formar pessoas críticas, éticas, solidárias e preparadas para os desafios da vida. Promovemos um ambiente seguro, organizado e colaborativo, onde cada estudante é acompanhado em sua singularidade.
          </p>
          <Link
            to="/sobre"
            className="inline-flex items-center gap-2 bg-brand-navy text-white px-7 py-3 rounded-full text-sm font-bold hover:bg-brand-blue transition-colors"
          >
            <span>Conheça nossa história</span>
            <Icon icon="lucide:arrow-right" className="w-4 h-4" />
          </Link>
        </div>

        {/* Composição sóbria */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <div className="relative bg-white p-2.5 rounded-2xl border border-slate-200/80 shadow-sm max-w-lg w-full">
            <img
              src="/interno-colegio.jpg"
              alt="Fachada do Colégio São Francisco de Assis"
              className="w-full h-auto aspect-[4/3] object-cover rounded-xl"
            />
            <div className="absolute -bottom-6 left-5 bg-white border border-slate-200/90 shadow-md rounded-2xl px-4 py-3 flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-xl bg-brand-navy flex items-center justify-center p-2 shrink-0">
                <img
                  src="/logo-white.svg"
                  alt="Selo CSFA"
                  className="w-full h-full object-contain brightness-0 invert"
                />
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-extrabold text-brand-navy">CSFA · São Paulo</span>
                <span className="block text-xs text-slate-500">40 anos de excelência</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
