import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { isAdmissionsCampaignOpen } from '@/features/admissions';

export interface ContactCTAProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  buttonText?: string;
  buttonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

export const ContactCTA: React.FC<ContactCTAProps> = ({
  title = (
    <>
      Faça parte da família <span className="text-brand-blue">CSFA</span>
    </>
  ),
  subtitle = 'Agende uma visita presencial, conheça nossa proposta pedagógica de perto e descubra como preparamos seu filho para o futuro.',
  buttonText = 'Iniciar Processo de Matrícula',
  buttonHref = '/matriculas',
  secondaryButtonText = 'Falar com a Secretaria',
  secondaryButtonHref = '/contato',
}) => {
  const admissionsOpen = isAdmissionsCampaignOpen();
  const resolvedButtonHref =
    !admissionsOpen && buttonHref === '/matriculas' ? '/contato' : buttonHref;
  const resolvedButtonText =
    !admissionsOpen && buttonHref === '/matriculas' ? 'Agendar Visita Presencial' : buttonText;

  return (
    <section className="mt-14">
      <div className="rounded-2xl bg-white text-brand-navy p-8 sm:p-10 lg:p-12 border border-slate-200/90">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Atendimento Institucional
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-brand-navy">
              {title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            {resolvedButtonHref.startsWith('http') ? (
              <a
                href={resolvedButtonHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-blue text-white font-bold text-sm hover:bg-brand-navy transition-colors"
              >
                {resolvedButtonText}
                <Icon icon="lucide:arrow-right" className="w-4 h-4" />
              </a>
            ) : (
              <Link
                to={resolvedButtonHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-blue text-white font-bold text-sm hover:bg-brand-navy transition-colors"
              >
                {resolvedButtonText}
                <Icon icon="lucide:arrow-right" className="w-4 h-4" />
              </Link>
            )}

            {secondaryButtonText && secondaryButtonHref && (
              secondaryButtonHref.startsWith('http') ? (
                <a
                  href={secondaryButtonHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:border-brand-blue text-brand-navy font-semibold text-sm border border-slate-200 transition-colors"
                >
                  <Icon icon="lucide:message-circle" className="w-4 h-4 text-brand-blue" />
                  {secondaryButtonText}
                </a>
              ) : (
                <Link
                  to={secondaryButtonHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:border-brand-blue text-brand-navy font-semibold text-sm border border-slate-200 transition-colors"
                >
                  <Icon icon="lucide:phone" className="w-4 h-4 text-brand-blue" />
                  {secondaryButtonText}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
