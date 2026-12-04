import { PageHero } from '@/components/shared/PageHero';
import { ContactCTA } from '@/components/shared/ContactCTA';
import {
  TechEducationPracticeBanner,
  TechEducationCurriculumGrid,
  TechEducationRoboticsSection,
  TechEducationTournamentsCard,
} from '@/features/academic';

export const TecnologiaEducacional = () => {
  return (
    <div className="bg-slate-50 font-sans text-slate-800 flex flex-col">
      <PageHero
        eyebrow="Diferenciais · VIA Maker & LEGO® Education"
        title={
          <>
            Tecnologia Educacional e <span className="text-brand-blue">Robótica</span>
          </>
        }
        subtitle="Inovação, robótica educacional e pensamento computacional integrados à matriz curricular para despertar a criatividade e preparar os alunos para o futuro."
      />

      <main className="flex-1 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col gap-12 mt-12">
            <TechEducationPracticeBanner />
            <TechEducationCurriculumGrid />
            <TechEducationRoboticsSection />
            <TechEducationTournamentsCard />
            <ContactCTA />
          </div>
        </div>
      </main>
    </div>
  );
};

export default TecnologiaEducacional;
