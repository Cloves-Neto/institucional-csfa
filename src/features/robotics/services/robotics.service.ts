import { httpClient, type HttpClient } from "@/core/http";
import type { RoboticsLeadPayload, RoboticsLeadResult } from "../types/robotics.types";

export class RoboticsService {
  private readonly client: HttpClient;

  constructor(client: HttpClient = httpClient) {
    this.client = client;
  }

  async sendLead(payload: RoboticsLeadPayload): Promise<RoboticsLeadResult> {
    const subject = payload.grade
      ? `Aula de Robótica — ${payload.grade}`
      : "Aula de Robótica";
    const message = [
      `Aluno: ${payload.studentName}`,
      `Série/Turma: ${payload.grade}`,
      `Turno de preferência: ${payload.preferredShift}`,
      payload.notes ? `Observações: ${payload.notes}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    try {
      const res = await this.client.post<any>("/contact", {
        name: payload.guardianName,
        email: payload.email,
        phone: payload.phone,
        subject,
        message,
      });

      if (res && res.success === false) {
        return {
          success: false,
          message: res.message || "Não foi possível registrar o interesse no momento.",
        };
      }

      return {
        success: true,
        message:
          res?.message ||
          "Interesse registrado com sucesso! A secretaria entrará em contato para confirmar a turma e o horário.",
      };
    } catch (error: any) {
      return {
        success: false,
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Falha ao enviar a solicitação. Verifique sua conexão e tente novamente.",
      };
    }
  }
}

export const roboticsService = new RoboticsService();
