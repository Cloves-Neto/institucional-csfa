import { Icon } from '@iconify/react';
import { cn } from '@/lib/utils';

interface ContactInfoCardProps {
  activeTab: 'contato' | 'trabalhe';
  onTabChange: (tab: 'contato' | 'trabalhe') => void;
}

export const ContactInfoCard = ({ activeTab, onTabChange }: ContactInfoCardProps) => {
  return (
    <div className="space-y-6">
      {/* Seletor de Canal */}
      <div className="bg-slate-50/80 rounded-2xl p-2 border border-slate-200 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => onTabChange('contato')}
          className={cn(
            'flex items-center gap-3 w-full px-4 py-3.5 rounded-xl transition-all text-sm font-bold text-left cursor-pointer',
            activeTab === 'contato'
              ? 'bg-brand-navy text-white shadow-xs'
              : 'text-slate-600 hover:bg-white hover:text-brand-navy'
          )}
        >
          <Icon
            icon="lucide:mail"
            className={cn('w-4 h-4', activeTab === 'contato' ? 'text-brand-blue' : 'text-slate-400')}
          />
          Contato Geral
        </button>
        <button
          type="button"
          onClick={() => onTabChange('trabalhe')}
          className={cn(
            'flex items-center gap-3 w-full px-4 py-3.5 rounded-xl transition-all text-sm font-bold text-left cursor-pointer',
            activeTab === 'trabalhe'
              ? 'bg-brand-navy text-white shadow-xs'
              : 'text-slate-600 hover:bg-white hover:text-brand-navy'
          )}
        >
          <Icon
            icon="lucide:briefcase"
            className={cn('w-4 h-4', activeTab === 'trabalhe' ? 'text-brand-blue' : 'text-slate-400')}
          />
          Trabalhe Conosco
        </button>
      </div>

      {/* Card de Informações */}
      <div className="bg-brand-navy rounded-2xl p-7 text-white relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 90% 10%, #44abff 0, transparent 45%)',
          }}
        />
        <div className="relative space-y-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-blue">
              Canais Diretos
            </span>
            <h3 className="text-xl font-black mt-1">Informações de Atendimento</h3>
          </div>

          <div className="space-y-5">
            <div className="flex gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Icon icon="lucide:map-pin" className="w-4 h-4 text-brand-blue" />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-blue-200/80">Endereço</h4>
                <p className="text-sm text-white/95 mt-1 leading-relaxed">
                  Rua Professor Luís Pardini, 104
                  <br />
                  São Paulo - SP
                </p>
              </div>
            </div>

            <div className="flex gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Icon icon="lucide:phone" className="w-4 h-4 text-brand-blue" />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-blue-200/80">Telefones</h4>
                <p className="text-sm text-white/95 mt-1 leading-relaxed">
                  (11) 5562-3394
                  <br />
                  (11) 98618-7723 (WhatsApp)
                </p>
              </div>
            </div>

            <div className="flex gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Icon icon="lucide:clock" className="w-4 h-4 text-brand-blue" />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-blue-200/80">Horário</h4>
                <p className="text-sm text-white/95 mt-1 leading-relaxed">
                  Segunda a Sexta
                  <br />
                  08:00 às 17:00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
