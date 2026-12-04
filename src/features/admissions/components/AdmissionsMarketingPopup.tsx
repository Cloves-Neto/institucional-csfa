import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { getAdmissionsCampaignStatus } from '../utils/admissions-campaign';

const AUTO_CLOSE_MS = 10_000;

export const AdmissionsMarketingPopup = () => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const campaign = getAdmissionsCampaignStatus();

  useEffect(() => {
    if (!isOpen || !campaign.isOpen || pathname === '/matriculas') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, campaign.isOpen, pathname]);

  // Fecha automaticamente após 10s sem interação
  useEffect(() => {
    if (!isOpen || isPaused || !campaign.isOpen || pathname === '/matriculas') return;

    const timer = window.setTimeout(() => {
      setIsOpen(false);
    }, AUTO_CLOSE_MS);

    return () => window.clearTimeout(timer);
  }, [isOpen, isPaused, campaign.isOpen, pathname]);

  if (!campaign.isOpen || pathname === '/matriculas') {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end pointer-events-none">
      {isOpen ? (
        <aside
          role="dialog"
          aria-modal="false"
          aria-labelledby="admissions-popup-title"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="pointer-events-auto w-[calc(100vw-2.5rem)] max-w-xs rounded-xl bg-white text-brand-navy border border-slate-200 shadow-lg p-5 animate-popup-in"
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <h2
              id="admissions-popup-title"
              className="text-sm font-bold text-brand-navy"
            >
              Matrículas {campaign.targetYear}
            </h2>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={`Fechar aviso de matrículas ${campaign.targetYear}`}
              className="text-slate-400 hover:text-brand-navy transition-colors cursor-pointer"
            >
              <Icon icon="lucide:x" className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            Inscrições abertas da Educação Infantil ao Ensino Médio. Preencha o formulário para iniciar o processo.
          </p>

          <Link
            to="/matriculas"
            onClick={() => setIsOpen(false)}
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-brand-blue text-white font-semibold text-xs hover:bg-brand-navy transition-colors"
          >
            <span>Fazer matrícula</span>
            <Icon icon="lucide:arrow-right" className="w-3.5 h-3.5" />
          </Link>
        </aside>
      ) : (
        <Link
          to="/matriculas"
          aria-label={`Ir para o formulário de Matrículas ${campaign.targetYear}`}
          className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-brand-navy border border-slate-200 shadow-md hover:border-brand-blue transition-colors animate-popup-in"
        >
          <Icon icon="lucide:graduation-cap" className="w-4 h-4 text-brand-blue" />
          <span className="text-xs font-bold text-brand-navy">
            Matrículas {campaign.targetYear}
          </span>
        </Link>
      )}
    </div>
  );
};
