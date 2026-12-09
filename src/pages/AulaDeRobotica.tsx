import { ContactCTA } from "@/components/shared/ContactCTA";
import {
  RoboticsBenefits,
  RoboticsClassFlow,
  RoboticsFaq,
  RoboticsHero,
  RoboticsLeadForm,
  RoboticsStructure,
  RoboticsTracks,
  useRoboticsSeo,
} from "@/features/robotics";

export const AulaDeRobotica = () => {
  useRoboticsSeo();

  return (
    <div className="flex flex-col bg-white font-sans text-slate-800">
      <RoboticsHero />

      <main className="flex-1">
        <RoboticsBenefits />
        <RoboticsClassFlow />
        <RoboticsTracks />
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
            subtitle="Converse com a nossa equipe pedagógica e descubra a turma de robótica ideal para a idade do seu filho."
            buttonText="Agendar visita presencial"
            buttonHref="/contato"
            secondaryButtonText="Conhecer a Tecnologia Educacional"
            secondaryButtonHref="/tecnologia-educacional"
          />
        </div>
      </main>
    </div>
  );
};

export default AulaDeRobotica;
