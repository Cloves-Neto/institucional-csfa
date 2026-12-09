import { httpClient, type HttpClient } from "@/core/http";
import type {
  FormattedMaterialsResult,
  MaterialGrupo,
  SchoolMaterialItem,
} from "../types/material.types";
import { gruposMateriais } from "../data/materials.data";

function buildMaterialKey(segment?: string, grade?: string): string {
  return `${(segment ?? "").trim().toLowerCase()}::${(grade ?? "").trim().toLowerCase()}`;
}

function isValidMaterial(item: SchoolMaterialItem): boolean {
  return (
    item.isActive !== false &&
    Boolean(item.fileUrl?.trim()) &&
    Number.isInteger(Number(item.academicYear)) &&
    Number(item.academicYear) > 0
  );
}

export class MaterialsService {
  private readonly client: HttpClient;

  constructor(client: HttpClient = httpClient) {
    this.client = client;
  }

  async getAll(params?: { academicYear?: number; segment?: string }): Promise<SchoolMaterialItem[]> {
    try {
      const queryParams: Record<string, string | number> = {};
      if (params?.academicYear !== undefined) queryParams.academicYear = params.academicYear;
      if (params?.segment) queryParams.segment = params.segment;

      const res = await this.client.get<SchoolMaterialItem[] | { data?: SchoolMaterialItem[] }>("/materials", {
        params: queryParams,
      });
      const list = Array.isArray(res) ? res : res?.data ?? [];
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  async getActiveMaterials(params?: { academicYear?: number; segment?: string }): Promise<SchoolMaterialItem[]> {
    const items = await this.getAll(params);
    return items.filter(isValidMaterial);
  }

  extractAvailableYears(materials: SchoolMaterialItem[]): number[] {
    const years = new Set<number>();
    for (const item of materials) {
      if (!isValidMaterial(item)) continue;
      years.add(Number(item.academicYear));
    }
    return Array.from(years).sort((a, b) => b - a);
  }

  resolveTargetYear(availableYears: number[], requestedYear?: number): number {
    const fallbackYear = new Date().getFullYear();
    if (availableYears.length === 0) {
      return requestedYear ?? fallbackYear;
    }
    if (requestedYear !== undefined && availableYears.includes(requestedYear)) {
      return requestedYear;
    }
    return availableYears[0] ?? fallbackYear;
  }

  buildGroupsForYear(materials: SchoolMaterialItem[], academicYear: number): MaterialGrupo[] {
    const materialByKey = new Map<string, SchoolMaterialItem>();

    for (const item of materials) {
      if (!isValidMaterial(item)) continue;
      if (Number(item.academicYear) !== academicYear) continue;

      const key = buildMaterialKey(item.segment, item.grade);
      if (!materialByKey.has(key)) {
        materialByKey.set(key, item);
      }
    }

    return gruposMateriais.map((grupo) => ({
      ...grupo,
      turmas: grupo.turmas.map((turma) => {
        const match = materialByKey.get(buildMaterialKey(turma.segment, turma.grade));
        const fileUrl = match?.fileUrl?.trim();

        if (match && fileUrl) {
          return {
            ...turma,
            href: fileUrl,
            disponivel: true,
            id: match.id,
            title: match.title,
          };
        }

        const fallbackHref = turma.href ?? null;
        return {
          ...turma,
          href: fallbackHref,
          disponivel: Boolean(fallbackHref),
        };
      }),
    }));
  }

  async getFormattedGroupsWithYear(requestedYear?: number): Promise<FormattedMaterialsResult> {
    const fallbackYear = new Date().getFullYear();

    try {
      const activeMaterials = await this.getActiveMaterials();
      const availableYears = this.extractAvailableYears(activeMaterials);
      const academicYear = this.resolveTargetYear(availableYears, requestedYear);

      return {
        academicYear,
        availableYears,
        groups: this.buildGroupsForYear(activeMaterials, academicYear),
      };
    } catch {
      return {
        academicYear: fallbackYear,
        availableYears: [],
        groups: this.buildGroupsForYear([], fallbackYear),
      };
    }
  }

  async getFormattedGroups(requestedYear?: number): Promise<MaterialGrupo[]> {
    const result = await this.getFormattedGroupsWithYear(requestedYear);
    return result.groups;
  }
}

export const materialsService = new MaterialsService();
