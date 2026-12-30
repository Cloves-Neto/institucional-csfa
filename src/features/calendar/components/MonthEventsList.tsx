import { Icon } from '@iconify/react';
import { MESES } from '../data/holidays.data';

interface MonthEventsListProps {
  viewMonth: number;
  notasDoMes: [string, any][];
  selectedDate: string | null;
  onSelectDate: (dateKey: string | null) => void;
}

export const MonthEventsList = ({
  viewMonth,
  notasDoMes,
  selectedDate,
  onSelectDate,
}: MonthEventsListProps) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200/80 bg-slate-50/70 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon icon="lucide:list-todo" className="w-4 h-4 text-brand-blue" />
          <span className="text-xs font-bold text-brand-navy uppercase tracking-wider">
            Eventos · {MESES[viewMonth]}
          </span>
        </div>
        {selectedDate && (
          <button
            type="button"
            onClick={() => onSelectDate(null)}
            className="text-xs font-semibold text-slate-500 hover:text-brand-navy transition-colors cursor-pointer"
          >
            Limpar ×
          </button>
        )}
      </div>

      {notasDoMes.length === 0 ? (
        <div className="text-center py-10 px-4">
          <Icon icon="lucide:calendar-x" className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="text-slate-500 text-sm font-medium">Nenhum evento programado neste mês.</p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 max-h-[420px] overflow-y-auto">
          {notasDoMes.map(([key, events]) => {
            const dateObj = new Date(key + 'T12:00:00');
            const day = dateObj.getDate();
            const weekday = dateObj.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
            const evList = Array.isArray(events) ? events : [events];
            const isAct = selectedDate === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectDate(isAct ? null : key)}
                className={`w-full flex items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-slate-50 cursor-pointer ${
                  isAct ? 'bg-sky-50/70' : ''
                }`}
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-slate-100 flex flex-col items-center justify-center">
                  <span className="text-sm font-black text-brand-navy leading-none">{day}</span>
                  <span className="text-[10px] font-bold text-slate-500 uppercase mt-0.5">{weekday}</span>
                </div>
                <div className="flex-1 flex flex-col gap-1 min-w-0">
                  {evList.map((ev: { label: string; cor: string }, i: number) => (
                    <span key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: ev.cor }}
                      />
                      <span className="truncate">{ev.label}</span>
                    </span>
                  ))}
                </div>
                {isAct && <span className="shrink-0 w-2 h-2 rounded-full bg-brand-blue" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
