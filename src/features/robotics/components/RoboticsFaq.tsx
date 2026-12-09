import { Icon } from "@iconify/react";
import { ROBOTICS_FAQ } from "../data/robotics.data";

export const RoboticsFaq = () => {
  return (
    <section className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
            Dúvidas frequentes
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
            Tudo o que os responsáveis perguntam
          </h2>
        </div>

        <div className="mt-9 space-y-3">
          {ROBOTICS_FAQ.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 open:border-brand-blue/40 open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-brand-navy marker:content-none">
                {item.question}
                <Icon
                  icon="lucide:plus"
                  className="h-4 w-4 shrink-0 text-brand-blue transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
