import type { MaterialTurma, MaterialGrupo } from '../types/material.types';

export const turmasMateriais: MaterialTurma[] = [
  // Educação Infantil
  { segment: 'educacao-infantil', grade: 'bercario',   serie: 'Berçário',   label: 'Berçário',           cor: 'text-pink-600',   bg: 'bg-pink-50 border-pink-100',     href: null, disponivel: false },
  { segment: 'educacao-infantil', grade: 'maternal-1', serie: 'Maternal I', label: 'Maternal I',         cor: 'text-pink-600',   bg: 'bg-pink-50 border-pink-100',     href: null, disponivel: false },
  { segment: 'educacao-infantil', grade: 'maternal-2', serie: 'Maternal II',label: 'Maternal II',        cor: 'text-pink-600',   bg: 'bg-pink-50 border-pink-100',     href: null, disponivel: false },
  { segment: 'educacao-infantil', grade: 'jardim-1',   serie: 'Jardim I',   label: 'Jardim I (Pré-I)',   cor: 'text-purple-600', bg: 'bg-purple-50 border-purple-100', href: null, disponivel: false },
  { segment: 'educacao-infantil', grade: 'jardim-2',   serie: 'Jardim II',  label: 'Jardim II (Pré-II)', cor: 'text-purple-600', bg: 'bg-purple-50 border-purple-100', href: null, disponivel: false },

  // Ensino Fundamental — Anos Iniciais
  { segment: 'anos-iniciais', grade: '1-ano', serie: '1º Ano', label: '1º Ano — Fund. I', cor: 'text-sky-600', bg: 'bg-sky-50 border-sky-100', href: null, disponivel: false },
  { segment: 'anos-iniciais', grade: '2-ano', serie: '2º Ano', label: '2º Ano — Fund. I', cor: 'text-sky-600', bg: 'bg-sky-50 border-sky-100', href: null, disponivel: false },
  { segment: 'anos-iniciais', grade: '3-ano', serie: '3º Ano', label: '3º Ano — Fund. I', cor: 'text-sky-600', bg: 'bg-sky-50 border-sky-100', href: null, disponivel: false },
  { segment: 'anos-iniciais', grade: '4-ano', serie: '4º Ano', label: '4º Ano — Fund. I', cor: 'text-sky-600', bg: 'bg-sky-50 border-sky-100', href: null, disponivel: false },
  { segment: 'anos-iniciais', grade: '5-ano', serie: '5º Ano', label: '5º Ano — Fund. I', cor: 'text-sky-600', bg: 'bg-sky-50 border-sky-100', href: null, disponivel: false },

  // Ensino Fundamental — Anos Finais
  { segment: 'anos-finais', grade: '6-ano', serie: '6º Ano', label: '6º Ano — Fund. II', cor: 'text-teal-600', bg: 'bg-teal-50 border-teal-100', href: null, disponivel: false },
  { segment: 'anos-finais', grade: '7-ano', serie: '7º Ano', label: '7º Ano — Fund. II', cor: 'text-teal-600', bg: 'bg-teal-50 border-teal-100', href: null, disponivel: false },
  { segment: 'anos-finais', grade: '8-ano', serie: '8º Ano', label: '8º Ano — Fund. II', cor: 'text-teal-600', bg: 'bg-teal-50 border-teal-100', href: null, disponivel: false },
  { segment: 'anos-finais', grade: '9-ano', serie: '9º Ano', label: '9º Ano — Fund. II', cor: 'text-teal-600', bg: 'bg-teal-50 border-teal-100', href: null, disponivel: false },

  // Ensino Médio
  { segment: 'ensino-medio', grade: '1-serie', serie: '1ª Série', label: '1ª Série — Ens. Médio', cor: 'text-brand-navy', bg: 'bg-slate-50 border-slate-200', href: null, disponivel: false },
  { segment: 'ensino-medio', grade: '2-serie', serie: '2ª Série', label: '2ª Série — Ens. Médio', cor: 'text-brand-navy', bg: 'bg-slate-50 border-slate-200', href: null, disponivel: false },
  { segment: 'ensino-medio', grade: '3-serie', serie: '3ª Série', label: '3ª Série — Ens. Médio', cor: 'text-brand-navy', bg: 'bg-slate-50 border-slate-200', href: null, disponivel: false },
];

export const gruposMateriais: MaterialGrupo[] = [
  {
    segment: 'educacao-infantil',
    label: 'Educação Infantil',
    turmas: turmasMateriais.filter((t) => t.segment === 'educacao-infantil'),
  },
  {
    segment: 'anos-iniciais',
    label: 'Ensino Fundamental — Anos Iniciais',
    turmas: turmasMateriais.filter((t) => t.segment === 'anos-iniciais'),
  },
  {
    segment: 'anos-finais',
    label: 'Ensino Fundamental — Anos Finais',
    turmas: turmasMateriais.filter((t) => t.segment === 'anos-finais'),
  },
  {
    segment: 'ensino-medio',
    label: 'Ensino Médio',
    turmas: turmasMateriais.filter((t) => t.segment === 'ensino-medio'),
  },
];
