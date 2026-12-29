import { Icon } from '@iconify/react';

const integrationSteps = [
  {
    icon: 'lucide:book-open',
    title: 'No Livro',
    desc: 'Cada capítulo do material SAS possui um QR Code no início do conteúdo.',
  },
  {
    icon: 'lucide:qr-code',
    title: 'Aponte a Câmera',
    desc: 'Escaneie o QR Code com o celular ou acesse diretamente pelo Portal SAS.',
  },
  {
    icon: 'lucide:play-circle',
    title: 'Assista e Pratique',
    desc: 'Videoaulas, exercícios e recursos digitais exatamente sobre o conteúdo estudado.',
  },
];

export const SASQRCodeSteps = () => {
  return (
    <section className="bg-white px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
            Livro + Digital
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-navy sm:text-4xl">
            Como o material e a plataforma se integram
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            A conexão entre o material impresso e o ambiente digital acontece em segundos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {integrationSteps.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col gap-3 rounded-3xl border border-sky-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 text-brand-blue">
                <Icon icon={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-2 text-lg font-extrabold text-brand-navy">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
