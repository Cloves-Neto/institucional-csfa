import { Icon } from '@iconify/react';

interface SelectedDayDetailsProps {
  selectedDate: string;
  selectedEvents: { label: string; cor: string }[];
}

export const SelectedDayDetails = ({ selectedDate, selectedEvents }: SelectedDayDetailsProps) => {
  if (!selectedDate || selectedEvents.length === 0) return null;

  return (
    <div className="bg-sky-50/60 rounded-2xl border border-brand-blue/30 p-5 flex items-start gap-3.5">
      <div className="w-9 h-9 rounded-xl bg-brand-blue/15 text-brand-blue flex items-center justify-center shrink-0">
        <Icon icon="lucide:calendar-days" className="w-4 h-4" />
      </div>
      <div>
        <p className="text-xs font-bold text-brand-navy uppercase tracking-wider mb-2">
          {new Date(selectedDate + 'T12:00:00').toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })}
        </p>
        <ul className="space-y-1.5">
          {selectedEvents.map((ev, i) => (
            <li key={i} className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: ev.cor }} />
              {ev.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
