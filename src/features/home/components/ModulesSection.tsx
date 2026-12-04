import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const modules = [
  {
    step: '01',
    stage: 'Primeiros Anos',
    title: 'Educação Infantil',
    desc: 'Desenvolvimento cognitivo, motor e afetivo em um ambiente estruturado, seguro e acolhedor.',
    icon: 'lucide:sprout',
    link: '/educacao-infantil',
  },
  {
    step: '02',
    stage: '1º ao 5º Ano',
    title: 'Ensino Fundamental I',
    desc: 'Consolidação da alfabetização, raciocínio lógico e autonomia nos hábitos de estudo.',
    icon: 'lucide:book-open',
    link: '/ensino-fundamental-1',
  },
  {
    step: '03',
    stage: '6º ao 9º Ano',
    title: 'Ensino Fundamental II',
    desc: 'Aprofundamento disciplinar, pensamento crítico, metodologias ativas e projetos interdisciplinares.',
    icon: 'lucide:compass',
    link: '/ensino-fundamental-2',
  },
  {
    step: '04',
    stage: '1ª à 3ª Série',
    title: 'Ensino Médio',
    desc: 'Alta performance acadêmica, simulados SAS e orientação estratégica para ENEM e vestibulares.',
    icon: 'lucide:graduation-cap',
    link: '/ensino-medio',
  },
];

export const ModulesSection: React.FC = () => {
  return (
    <section className="py-14 md:py-20 px-6 max-w-6xl mx-auto">
      <div className="mb-12 flex flex-col md:flex-row items-center gap-10">
        <div className="w-full md:w-1/2 text-center md:text-left">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-brand-blue mb-3">
            Jornada Acadêmica
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-navy mb-5 leading-tight">
            Níveis de <span className="text-brand-blue">Ensino</span>
          </h2>
          <p className="text-slate-600 leading-relaxed text-base">
            Formação humana e integral em todas as etapas. Nossa proposta pedagógica fundamenta-se na fé, nos valores cristãos e na excelência acadêmica, promovendo o diálogo entre diferentes áreas do conhecimento para preparar nossos estudantes para os desafios da vida.
          </p>
        </div>

        <div className="w-full md:w-1/2 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md">
            <img src="/sobre.svg" alt="Alunos Níveis de Ensino" className="w-full h-auto" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {modules.map((mod) => (
          <Link
            key={mod.step}
            to={mod.link}
            className="group bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between text-left transition-colors duration-200 hover:border-brand-blue/60"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-10 rounded-xl bg-sky-50/90 text-brand-blue flex items-center justify-center border border-sky-100/80">
                  <Icon icon={mod.icon} className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider">
                  {mod.step}
                </span>
              </div>

              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                {mod.stage}
              </span>

              <h3 className="text-base font-extrabold text-brand-navy mb-2.5 leading-snug group-hover:text-brand-blue transition-colors">
                {mod.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {mod.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-brand-navy group-hover:text-brand-blue transition-colors">
              <span>Conhecer segmento</span>
              <Icon icon="lucide:arrow-right" className="w-4 h-4 text-brand-blue" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
