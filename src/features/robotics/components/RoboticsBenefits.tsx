import { Icon } from "@iconify/react";
import { ROBOTICS_BENEFITS } from "../data/robotics.data";

export const RoboticsBenefits = () => {
  return (
    <section className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
            Por que robótica?
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
            Habilidades que vão muito além do robô
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Cada montagem, teste e ajuste trabalha competências essenciais para a escola,
            para a vida e para as profissões do futuro.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROBOTICS_BENEFITS.map((benefit) => (
            <article
              key={benefit.title}
              className="group flex flex-col gap-3 rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 text-brand-blue">
                <Icon icon={benefit.icon} className="h-6 w-6" />
              </span>
              <h3 className="text-base font-extrabold text-brand-navy">{benefit.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
