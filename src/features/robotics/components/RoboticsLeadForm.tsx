import { Icon } from "@iconify/react";
import { useRoboticsLeadForm } from "../hooks/useRoboticsLeadForm";
import {
  ROBOTICS_GRADE_OPTIONS,
  ROBOTICS_SHIFT_OPTIONS,
  ROBOTICS_WHATSAPP_URL,
} from "../data/robotics.data";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-brand-navy outline-none transition-all focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/40";
const labelClass = "text-sm font-semibold text-slate-700";

const nextSteps = [
  "A secretaria confirma a turma e o horário disponíveis.",
  "Você recebe as orientações para a aula experimental.",
  "A família conhece o laboratório e a proposta da robótica.",
];

export const RoboticsLeadForm = () => {
  const { form, isSubmitting, feedback, handleChange, handleSubmit } = useRoboticsLeadForm();

  return (
    <section id="inscricao" className="scroll-mt-24 bg-sky-50/70 px-6 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 overflow-hidden rounded-[2rem] border border-sky-100 bg-white shadow-xl lg:grid-cols-5">
        <aside className="flex flex-col justify-between gap-8 bg-brand-navy p-8 text-white sm:p-10 lg:col-span-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Inscrição
            </span>
            <h2 className="mt-3 text-3xl font-black leading-tight">
              Garanta uma vaga na aula experimental
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-blue-100/80">
              Preencha os dados e nossa secretaria entra em contato para alinhar turma,
              horário e todos os detalhes.
            </p>

            <ol className="mt-8 space-y-4">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm text-blue-100/90">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-blue/20 text-xs font-bold text-brand-blue">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <a
            href={ROBOTICS_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-white/15"
          >
            <Icon icon="mdi:whatsapp" className="h-5 w-5 text-brand-blue" />
            Prefiro falar no WhatsApp
          </a>
        </aside>

        <div className="p-8 sm:p-10 lg:col-span-3">
          {feedback && (
            <div
              className={`mb-6 flex items-start gap-3 rounded-2xl border p-4 text-xs font-semibold ${
                feedback.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-800"
              }`}
            >
              <Icon
                icon={feedback.type === "success" ? "lucide:check-circle-2" : "lucide:alert-circle"}
                className="h-5 w-5 shrink-0"
              />
              <span>{feedback.message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="guardianName" className={labelClass}>
                Nome do responsável *
              </label>
              <input
                id="guardianName"
                name="guardianName"
                type="text"
                required
                value={form.guardianName}
                onChange={handleChange}
                placeholder="Ex: Maria Silva"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="phone" className={labelClass}>
                WhatsApp *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="(11) 90000-0000"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className={labelClass}>
                E-mail *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="studentName" className={labelClass}>
                Nome do aluno *
              </label>
              <input
                id="studentName"
                name="studentName"
                type="text"
                required
                value={form.studentName}
                onChange={handleChange}
                placeholder="Nome do aluno"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="grade" className={labelClass}>
                Série / turma *
              </label>
              <select
                id="grade"
                name="grade"
                required
                value={form.grade}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Selecione...</option>
                {ROBOTICS_GRADE_OPTIONS.map((grade) => (
                  <option key={grade} value={grade}>
                    {grade}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="preferredShift" className={labelClass}>
                Turno de preferência *
              </label>
              <select
                id="preferredShift"
                name="preferredShift"
                required
                value={form.preferredShift}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Selecione...</option>
                {ROBOTICS_SHIFT_OPTIONS.map((shift) => (
                  <option key={shift} value={shift}>
                    {shift}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="notes" className={labelClass}>
                Observações (opcional)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                value={form.notes}
                onChange={handleChange}
                placeholder="Alguma dúvida ou informação importante sobre o aluno?"
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue py-4 text-sm font-bold text-white shadow-lg transition-colors hover:bg-brand-navy disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Icon icon="lucide:loader-2" className="h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Icon icon="lucide:send" className="h-4 w-4" />
                    Quero garantir a vaga
                  </>
                )}
              </button>
              <p className="mt-3 text-center text-xs text-slate-400">
                Seus dados estão seguros e serão usados apenas para contato sobre as aulas.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
