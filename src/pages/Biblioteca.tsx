import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { ContactCTA } from '@/components/shared/ContactCTA';
import {
  LibraryHeroBanner,
  LibraryServicesGrid,
  LibraryCatalogGrid,
  LibraryCardSteps,
} from '@/features/library';

export const Biblioteca = () => {
  return (
    <div className="bg-white font-sans text-slate-800 flex flex-col">
      {/* Hero — Azul Escuro com logo branco inclinado ao fundo */}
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
              Acervo & Cultura · CSFA
            </span>

            <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">
              Nossa <span className="text-brand-blue">Biblioteca</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
              Um espaço de aprendizado, descoberta e cultura — com acervo completo, suporte
              especializado e serviços pensados para cada aluno.
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="#biblioteca-info"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white hover:text-brand-navy"
              >
                Conhecer serviços e acervo
                <Icon icon="lucide:arrow-down" className="h-4 w-4" />
              </a>
              <Link
                to="/contato"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Icon icon="lucide:calendar" className="h-4 w-4 text-brand-blue" />
                Agendar visita
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Conteúdo alternado Branco / Azul */}
      <main id="biblioteca-info" className="flex-1">
        <LibraryHeroBanner />
        <LibraryServicesGrid />
        <LibraryCatalogGrid />
        <LibraryCardSteps />
        <section className="bg-white px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <ContactCTA />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Biblioteca;
