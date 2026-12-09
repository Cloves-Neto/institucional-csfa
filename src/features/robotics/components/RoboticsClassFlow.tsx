import { Icon } from "@iconify/react";
import { ROBOTICS_STEPS } from "../data/robotics.data";

export const RoboticsClassFlow = () => {
  return (
    <section className="bg-brand-navy px-6 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
              Como funciona
            </span>
            <h2 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
              Uma aula, quatro etapas de descoberta
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-blue-100/80">
            A rotina é sempre prática e colaborativa: o aluno constrói, programa, testa e
            explica sua solução.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ROBOTICS_STEPS.map((step, index) => (
            <li key={step.title} className="relative rounded-3xl border border-white/10 bg-white/5 p-6">
              <span className="absolute right-5 top-5 text-4xl font-black text-white/10">
                0{index + 1}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/15 text-brand-blue">
                <Icon icon={step.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-extrabold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-blue-100/80">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
