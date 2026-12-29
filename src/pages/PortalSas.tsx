import { Icon } from '@iconify/react';
import { ContactCTA } from '@/components/shared/ContactCTA';
import { SASResourcesGrid, SASQRCodeSteps } from '@/features/academic';

const SAS_WEB_URL = 'https://app.portalsaseducacao.com.br/entrar/';
const SAS_ANDROID_URL = 'https://play.google.com/store/search?q=sas%20aluno&c=apps';
const SAS_IOS_URL = 'https://apps.apple.com/br/app/sas-educa%C3%A7%C3%A3o/id6502290612';

const highlights = [
  { icon: 'lucide:play-circle', label: 'Videoaulas e trilhas' },
  { icon: 'lucide:gamepad-2', label: 'Jogos e simulados' },
  { icon: 'lucide:smartphone', label: 'Web, Android e iOS' },
];

const eligibilityItems = [
  'Alunos de todos os segmentos do CSFA',
  'Acesso com login fornecido pela escola',
  'Disponível 24h pelo navegador e aplicativo',
  'Famílias acompanham o desempenho em tempo real',
];

export const PortalSas = () => {
  return (
    <div className="bg-white font-sans text-slate-800 flex flex-col">
      {/* 1. Hero — Estilo Robótica com foto de alunos estudando na mesa */}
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
            src="/sas/hero-estudando.jpg"
            alt="Alunos estudando juntos na mesa com notebook e livros"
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
              Ferramenta Digital · SAS Educação
            </span>

            <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">
              Portal <span className="text-brand-blue">SAS Aluno</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
              O ambiente digital que conecta o conteúdo do livro com tecnologia de ponta —
              videoaulas, jogos educativos, simulados e acompanhamento de desempenho em um só
              lugar.
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={SAS_WEB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white hover:text-brand-navy"
              >
                Acessar Portal SAS
                <Icon icon="lucide:external-link" className="h-4 w-4" />
              </a>
              <a
                href="#baixar-app"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Icon icon="lucide:download" className="h-4 w-4 text-brand-blue" />
                Baixar o aplicativo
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
            src="/sas/hero-estudando.jpg"
            alt="Alunos estudando juntos na mesa com notebook e livros"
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

      {/* 2. Multi-device Showcase (Notebook + Tablet + Smartphone) + Download */}
      <section id="baixar-app" className="bg-white px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Composição única: Notebook + Tablet + Smartphone */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-xl pt-4 pb-10 sm:pb-12">
              {/* Notebook / Desktop (fundo central) */}
              <div className="mx-auto w-[92%] sm:w-[88%]">
                <div className="overflow-hidden rounded-t-2xl border-[6px] border-brand-navy bg-brand-navy shadow-2xl shadow-brand-navy/20">
                  <div className="flex items-center gap-1.5 bg-brand-navy px-3 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="ml-2 text-[10px] font-medium text-blue-200/70">
                      app.portalsaseducacao.com.br
                    </span>
                  </div>
                  <img
                    src="/sas/login-desktop.jpg"
                    alt="Tela de login do Portal SAS Educação no computador"
                    className="aspect-[16/10] w-full object-cover object-left"
                  />
                </div>
                <div className="mx-auto h-3 w-[106%] -ml-[3%] rounded-b-xl bg-slate-200 shadow-md" />
              </div>

              {/* Tablet (sobreposto à esquerda na base) */}
              <div className="absolute bottom-2 left-0 w-[38%] overflow-hidden rounded-2xl border-[5px] border-brand-navy bg-white shadow-2xl shadow-brand-navy/25 sm:w-[36%]">
                <img
                  src="/sas/login-desktop.jpg"
                  alt="Portal SAS Educação no tablet"
                  className="aspect-[4/3] w-full object-cover object-left"
                />
              </div>

              {/* Smartphone (recortado com moldura própria transparente) */}
              <div className="absolute bottom-0 right-1 w-[26%] sm:right-2 sm:w-[25%]">
                <img
                  src="/sas/login-mobile.png"
                  alt="Aplicativo SAS Educação no smartphone"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>

          {/* Informações, Logo Oficial SAS e Downloads Android / Apple */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <img
              src="/partners/sas-oficial.png"
              alt="SAS Educação"
              className="h-11 w-auto object-contain"
            />

            <h2 className="mt-5 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
              Estude de onde estiver, em qualquer tela
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Acesse com o mesmo login no computador, tablet ou celular. Todo o conteúdo
              didático, atividades gamificadas e resultados sincronizados em tempo real.
            </p>

            <ul className="mt-6 space-y-2.5">
              {eligibilityItems.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <Icon
                    icon="lucide:check-circle-2"
                    className="h-4 w-4 shrink-0 text-brand-blue"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex w-full flex-col gap-3">
              <a
                href={SAS_WEB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-brand-navy px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-blue"
              >
                <Icon icon="lucide:monitor" className="h-4 w-4" />
                Acessar pelo navegador (PC)
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={SAS_ANDROID_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-brand-navy shadow-xs transition-all hover:border-brand-blue hover:bg-sky-50/50"
                >
                  <Icon icon="mdi:android" className="h-5 w-5 text-[#3DDC84]" />
                  <div className="text-left leading-tight">
                    <span className="block text-[10px] font-medium text-slate-500">
                      Baixar para
                    </span>
                    <span>Android</span>
                  </div>
                </a>

                <a
                  href={SAS_IOS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-brand-navy shadow-xs transition-all hover:border-brand-blue hover:bg-sky-50/50"
                >
                  <Icon icon="mdi:apple" className="h-5 w-5 text-brand-navy" />
                  <div className="text-left leading-tight">
                    <span className="block text-[10px] font-medium text-slate-500">
                      Baixar para
                    </span>
                    <span>iOS</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. O que o SAS oferece — Azul Escuro */}
      <SASResourcesGrid />

      {/* 4. Integração Livro + Digital — Branco */}
      <SASQRCodeSteps />

      {/* 5. CTA Final — Branco */}
      <section className="bg-white px-6 pb-20">
        <div className="mx-auto max-w-6xl">
          <ContactCTA />
        </div>
      </section>
    </div>
  );
};

export default PortalSas;
