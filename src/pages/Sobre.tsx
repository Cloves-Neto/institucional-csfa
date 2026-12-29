import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { ContactCTA } from '@/components/shared/ContactCTA';
import {
  HistoryNumbers,
  AboutCollegeText,
  MissionVisionValues,
  SchoolStructureGrid,
} from '@/features/institutional';

const WHATSAPP_URL =
  'https://wa.me/5511986187723?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20melhor%20o%20Col%C3%A9gio%20S%C3%A3o%20Francisco%20de%20Assis.';

const highlights = [
  { icon: 'lucide:calendar', label: 'Desde 1984' },
  { icon: 'lucide:heart-handshake', label: 'Valores Franciscanos' },
  { icon: 'lucide:map-pin', label: 'São Paulo – SP' },
];

export const Sobre = () => {
  return (
    <div className="bg-white font-sans text-slate-800 flex flex-col">
      {/* 1. Hero — Azul Escuro com foto do colégio à direita */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #44abff 0, transparent 35%), radial-gradient(circle at 85% 10%, #44abff 0, transparent 30%)',
          }}
        />
        <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl" />

        {/* Imagem full-bleed à direita no Desktop com máscara degradê homogênea */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] overflow-hidden lg:block">
          <img
            src="/interno-colegio.jpg"
            alt="Colégio São Francisco de Assis"
            className="h-full w-full object-cover"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 35%, black 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 35%, black 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="flex max-w-xl flex-col items-start text-left">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
              Desde 1984 · São Paulo – SP
            </span>

            <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">
              Nossa <span className="text-brand-blue">História</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
              Mais de três décadas formando jovens transformadores com educação de qualidade,
              valores humanos e orientação franciscana.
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
              {highlights.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2 text-xs font-semibold text-blue-100/85"
                >
                  <Icon icon={item.icon} className="h-4 w-4 text-brand-blue" />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Imagem full-bleed abaixo no Mobile com máscara degradê de cima para baixo */}
        <div className="pointer-events-none relative -mt-8 h-64 w-full overflow-hidden sm:h-80 lg:hidden">
          <img
            src="/interno-colegio.jpg"
            alt="Colégio São Francisco de Assis"
            className="h-full w-full object-cover"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 35%, black 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 35%, black 100%)',
            }}
          />
        </div>
      </section>

      {/* 2. Números, História & Missão/Visão/Valores — Branco */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <HistoryNumbers />
          <div className="mx-auto max-w-3xl text-left">
            <AboutCollegeText />
          </div>
          <MissionVisionValues />
        </div>
      </section>

      {/* 3. Fundador Pe. Tony — Azul Escuro */}
      <section className="bg-brand-navy px-6 py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl shadow-black/30">
              <img
                src="/fundador.jpg"
                alt="Pe. Tony — Fundador do Colégio São Francisco de Assis"
                className="h-80 w-full object-cover object-top sm:h-96"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Fundador · Anthony John Conry (1938)
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Pe. Tony</h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-blue-100/85 sm:text-base">
              <p>
                Nascido em Roscommon, na Irlanda, em 31 de março de 1938, Anthony John Conry
                dedicou sua vida ao sacerdócio e à educação. Formado em Letras, Teologia e
                Pedagogia pela Universidade Nacional da Irlanda e Universidade de Dublin,
                também cursou Direito Canônico em Roma.
              </p>
              <p>
                Chegou ao Brasil como missionário em 1969 e, no bairro de Americanópolis,
                iniciou a Paróquia de São Francisco de Assis em 1977. Convivendo com a
                comunidade, sentiu a necessidade de uma educação local de qualidade para as
                crianças do bairro.
              </p>
              <p>
                Em 1980 iniciou uma pré-escola na própria Igreja. O trabalho foi tão
                bem-sucedido que Pe. Tony fundou oficialmente o{' '}
                <strong className="text-white">Colégio São Francisco de Assis</strong> em
                1984, realizando o sonho de uma escola completa e de qualidade para a
                comunidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Nossa Estrutura — Branco */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SchoolStructureGrid />
        </div>
      </section>

      {/* 5. Ensinamento Cristão & Missão — Azul Escuro */}
      <section className="bg-brand-navy px-6 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-left">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Espiritualidade Franciscana
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Ensinamento Cristão e Valores
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-blue-100/85 sm:text-base">
              Nossa instituição possui raízes na fé católica, porém nossa abordagem é voltada
              para a{' '}
              <strong className="text-white">
                formação de fundamentos de fé e valores humanos
              </strong>{' '}
              universais, mais do que focar estritamente em uma religião impositiva.
              Praticamos a reverência e o respeito mútuo, guiados pela espiritualidade
              franciscana, que promove a paz, o bem e a convivência harmoniosa entre todos os
              estudantes, independentemente de suas crenças pessoais.
            </p>
          </div>

          <div className="mt-12 border-t border-white/10 pt-10 text-center">
            <Icon
              icon="lucide:quote"
              className="mx-auto mb-4 h-8 w-8 text-brand-blue/60"
            />
            <blockquote className="mx-auto max-w-2xl text-2xl font-black italic leading-snug tracking-tight text-white sm:text-3xl">
              “Educar para ser feliz e conviver com respeito.”
            </blockquote>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
              Missão do Colégio São Francisco de Assis
            </p>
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

export default Sobre;
