import { Icon } from '@iconify/react';

const segments = [
  { label: 'Educação Infantil', desc: 'Descobertas lúdicas e primeiras linguagens' },
  { label: 'Ensino Fundamental I', desc: 'Base sólida em leitura, escrita e lógica' },
  { label: 'Ensino Fundamental II', desc: 'Aprofundamento crítico e autonomia' },
  { label: 'Ensino Médio e ENEM', desc: 'Preparação intensiva para vestibulares' },
];

export const SASIntroBanner = () => {
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <img
          src="/partners/sas-oficial.png"
          alt="SAS Educação"
          className="h-10 w-auto object-contain"
        />
        <h2 className="mt-5 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
          O que é o SAS Educação?
        </h2>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          <p>
            O <strong className="text-brand-navy">SAS Educação</strong> é uma plataforma
            educacional completa com mais de 21 anos de experiência, desenvolvida por
            especialistas em educação básica para atuar como nosso parceiro no aprendizado.
          </p>
          <p>
            Ele potencializa nossa proposta pedagógica, oferecendo material didático
            totalmente alinhado à{' '}
            <strong className="text-brand-navy">Base Nacional Comum Curricular (BNCC)</strong>{' '}
            e tecnologia de ponta para alunos e professores.
          </p>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="rounded-3xl border border-sky-100 bg-white p-7 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-brand-blue">
              <Icon icon="lucide:graduation-cap" className="h-5 w-5" />
            </span>
            <h3 className="text-base font-extrabold text-brand-navy">
              O SAS está presente em:
            </h3>
          </div>

          <ul className="space-y-3.5">
            {segments.map((seg) => (
              <li
                key={seg.label}
                className="flex items-start gap-3 rounded-2xl border border-sky-100/80 bg-white px-4 py-3"
              >
                <Icon
                  icon="lucide:check-circle-2"
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                />
                <div>
                  <p className="text-sm font-bold text-brand-navy leading-tight">
                    {seg.label}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{seg.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
