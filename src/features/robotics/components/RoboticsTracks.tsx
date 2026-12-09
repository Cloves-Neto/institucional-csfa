import { Icon } from "@iconify/react";
import { ROBOTICS_TRACKS } from "../data/robotics.data";

export const RoboticsTracks = () => {
  return (
    <section className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
            Trilha por idade
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
            Cada etapa com o desafio certo
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            A progressão respeita o desenvolvimento de cada faixa etária, do primeiro encaixe
            à automação de projetos.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ROBOTICS_TRACKS.map((track) => (
            <article
              key={track.label}
              className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm transition-shadow hover:shadow-lg sm:grid-cols-5"
            >
              <div className="h-44 overflow-hidden bg-sky-50 sm:col-span-2 sm:h-full">
                <img
                  src={track.image}
                  alt={`Aula de robótica — ${track.label}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col p-6 sm:col-span-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold text-brand-navy">{track.label}</h3>
                  <span className="shrink-0 rounded-full bg-brand-blue/10 px-3 py-1 text-[11px] font-bold text-brand-blue">
                    {track.ageRange}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{track.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {track.skills.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-600"
                    >
                      <Icon icon="lucide:check" className="h-3 w-3 text-brand-blue" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
