import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { ContactCTA } from '@/components/shared/ContactCTA';
import type { SegmentConfig, SegmentStudyTool } from '../data/segments.data';

export interface SegmentPageTemplateProps {
  segment: SegmentConfig;
}

const WHATSAPP_URL =
  'https://wa.me/5511986187723?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20segmentos%20de%20ensino%20do%20CSFA.';

const PILLAR_ICONS = ['lucide:sparkles', 'lucide:compass', 'lucide:award'];

const HOW_IT_WORKS_ITEMS = [
  {
    icon: 'lucide:heart-handshake',
    title: 'Valores Franciscanos',
    description:
      'Formação ética, empatia, respeito e convivência saudável presentes em cada rotina escolar.',
  },
  {
    icon: 'lucide:book-open-check',
    title: 'Sistema SAS Educação',
    description:
      'Material didático atualizado, trilhas digitais e avaliações que acompanham a evolução real.',
  },
  {
    icon: 'lucide:lightbulb',
    title: 'Aprendizagem Ativa',
    description:
      'Aulas práticas, projetos interdisciplinares e tecnologia integrada ao dia a dia em sala.',
  },
  {
    icon: 'lucide:users',
    title: 'Parceria com a Família',
    description:
      'Acompanhamento próximo da coordenação pedagógica e comunicação transparente com os pais.',
  },
];

const DEFAULT_STUDY_TOOLS: SegmentStudyTool[] = [
  {
    name: 'SAS Educação',
    logo: '/partners/sas.png',
    badge: 'Sistema de Ensino',
    description:
      'Material didático atualizado, portal digital do aluno, videoaulas e acompanhamento contínuo da aprendizagem.',
    href: '/portal-sas',
  },
  {
    name: 'Google for Education',
    logo: '/partners/google.png',
    badge: 'Ambiente Digital',
    description:
      'Google Sala de Aula e ferramentas colaborativas integradas para organização de tarefas, projetos e comunicação.',
  },
  {
    name: 'VIA Maker · LEGO® Education',
    logo: '/partners/maker.png',
    badge: 'Cultura Maker & Robótica',
    description:
      'Atividades práticas de robótica e pensamento computacional que despertam a criatividade e o protagonismo.',
    href: '/aula-de-robotica',
  },
];

export const SegmentPageTemplate: React.FC<SegmentPageTemplateProps> = ({ segment }) => {
  const studyTools = segment.studyTools ?? DEFAULT_STUDY_TOOLS;

  return (
    <div className="bg-white font-sans text-slate-800">
      {/* 1. Hero — Azul Escuro com logo branco inclinado ao fundo à direita e degradê blur da esquerda */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 25%, #44abff 0, transparent 35%), radial-gradient(circle at 85% 15%, #44abff 0, transparent 32%)',
          }}
        />
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl" />

        {/* Logo CSFA branco inclinado ao fundo com máscara degradê homogênea da esquerda */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden">
          <img
            src="/logo-white.svg"
            alt=""
            aria-hidden="true"
            className="h-[420px] w-[420px] translate-x-16 -rotate-12 object-contain opacity-15 blur-[0.5px] sm:h-[520px] sm:w-[520px] lg:translate-x-10 lg:opacity-25"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 45%, black 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 45%, black 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">
              {segment.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
              {segment.subtitle}
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/contato"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white hover:text-brand-navy"
              >
                Agendar visita
                <Icon icon="lucide:arrow-right" className="h-4 w-4" />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Icon icon="mdi:whatsapp" className="h-5 w-5 text-brand-blue" />
                Falar no WhatsApp
              </a>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              <li className="flex items-center gap-2 text-xs font-semibold text-blue-100/85">
                <Icon icon="lucide:badge-check" className="h-4 w-4 text-brand-blue" />
                Sistema SAS Educação
              </li>
              <li className="flex items-center gap-2 text-xs font-semibold text-blue-100/85">
                <Icon icon="lucide:heart" className="h-4 w-4 text-brand-blue" />
                Valores Franciscanos
              </li>
              <li className="flex items-center gap-2 text-xs font-semibold text-blue-100/85">
                <Icon icon="lucide:users" className="h-4 w-4 text-brand-blue" />
                Acompanhamento próximo
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Sobre + Cards com ícones — Branco */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-left">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Sobre o segmento
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
              {segment.pillarsTitle}
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {segment.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {segment.pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="group flex flex-col gap-3 rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 text-brand-blue">
                  <Icon icon={PILLAR_ICONS[index % PILLAR_ICONS.length]} className="h-6 w-6" />
                </span>
                <h3 className="text-base font-extrabold text-brand-navy">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Como funciona — Azul Escuro (sem números) */}
      <section className="bg-brand-navy px-6 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
                Como funciona
              </span>
              <h2 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
                Acompanhamento completo no dia a dia
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-blue-100/80">
              Unimos acolhimento humano, excelência acadêmica e parceria constante com as
              famílias.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_ITEMS.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-brand-blue/40"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/15 text-brand-blue">
                  <Icon icon={item.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/80">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Na prática — Branco (cards horizontais claros com imagem) */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Na prática
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
              Atividades e vivências do segmento
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Projetos estruturados que complementam a matriz curricular e estimulam o
              desenvolvimento integral dos alunos.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {segment.activities.map((activity) => (
              <article
                key={activity.title}
                className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm transition-all hover:border-brand-blue/40 hover:shadow-md sm:grid-cols-5"
              >
                <div className="overflow-hidden sm:col-span-2">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-3">
                  <h3 className="text-lg font-extrabold text-brand-navy">{activity.title}</h3>
                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                    {activity.desc.split('\n').map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Estrutura e parceria — Ferramentas de estudo (Azul Escuro) */}
      <section className="bg-brand-navy px-6 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Estrutura e parceria
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Ferramentas de estudo e parceiros
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-blue-100/80 sm:text-base">
              Recursos pedagógicos e plataformas digitais integradas que potencializam o
              aprendizado dentro e fora da sala de aula.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {studyTools.map((tool) => {
              const isExternal = tool.href?.startsWith('http');
              return (
                <article
                  key={tool.name}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-brand-blue/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-12 items-center rounded-2xl bg-white px-4 py-2">
                        <img
                          src={tool.logo}
                          alt={tool.name}
                          loading="lazy"
                          className="h-7 w-auto max-w-[130px] object-contain"
                        />
                      </div>
                      {tool.badge && (
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-blue/15 px-3 py-1 text-[11px] font-bold text-brand-blue">
                          {tool.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-5 text-lg font-extrabold text-white">{tool.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-blue-100/80">
                      {tool.description}
                    </p>
                  </div>

                  {tool.href && (
                    <div className="mt-5 pt-4 border-t border-white/10">
                      {isExternal ? (
                        <a
                          href={tool.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-white transition-colors"
                        >
                          Conhecer plataforma
                          <Icon icon="lucide:external-link" className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <Link
                          to={tool.href}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-white transition-colors"
                        >
                          Saiba mais
                          <Icon icon="lucide:arrow-right" className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CTA Final — Branco */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <ContactCTA />
        </div>
      </section>
    </div>
  );
};
