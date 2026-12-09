export type MaterialSegmentSlug =
  | 'educacao-infantil'
  | 'anos-iniciais'
  | 'anos-finais'
  | 'ensino-medio';

export interface SchoolMaterialItem {
  id: string;
  title: string;
  academicYear: number;
  segment: string;
  grade: string;
  fileUrl: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface MaterialTurma {
  segment: MaterialSegmentSlug;
  grade: string;
  serie: string;
  label: string;
  cor: string;
  bg: string;
  href: string | null;
  disponivel: boolean;
  id?: string;
  title?: string;
}

export interface MaterialGrupo {
  segment: MaterialSegmentSlug;
  label: string;
  turmas: MaterialTurma[];
}

export interface FormattedMaterialsResult {
  groups: MaterialGrupo[];
  academicYear: number;
  availableYears: number[];
}
