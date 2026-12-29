import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { ContactCTA } from '@/components/shared/ContactCTA';
import {
  ExtracurricularsNotice,
  ExtracurricularsGrid,
  ExtracurricularsEnrollmentInfo,
} from '@/features/academic';

const WHATSAPP_URL =
  'https://wa.me/5511986187723?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20as%20atividades%20extracurriculares%20do%20CSFA.';

const highlights = [
  { icon: 'mdi:soccer', label: 'Esportes e Artes' },
  { icon: 'lucide:users', label: 'Turmas por faixa etária' },
  { icon: 'lucide:shield-check', label: 'Ambiente seguro no colégio' },
];

export const Extracurriculares = () => {
  return (
    <div className="bg-white font-sans text-slate-800 flex flex-col">
      {/* Hero — Estilo Robótica com imagem de Futsal/Esportes à direita */}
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
            src="/extracurriculares-futsal.jpg"
            alt="Alunos jogando futsal na quadra do Colégio São Francisco de Assis"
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
              Atividades Extracurriculares · Contraturno
            </span>

            <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">
              Esporte, cultura e talento{' '}
              <span className="text-brand-blue">além da sala de aula</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
              Além da nossa grade curricular padrão, oferecemos atividades esportivas e
              culturais que estimulam disciplina, criatividade, saúde e trabalho em equipe.
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/contato"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white hover:text-brand-navy"
              >
                Consultar horários e vagas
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
          src="/extracurriculares-futsal.jpg"
          alt="Alunos jogando futsal na quadra do Colégio São Francisco de Assis"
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

      {/* Modalidades — Branco */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-12">
          <ExtracurricularsNotice />
          <ExtracurricularsGrid />
          <ExtracurricularsEnrollmentInfo />
          <ContactCTA />
        </div>
      </section>
    </div>
  );
};

export default Extracurriculares;
