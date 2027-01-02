import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

export const HeroBannerFallback = () => (
  <section className="w-full h-[24rem] sm:h-[28rem] lg:h-[36rem] xl:h-[42rem] 2xl:h-[46rem] flex flex-col items-center justify-center bg-white text-brand-navy relative overflow-hidden border-b border-slate-100">
    <div className="relative z-10 text-center px-6 max-w-4xl flex flex-col items-center gap-5">
      <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight uppercase text-brand-navy">
        Colégio São Francisco de Assis
      </h1>
      <p className="text-base md:text-xl text-slate-600 max-w-2xl font-normal">
        Educação de excelência, valores humanos e inovação. Formando cidadãos éticos e preparados para os desafios do futuro.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-white border border-sky-200 text-brand-navy rounded-full hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all duration-300 shadow-xs"
          aria-label="Instagram"
        >
          <Icon icon="mdi:instagram" className="w-5 h-5" />
        </a>
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-white border border-sky-200 text-brand-navy rounded-full hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all duration-300 shadow-xs"
          aria-label="Facebook"
        >
          <Icon icon="mdi:facebook" className="w-5 h-5" />
        </a>
        <a
          href="https://www.youtube.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-white border border-sky-200 text-brand-navy rounded-full hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all duration-300 shadow-xs"
          aria-label="YouTube"
        >
          <Icon icon="mdi:youtube" className="w-5 h-5" />
        </a>
        <Link
          to="/contato"
          className="ml-2 px-7 py-3 bg-brand-blue text-white font-bold rounded-full hover:bg-brand-navy transition-all uppercase tracking-wide shadow-md shadow-brand-blue/25 text-sm"
        >
          Entre em Contato
        </Link>
      </div>
    </div>
  </section>
);
