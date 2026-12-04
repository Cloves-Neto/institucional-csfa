export interface AdmissionsCampaignStatus {
  isOpen: boolean;
  targetYear: number;
  opensAtLabel: string;
}

/**
 * Campanha de matrículas ativa de Novembro (mês 10) até Fevereiro (mês 1).
 * Fora desse período (Março a Outubro), o pop-up e a página /matriculas ficam bloqueados.
 */
export function isAdmissionsCampaignOpen(date: Date = new Date()): boolean {
  const month = date.getMonth(); // 0 = Jan, 1 = Fev, ..., 10 = Nov, 11 = Dez
  return month === 10 || month === 11 || month === 0 || month === 1;
}

export function getAdmissionsCampaignYear(date: Date = new Date()): number {
  const month = date.getMonth();
  const year = date.getFullYear();
  // Em Jan/Fev a campanha ainda refere-se ao ano letivo atual; de Mar a Dez aponta para o próximo ano
  return month <= 1 ? year : year + 1;
}

export function getAdmissionsCampaignStatus(date: Date = new Date()): AdmissionsCampaignStatus {
  const isOpen = isAdmissionsCampaignOpen(date);
  const targetYear = getAdmissionsCampaignYear(date);

  return {
    isOpen,
    targetYear,
    opensAtLabel: `novembro de ${targetYear - 1}`,
  };
}
