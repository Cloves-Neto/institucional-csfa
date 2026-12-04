import { getAdmissionsCampaignStatus } from '../utils/admissions-campaign';

export const AdmissionsBanner = () => {
  const { targetYear } = getAdmissionsCampaignStatus();

  return (
    <div className="bg-white text-brand-navy rounded-2xl p-8 md:p-10 text-center border border-slate-200/90">
      <h2 className="text-2xl md:text-3xl font-black mb-3 text-brand-navy">
        Matrículas Abertas para <span className="text-brand-blue">{targetYear}</span>
      </h2>
      <p className="text-slate-600 md:text-base max-w-2xl mx-auto leading-relaxed">
        As vagas para novos alunos já estão disponíveis! Antecipe-se e garanta o lugar do seu filho em uma escola que é referência de ensino e acolhimento humano na região.
      </p>
    </div>
  );
};
