import { useState, type FormEvent } from 'react';
import { Icon } from '@iconify/react';

export const CtaSection = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nome || !email) return;

    const telefone = '5511986187723';
    const texto = `Olá! Meu nome é ${nome} (Email: ${email}). Gostaria de conhecer a estrutura do colégio, tirar dúvidas e agendar uma visita.`;
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

    window.open(url, '_blank');
  };

  return (
    <section className="md:hidden py-12 px-4 bg-white border-y border-slate-100">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center">
          <h2 className="text-2xl font-black text-brand-navy mb-2 leading-tight">
            Venha ser <span className="text-brand-blue">franciscano!</span>
          </h2>

          <p className="text-slate-600 text-sm mb-5 leading-relaxed">
            Agende sua visita e tire suas dúvidas direto com nossa equipe pelo WhatsApp.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3 text-left">
            <input
              type="text"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full bg-white border border-slate-200 text-brand-navy px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue placeholder:text-slate-400 text-sm"
              required
            />
            <input
              type="email"
              placeholder="Seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white border border-slate-200 text-brand-navy px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue placeholder:text-slate-400 text-sm"
              required
            />
            <button
              type="submit"
              className="w-full bg-brand-blue text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-brand-navy transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Icon icon="lucide:send" className="w-4 h-4" />
              Falar no WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
