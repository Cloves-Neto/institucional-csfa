import { useState } from 'react';
import { Icon } from '@iconify/react';
import {
  ContactInfoCard,
  GeneralContactForm,
  CareersForm,
} from '@/features/contact';

export const Contato = () => {
  const [activeTab, setActiveTab] = useState<'contato' | 'trabalhe'>('contato');

  const handleSelectTab = (tab: 'contato' | 'trabalhe') => {
    setActiveTab(tab);
    document.getElementById('formulario')?.scrollIntoView({ behavior: 'smooth' });
  };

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
              Atendimento · Secretaria &amp; RH
            </span>

            <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">
              Fale <span className="text-brand-blue">Conosco</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
              Estamos aqui para ouvir você. Tire dúvidas com a secretaria, agende uma visita
              ou envie seu currículo para fazer parte da nossa equipe.
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <button
                type="button"
                onClick={() => handleSelectTab('contato')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white hover:text-brand-navy cursor-pointer"
              >
                <Icon icon="lucide:mail" className="h-4 w-4" />
                Enviar mensagem
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('trabalhe')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/15 cursor-pointer"
              >
                <Icon icon="lucide:briefcase" className="h-4 w-4 text-brand-blue" />
                Trabalhe conosco
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Conteúdo — Branco */}
      <main id="formulario" className="flex-1 bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <ContactInfoCard activeTab={activeTab} onTabChange={setActiveTab} />
            </div>
            <div className="lg:col-span-8">
              <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 shadow-xs border border-slate-200">
                {activeTab === 'contato' ? <GeneralContactForm /> : <CareersForm />}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contato;
