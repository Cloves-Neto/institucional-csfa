import { Icon } from '@iconify/react';

const partnerLogos = [
  '/partners/google.png',
  '/partners/kumon.png',
  '/partners/maker.png',
  '/partners/notas-ouro.png',
  '/partners/raia-livre.png',
  '/partners/sas.png',
  '/partners/yazigi.png',
];

const partnerHighlights = [
  {
    index: '01',
    icon: 'lucide:shield-check',
    title: 'Qualidade Comprovada',
    description: 'Parceiros educacionais e tecnológicos reconhecidos nacionalmente pela excelência.',
  },
  {
    index: '02',
    icon: 'lucide:handshake',
    title: 'Aliança Pedagógica',
    description: 'Relacionamentos duradouros pautados em transparência, ética e acompanhamento contínuo.',
  },
  {
    index: '03',
    icon: 'lucide:cpu',
    title: 'Inovação Aplicada',
    description: 'Ferramentas digitais, robótica e metodologias atuais integradas à rotina de sala de aula.',
  },
  {
    index: '04',
    icon: 'lucide:bar-chart-3',
    title: 'Resultados Consistentes',
    description: 'Avaliações diagnósticas e preparação sólida para vestibulares e projetos de vida.',
  },
];

export const PartnersSection = () => {
  return (
    <section className="py-14 md:py-20 px-6 bg-white max-w-6xl mx-auto">
      <div className="mb-10">
        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-brand-blue mb-3">
          Ecossistema Educacional
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-brand-navy mb-3 leading-tight">
          Construindo o <span className="text-brand-blue">Futuro</span>
        </h2>
        <p className="text-slate-600 text-base leading-relaxed">
          Parcerias de referência que fortalecem nossa proposta pedagógica.
        </p>
      </div>

      {/* Marquee */}
      <div className="w-full overflow-hidden flex whitespace-nowrap mb-12 py-5 border-y border-slate-100 opacity-80">
        <div className="animate-marquee flex gap-10 lg:gap-12 items-center">
          {partnerLogos.map((src, i) => (
            <img key={i} src={src} alt="Parceiro CSFA" className="h-10 object-contain grayscale hover:grayscale-0 transition-all duration-300" />
          ))}
          {partnerLogos.map((src, i) => (
            <img key={`${i}-dup`} src={src} alt="Parceiro CSFA" className="h-10 object-contain grayscale hover:grayscale-0 transition-all duration-300" />
          ))}
        </div>
      </div>

      {/* 4 cards sóbrios e minimalistas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
        {partnerHighlights.map((item) => (
          <div
            key={item.index}
            className="group bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between text-left transition-colors duration-200 hover:border-brand-blue/60"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-10 rounded-xl bg-sky-50/90 text-brand-blue flex items-center justify-center border border-sky-100/80">
                  <Icon icon={item.icon} className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-semibold text-slate-300 group-hover:text-brand-blue/70 transition-colors">
                  {item.index}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-brand-navy mb-2 leading-snug">
                {item.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-6 h-0.5 w-8 bg-slate-200 group-hover:w-14 group-hover:bg-brand-blue transition-all duration-300" />
          </div>
        ))}
      </div>
    </section>
  );
};
