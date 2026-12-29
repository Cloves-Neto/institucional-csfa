import { Icon } from "@iconify/react";
import { ROBOTICS_WHATSAPP_URL } from "../data/robotics.data";

const highlights = [
  { icon: "lucide:badge-check", label: "Parceria VIA Maker" },
  { icon: "lucide:blocks", label: "Kits LEGO® Education" },
  { icon: "lucide:users", label: "Turmas por faixa etária" },
];

export const RoboticsHero = () => {
  return (
    <section className="relative overflow-hidden bg-brand-navy text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #44abff 0, transparent 35%), radial-gradient(circle at 85% 10%, #44abff 0, transparent 30%)",
        }}
      />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl" />

      {/* Imagem full-bleed à direita no Desktop com máscara degradê homogênea da esquerda */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] overflow-hidden lg:block">
        <img
          src="/posts/post-1-robotica.jpg"
          alt="Alunos montando e programando um robô no laboratório do CSFA"
          className="h-full w-full object-cover"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 35%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 35%, black 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="flex max-w-xl flex-col items-start text-left">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
            Tecnologia Educacional · Robótica & Informática
          </span>

          <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">
            Seu filho criando o futuro{" "}
            <span className="text-brand-blue">com as próprias mãos</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
            Aulas de robótica no contraturno com metodologia STEAM, kits LEGO® Education e
            projetos que desenvolvem raciocínio lógico, criatividade e trabalho em equipe.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="#inscricao"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white hover:text-brand-navy"
            >
              Quero uma aula experimental
              <Icon icon="lucide:arrow-right" className="h-4 w-4" />
            </a>
            <a
              href={ROBOTICS_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Icon icon="mdi:whatsapp" className="h-5 w-5 text-brand-blue" />
              Falar no WhatsApp
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {highlights.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-2 text-xs font-semibold text-blue-100/85"
              >
                <Icon icon={item.icon} className="h-4 w-4 text-brand-blue" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Imagem full-bleed abaixo no Mobile com máscara degradê de cima para baixo */}
      </div>
      <div className="pointer-events-none relative -mt-8 h-64 w-full overflow-hidden sm:h-80 lg:hidden">
        <img
          src="/posts/post-1-robotica.jpg"
          alt="Alunos montando e programando um robô no laboratório do CSFA"
          className="h-full w-full object-cover"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 35%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 35%, black 100%)",
          }}
        />
      </div>
    </section>
  );
};
