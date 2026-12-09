import { Icon } from "@iconify/react";

const structureItems = [
  "Laboratório com kits LEGO® Education organizados por faixa etária",
  "Metodologia VIA Maker integrada ao currículo e à cultura maker",
  "Turmas reduzidas com acompanhamento pedagógico",
  "Torneios internos e desafios colaborativos ao longo do ano",
];

export const RoboticsStructure = () => {
  return (
    <section className="bg-sky-50/70 px-6 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <img
            src="/segmentos/lab-ciencias.jpg"
            alt="Laboratório e espaço maker do colégio"
            loading="lazy"
            className="h-72 w-full rounded-[2rem] border border-sky-100 object-cover shadow-xl sm:h-96"
          />
          <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-sky-100 bg-white px-4 py-3 shadow-lg sm:right-8">
            <img src="/partners/maker.png" alt="VIA Maker" className="h-7 w-auto object-contain" />
            <span className="text-xs font-bold text-brand-navy">Parceria oficial</span>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
            Estrutura e parceria
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
            Tecnologia de verdade, dentro da escola
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            A robótica do CSFA acontece em parceria com a VIA Maker e utiliza a linha LEGO®
            Education. O aluno não apenas assiste: ele manipula, constrói e programa.
          </p>

          <ul className="mt-7 space-y-3">
            {structureItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                  <Icon icon="lucide:check" className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <a
            href="#inscricao"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-navy px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-blue"
          >
            Reservar vaga ou aula experimental
            <Icon icon="lucide:arrow-right" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
