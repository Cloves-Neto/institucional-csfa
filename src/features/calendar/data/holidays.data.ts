export interface HolidayItem {
  label: string;
  type: 'nacional' | 'estadual' | 'municipal';
}

function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function addDaysToKey(base: Date, offsetDays: number): string {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getHolidaysForYear(year: number): Record<string, HolidayItem> {
  const easter = getEasterSunday(year);
  return {
    [`${year}-01-01`]: { label: 'Confraternização Universal', type: 'nacional' },
    [`${year}-01-25`]: { label: 'Aniversário de São Paulo', type: 'municipal' },
    [addDaysToKey(easter, -48)]: { label: 'Carnaval (segunda)', type: 'nacional' },
    [addDaysToKey(easter, -47)]: { label: 'Carnaval (terça)', type: 'nacional' },
    [addDaysToKey(easter, -46)]: { label: 'Cinzas', type: 'nacional' },
    [addDaysToKey(easter, -3)]: { label: 'Quinta-feira Santa', type: 'nacional' },
    [addDaysToKey(easter, -2)]: { label: 'Paixão de Cristo', type: 'nacional' },
    [addDaysToKey(easter, 0)]: { label: 'Páscoa', type: 'nacional' },
    [`${year}-04-21`]: { label: 'Tiradentes', type: 'nacional' },
    [`${year}-05-01`]: { label: 'Dia do Trabalho', type: 'nacional' },
    [addDaysToKey(easter, 60)]: { label: 'Corpus Christi', type: 'nacional' },
    [`${year}-07-09`]: { label: 'Revolução Constitucionalista', type: 'estadual' },
    [`${year}-09-07`]: { label: 'Independência do Brasil', type: 'nacional' },
    [`${year}-10-12`]: { label: 'Nossa Senhora Aparecida', type: 'nacional' },
    [`${year}-11-02`]: { label: 'Finados', type: 'nacional' },
    [`${year}-11-15`]: { label: 'Proclamação da República', type: 'nacional' },
    [`${year}-11-20`]: { label: 'Dia da Consciência Negra', type: 'nacional' },
    [`${year}-12-08`]: { label: 'Imaculada Conceição', type: 'nacional' },
    [`${year}-12-24`]: { label: 'Véspera de Natal', type: 'municipal' },
    [`${year}-12-25`]: { label: 'Natal', type: 'nacional' },
    [`${year}-12-31`]: { label: 'Véspera de Ano Novo', type: 'municipal' },
  };
}

export const feriados2026: Record<string, HolidayItem> = getHolidaysForYear(2026);

export const defaultColegioEventos: Record<string, { label: string; cor: string }[]> = {
  '2026-09-01': [{ label: 'Início do 3º Bimestre', cor: '#44abff' }],
  '2026-09-05': [{ label: 'Reunião de Pais e Mestres', cor: '#44abff' }],
  '2026-09-12': [{ label: 'Dia da Criança CSFA (antecipado)', cor: '#10b981' }],
  '2026-09-15': [{ label: 'Simulado ENEM', cor: '#8b5cf6' }],
  '2026-09-22': [{ label: 'Olimpíada Interna de Matemática', cor: '#10b981' }],
  '2026-09-25': [{ label: 'Encerramento do 3º Bimestre', cor: '#44abff' }],
  '2026-10-12': [{ label: 'Dia das Crianças — Sem aula', cor: '#f59e0b' }],
  '2026-10-20': [{ label: 'Semana da Criança CSFA', cor: '#10b981' }],
};

export const MESES = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
export const DIAS_SEMANA = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

export const toKey = (year: number, month: number, day: number) =>
  `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;

export function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}
