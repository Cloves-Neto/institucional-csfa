import { ContactCTA } from '@/components/shared/ContactCTA';
import {
  TechEducationCurriculumGrid,
  TechEducationTournamentsCard,
} from '@/features/academic';
import {
  RoboticsBenefits,
  RoboticsClassFlow,
  RoboticsFaq,
  RoboticsHero,
  RoboticsLeadForm,
  RoboticsStructure,
  RoboticsTracks,
  useRoboticsSeo,
} from '@/features/robotics';

export const TecnologiaEducacional = () => {
  useRoboticsSeo();

  return (
    <div className="flex flex-col bg-white font-sans text-slate-800">
      <RoboticsHero />

      <main className="flex-1">
        <RoboticsBenefits />
        <RoboticsClassFlow />
        <RoboticsTracks />

        {/* Informática Básica, Robótica VIA Maker & Torneios */}
        <section className="bg-white px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl flex flex-col gap-10">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
                Matriz & Competências
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
                Informática, Robótica e Torneios
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Do letramento digital aos desafios de engenharia com LEGO® Education e
                torneios internos que estimulam protagonismo e colaboração.
              </p>
            </div>

            <TechEducationCurriculumGrid />
            <TechEducationTournamentsCard />
          </div>
        </section>

        <RoboticsStructure />
        <RoboticsFaq />
        <RoboticsLeadForm />

        <div className="mx-auto max-w-6xl px-6 pb-20">
          <ContactCTA
            title={
              <>
                Ficou com alguma <span className="text-brand-blue">dúvida?</span>
              </>
            }
            subtitle="Converse com a nossa equipe pedagógica e conheça como a Tecnologia Educacional e a Robótica transformam o aprendizado no CSFA."
            buttonText="Agendar visita presencial"
            buttonHref="/contato"
            secondaryButtonText="Ver atividades extracurriculares"
            secondaryButtonHref="/extracurriculares"
          />
        </div>
      </main>
    </div>
  );
};

export default TecnologiaEducacional;
