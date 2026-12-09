import { useEffect, useMemo, useState } from 'react';
import { materialsService } from '../services/materials.service';
import type { MaterialGrupo, SchoolMaterialItem } from '../types/material.types';

export interface UseAcademicMaterialsOptions {
  enabled?: boolean;
  initialYear?: number;
}

export interface UseAcademicMaterialsResult {
  grupos: MaterialGrupo[];
  academicYear: number;
  availableYears: number[];
  isLoading: boolean;
  hasUnavailable: boolean;
  setSelectedYear: (year: number) => void;
}

/**
 * Carrega as listas de materiais publicadas na API, resolve os anos letivos
 * disponíveis e vincula cada turma via slugs canônicos (segment + grade).
 */
export function useAcademicMaterials(
  options: UseAcademicMaterialsOptions = {}
): UseAcademicMaterialsResult {
  const { enabled = true, initialYear } = options;
  const [materials, setMaterials] = useState<SchoolMaterialItem[]>([]);
  const [selectedYear, setSelectedYear] = useState<number | undefined>(initialYear);
  const [isLoading, setIsLoading] = useState<boolean>(enabled);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let isMounted = true;

    materialsService
      .getActiveMaterials()
      .then((items) => {
        if (!isMounted) return;
        setMaterials(items);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [enabled]);

  const availableYears = useMemo(
    () => materialsService.extractAvailableYears(materials),
    [materials]
  );

  const academicYear = useMemo(
    () => materialsService.resolveTargetYear(availableYears, selectedYear),
    [availableYears, selectedYear]
  );

  const grupos = useMemo(
    () => materialsService.buildGroupsForYear(materials, academicYear),
    [materials, academicYear]
  );

  const hasUnavailable = useMemo(
    () =>
      grupos.some((grupo) =>
        grupo.turmas.some((turma) => !turma.disponivel || !turma.href)
      ),
    [grupos]
  );

  return {
    grupos,
    academicYear,
    availableYears,
    isLoading: enabled && isLoading,
    hasUnavailable,
    setSelectedYear,
  };
}
