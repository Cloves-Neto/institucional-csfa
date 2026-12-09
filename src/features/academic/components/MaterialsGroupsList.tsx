import { Icon } from '@iconify/react';
import { useAcademicMaterials } from '../hooks/useAcademicMaterials';
import type { MaterialGrupo } from '../types/material.types';

export interface MaterialsGroupsListProps {
  initialGroups?: MaterialGrupo[];
  loading?: boolean;
  academicYear?: number;
  availableYears?: number[];
  onYearChange?: (year: number) => void;
}

export const MaterialsGroupsList = ({
  initialGroups,
  loading,
  academicYear,
  availableYears,
  onYearChange,
}: MaterialsGroupsListProps = {}) => {
  const internal = useAcademicMaterials({ enabled: !initialGroups });

  const grupos = initialGroups ?? internal.grupos;
  const isLoading = loading ?? (initialGroups ? false : internal.isLoading);
  const activeYear = academicYear ?? internal.academicYear;
  const years = availableYears ?? internal.availableYears;
  const handleYearChange = onYearChange ?? internal.setSelectedYear;
  const hasMultipleYears = years.length > 1;

  return (
    <div className="space-y-10">
      {isLoading ? (
        <div className="text-center py-12 text-sm text-slate-400">
          Carregando listas de materiais atualizadas...
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl px-5 py-3.5 shadow-xs">
            <div className="flex items-center gap-2.5 text-sm text-slate-600">
              <Icon icon="lucide:calendar" className="w-4 h-4 text-brand-blue shrink-0" />
              <span>
                {hasMultipleYears ? 'Ano letivo selecionado:' : 'Ano letivo vigente:'}{' '}
                <strong className="text-brand-navy font-bold">{activeYear}</strong>
              </span>
            </div>

            {hasMultipleYears && (
              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="materials-academic-year"
                  className="text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Ano letivo
                </label>
                <select
                  id="materials-academic-year"
                  value={activeYear}
                  onChange={(event) => handleYearChange(Number(event.target.value))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-bold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue cursor-pointer"
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="space-y-12">
            {grupos.map((grupo) => (
              <div key={grupo.segment}>
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 pl-1">
                  {grupo.label}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {grupo.turmas.map((turma) => (
                    <div
                      key={`${turma.segment}-${turma.grade}`}
                      className={`flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 ${turma.bg} transition-shadow hover:shadow-md`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon icon="lucide:file-text" className={`w-5 h-5 shrink-0 ${turma.cor}`} />
                        <div>
                          <p className={`font-bold text-sm ${turma.cor}`}>{turma.serie}</p>
                          <p className="text-xs text-slate-400 truncate">{turma.label}</p>
                        </div>
                      </div>

                      {turma.disponivel && turma.href ? (
                        <a
                          href={turma.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="shrink-0 flex items-center gap-1.5 bg-brand-navy hover:bg-brand-navy/90 text-white text-xs font-semibold py-2 px-3.5 rounded-full transition-colors cursor-pointer shadow-xs hover:shadow-sm"
                        >
                          <Icon icon="lucide:download" className="w-3.5 h-3.5" />
                          Baixar
                        </a>
                      ) : (
                        <span className="shrink-0 flex items-center gap-1.5 bg-slate-200 text-slate-400 text-xs font-medium py-2 px-3.5 rounded-full cursor-not-allowed select-none">
                          <Icon icon="lucide:clock" className="w-3.5 h-3.5" />
                          Em breve
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
