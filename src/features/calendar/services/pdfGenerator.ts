import { calendarService } from "./calendar.service";
import { getHolidaysForYear } from "../data/holidays.data";

function escapeHtml(text?: string | null): string {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function parseLocalDate(dateStr: string): Date {
  const clean = (dateStr || "2026-01-01").split("T")[0];
  const [year, month, day] = clean.split("-").map(Number);
  if (!year || !month || !day) {
    return new Date();
  }
  return new Date(year, month - 1, day);
}

export async function downloadDynamicCalendarPdf(year: number = new Date().getFullYear()) {
  try {
    const apiEvents = await calendarService.getAll();
    const yearHolidays = getHolidaysForYear(year);

    const yearApiEvents = apiEvents.filter(
      (ev) => parseLocalDate(ev.date).getFullYear() === year
    );
    const holidayEvents = Object.entries(yearHolidays).map(([date, info]) => ({
      date,
      title: `Feriado: ${info.label}`,
      time: "",
      description: "",
    }));

    const sortedEvents = [...yearApiEvents, ...holidayEvents].sort(
      (a, b) => parseLocalDate(a.date).getTime() - parseLocalDate(b.date).getTime()
    );

    // Group events by Month
    const monthsMap: { [monthName: string]: any[] } = {};
    const monthNames = [
      "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
      "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    monthNames.forEach((m) => {
      monthsMap[m] = [];
    });

    sortedEvents.forEach((ev) => {
      const dateObj = parseLocalDate(ev.date);
      const mName = monthNames[dateObj.getMonth()];
      if (monthsMap[mName]) {
        monthsMap[mName].push(ev);
      }
    });

    // Build print HTML template
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Por favor, permita popups para gerar e imprimir o PDF do calendário.");
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>Calendário Escolar ${year} — Colégio São Francisco de Assis</title>
        <style>
          @page {
            size: A4;
            margin: 15mm;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            color: #0f1e36;
            margin: 0;
            padding: 20px;
            background: #ffffff;
            font-size: 12px;
          }
          .header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-bottom: 2px solid #0f1e36;
            padding-bottom: 15px;
            margin-bottom: 25px;
          }
          .logo-title {
            font-size: 24px;
            font-weight: 900;
            letter-spacing: 2px;
            color: #0f1e36;
          }
          .logo-subtitle {
            font-size: 11px;
            color: #44abff;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          .header-right {
            text-align: right;
          }
          .doc-title {
            font-size: 18px;
            font-weight: 800;
            color: #0f1e36;
          }
          .doc-year {
            font-size: 14px;
            font-weight: bold;
            color: #44abff;
          }
          .month-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .month-card {
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 12px 15px;
            background: #f8fafc;
            page-break-inside: avoid;
          }
          .month-title {
            font-size: 14px;
            font-weight: 800;
            color: #0f1e36;
            border-bottom: 1px solid #cbd5e1;
            padding-bottom: 6px;
            margin-bottom: 10px;
            display: flex;
            justify-content: space-between;
          }
          .event-item {
            display: flex;
            align-items: baseline;
            gap: 8px;
            margin-bottom: 6px;
            font-size: 11px;
            line-height: 1.4;
          }
          .event-date {
            font-weight: 800;
            color: #0f1e36;
            background: #ffffff;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
            padding: 2px 6px;
            font-size: 10px;
            white-space: nowrap;
          }
          .event-name {
            font-weight: 600;
            color: #1e293b;
          }
          .event-time {
            font-size: 10px;
            color: #64748b;
          }
          .footer {
            margin-top: 30px;
            text-align: center;
            font-size: 10px;
            color: #94a3b8;
            border-top: 1px solid #e2e8f0;
            padding-top: 10px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="logo-title">CSFA</div>
            <div class="logo-subtitle">Colégio São Francisco de Assis</div>
          </div>
          <div class="header-right">
            <div class="doc-title">CALENDÁRIO ESCOLAR OFICIAL</div>
            <div class="doc-year">Ano Letivo ${year}</div>
          </div>
        </div>

        <div class="month-grid">
          ${monthNames
            .map((m) => {
              const mEvents = monthsMap[m];
              return `
                <div class="month-card">
                  <div class="month-title">
                    <span>${m}</span>
                    <span style="font-size: 10px; color: #64748b; font-weight: normal;">${mEvents.length} evento(s)</span>
                  </div>
                  <div>
                    ${
                      mEvents.length === 0
                        ? '<div style="color: #94a3b8; font-style: italic; font-size: 10px;">Atividades letivas regulares.</div>'
                        : mEvents
                            .map((ev) => {
                              const day = parseLocalDate(ev.date).getDate().toString().padStart(2, "0");
                              return `
                                <div class="event-item">
                                  <span class="event-date">${day}/${(monthNames.indexOf(m) + 1).toString().padStart(2, "0")}</span>
                                  <div>
                                    <span class="event-name">${escapeHtml(ev.title)}</span>
                                    ${ev.time ? `<span class="event-time">(${escapeHtml(ev.time)})</span>` : ""}
                                    ${ev.description ? `<div style="font-size: 9px; color: #64748b;">${escapeHtml(ev.description)}</div>` : ""}
                                  </div>
                                </div>
                              `;
                            })
                            .join("")
                    }
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>

        <div class="footer">
          Colégio São Francisco de Assis • Documento gerado automaticamente pelo Sistema Institucional em ${new Date().toLocaleDateString("pt-BR")} às ${new Date().toLocaleTimeString("pt-BR")}. Sujeito a alterações pedagógicas.
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 500);
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  } catch (error) {
    console.error("Erro ao gerar PDF do calendário:", error);
    alert("Erro ao gerar o PDF do calendário. Tente novamente.");
  }
}
