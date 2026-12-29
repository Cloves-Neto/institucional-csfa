import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { ContactCTA } from '@/components/shared/ContactCTA';
import {
  IntegralEducationSection,
  InstitutionalValuesSection,
} from '@/features/institutional';

const WHATSAPP_URL =
  'https://wa.me/5511986187723?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20a%20proposta%20pedag%C3%B3gica%20do%20CSFA.';

const learningPillars = [
  {
    icon: 'lucide:eye',
    title: 'Observação',
    desc: 'O aluno é convidado a perceber o mundo ao seu redor com atenção e curiosidade, desenvolvendo a capacidade de análise da realidade.',
  },
  {
    icon: 'lucide:target',
    title: 'Reflexão',
    desc: 'Espaço para pensar criticamente sobre o que foi observado, formular hipóteses e construir o próprio pensamento de forma autônoma.',
  },
  {
    icon: 'lucide:globe',
    title: 'Ação',
    desc: 'O conhecimento se concretiza quando o aluno age com responsabilidade e compromisso, transformando sua realidade e contribuindo para a comunidade.',
  },
];

export const PropostaPedagogica = () => {
  return (
    <div className="bg-white font-sans text-slate-800 flex flex-col">
      {/* 1. Hero — Azul Escuro com logo branco inclinado ao fundo */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 25%, #44abff 0, transparent 35%), radial-gradient(circle at 85% 15%, #44abff 0, transparent 32%)',
          }}
        />
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl" />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden">
          <img
            src="/logo-white.svg"
            alt=""
            aria-hidden="true"
            className="h-[420px] w-[420px] translate-x-16 -rotate-12 object-contain opacity-15 blur-[0.5px] sm:h-[520px] sm:w-[520px] lg:translate-x-10 lg:opacity-25"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 45%, black 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 45%, black 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
              Educação Integral · Valores Franciscanos
            </span>

            <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">
              Nossa <span className="text-brand-blue">Proposta Pedagógica</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
              Uma educação que vai além dos conteúdos: formamos cidadãos íntegros, pensadores
              críticos e agentes de transformação social.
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
          </div>
        </div>
      </section>

      {/* 2. Formação Integral — Branco */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <IntegralEducationSection />
        </div>
      </section>

      {/* 3. Os Três Pilares do Aprendizado + Missão — Azul Escuro */}
      <section className="bg-brand-navy px-6 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
                Metodologia
              </span>
              <h2 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
                Os Três Pilares do Aprendizado
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-blue-100/80">
              Desde 1984, guiados pelos princípios franciscanos de fraternidade, afeto e
              cuidado.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {learningPillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 transition-colors hover:border-brand-blue/40"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/15 text-brand-blue">
                  <Icon icon={pillar.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/80">
                  {pillar.desc}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 border-t border-white/10 pt-10 text-center">
            <Icon
              icon="lucide:quote"
              className="mx-auto mb-4 h-8 w-8 text-brand-blue/60"
            />
            <blockquote className="mx-auto max-w-3xl text-2xl font-black italic leading-snug tracking-tight text-white sm:text-3xl">
              “Formar jovens transformadores da sociedade, oferecendo educação de qualidade,
              para construir um futuro melhor para nossas crianças e jovens.”
            </blockquote>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
              Nossa Missão · CSFA
            </p>
          </div>
        </div>
      </section>

      {/* 4. Nossos Valores & CTA Final — Branco */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl flex flex-col gap-16">
          <InstitutionalValuesSection />
          <ContactCTA />
        </div>
      </section>
    </div>
  );
};

export default PropostaPedagogica;
