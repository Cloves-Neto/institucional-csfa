import { Icon } from '@iconify/react';

const roboticsPillars = [
  {
    icon: 'lucide:binary',
    title: 'Pensamento Computacional',
    description: 'Lógica de programação, algoritmos e resolução estruturada de problemas.',
  },
  {
    icon: 'lucide:wrench',
    title: 'Cultura Maker e STEAM',
    description: 'Integração prática entre ciências, engenharia, matemática, artes e criatividade.',
  },
  {
    icon: 'lucide:users',
    title: 'Colaboração e Protagonismo',
    description: 'Trabalho em equipe, autonomia, resiliência e participação em torneios.',
  },
];

const roboticsActivities = [
  {
    title: 'Montagem e Prototipagem LEGO® Education',
    desc: 'Em parceria com a VIA Maker, os alunos colocam a mão na massa montando protótipos e mecanismos motorizados com kits LEGO® Education adequados a cada faixa etária. A construção prática transforma conceitos abstratos de física, mecânica e engenharia em descobertas concretas e divertidas.',
    image: '/posts/post-1-robotica.jpg',
    reversed: false,
  },
  {
    title: 'Programação e Pensamento Computacional',
    desc: 'Após a montagem estrutural, os estudantes dão vida aos robôs por meio da programação lógica. De blocos visuais intuitivos até algoritmos estruturados, cada aula exercita o sequenciamento de comandos, a análise de sensores e a tomada de decisão autônoma.',
    image: '/segmentos/informatica.jpg',
    reversed: true,
  },
  {
    title: 'Metodologia STEAM e Cultura Maker',
    desc: 'As aulas integram Ciências, Tecnologia, Engenharia, Artes e Matemática (STEAM) em projetos interdisciplinares conectados ao cotidiano. Os alunos levantam hipóteses, testam soluções, aprendem com os ajustes e desenvolvem autonomia investigativa.',
    image: '/segmentos/lab-ciencias.jpg',
    reversed: false,
  },
  {
    title: 'Torneios Internos e Trabalho em Equipe',
    desc: 'Nos desafios colaborativos e torneios de robótica promovidos pelo colégio, as turmas dividem responsabilidades — engenharia, programação e estratégia — fortalecendo a comunicação, a liderança compartilhada, a resiliência e o respeito mútuo.',
    image: '/segmentos/projeto-pedagogico.jpg',
    reversed: true,
  },
];

export const TechEducationRoboticsSection = () => {
  return (
    <div className="space-y-12">
      {/* Pilares da Robótica Educacional */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-2 h-8 rounded-full bg-brand-blue" />
          <h2 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight">
            Pilares da <span className="text-brand-blue">Robótica Educacional</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roboticsPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-sky-100 shadow-sm hover:shadow-lg hover:border-brand-blue/40 transition-all flex flex-col gap-3"
            >
              <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-100 text-brand-blue flex items-center justify-center">
                <Icon icon={pillar.icon} className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-brand-navy">{pillar.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Vivências práticas de Robótica */}
      <div className="space-y-8">
        {roboticsActivities.map((item) => (
          <div
            key={item.title}
            className={`bg-white rounded-3xl border border-sky-100 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center ${
              item.reversed ? 'lg:[&>*:first-child]:order-2' : ''
            }`}
          >
            <div className="lg:col-span-5 h-60 lg:h-full min-h-[16rem] bg-sky-50 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-brand-blue text-xs font-bold uppercase tracking-wider">
                VIA Maker &amp; LEGO® Education
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-brand-navy leading-snug">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
