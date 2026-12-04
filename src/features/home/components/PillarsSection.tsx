import { Icon } from '@iconify/react';

const pillars = [
  {
    index: '01',
    icon: 'lucide:layers',
    title: 'Formação Integral',
    description: 'Desenvolvimento acadêmico, socioemocional e ético em equilíbrio ao longo de toda a jornada escolar.',
  },
  {
    index: '02',
    icon: 'lucide:heart-handshake',
    title: 'Princípios Franciscanos',
    description: 'Educação orientada por valores cristãos, respeito à dignidade humana e compromisso comunitário.',
  },
  {
    index: '03',
    icon: 'lucide:award',
    title: 'Rigor Acadêmico',
    description: 'Metodologia estruturada, acompanhamento contínuo e preparo sólido para os desafios contemporâneos.',
  },
  {
    index: '04',
    icon: 'lucide:shield-check',
    title: 'Acolhimento e Presença',
    description: 'Ambiente seguro, escuta ativa e parceria próxima entre escola e família no dia a dia.',
  },
];

export const PillarsSection = () => {
  return (
    <section className="w-full bg-white py-14 md:py-16 px-6 border-b border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar) => (
            <div
              key={pillar.index}
              className="group relative bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between text-left transition-colors duration-200 hover:border-brand-blue/60"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-sky-50/90 text-brand-blue flex items-center justify-center border border-sky-100/80">
                    <Icon icon={pillar.icon} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-300 tracking-wider group-hover:text-brand-blue/70 transition-colors">
                    {pillar.index}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-brand-navy mb-2 leading-snug">
                  {pillar.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 h-0.5 w-8 bg-slate-200 group-hover:w-14 group-hover:bg-brand-blue transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
