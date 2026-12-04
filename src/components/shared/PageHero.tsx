import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

export interface PageHeroProps {
  eyebrow?: string;
  badge?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  backgroundImage?: string;
  ctaText?: string;
  ctaHref?: string;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  badge,
  title,
  subtitle,
  backgroundImage,
  ctaText,
  ctaHref,
  children,
}) => {
  const pillText = eyebrow || badge;

  return (
    <section className="relative bg-white text-brand-navy pt-14 pb-12 md:pt-18 md:pb-14 px-6 overflow-hidden border-b border-slate-100">
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-5 pointer-events-none"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}

      <div className="max-w-5xl mx-auto relative z-10 text-center flex flex-col items-center">
        {pillText && (
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-blue mb-4">
            {pillText}
          </span>
        )}

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4 text-brand-navy">
          {title}
        </h1>

        {subtitle && (
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed font-normal">
            {subtitle}
          </p>
        )}

        {ctaText && ctaHref && (
          <div className="mt-7">
            {ctaHref.startsWith('http') ? (
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-brand-blue text-white font-bold text-sm hover:bg-brand-navy transition-colors"
              >
                {ctaText}
                <Icon icon="lucide:arrow-right" className="w-4 h-4" />
              </a>
            ) : (
              <Link
                to={ctaHref}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-brand-blue text-white font-bold text-sm hover:bg-brand-navy transition-colors"
              >
                {ctaText}
                <Icon icon="lucide:arrow-right" className="w-4 h-4" />
              </Link>
            )}
          </div>
        )}

        {children && <div className="mt-7 w-full">{children}</div>}
      </div>
    </section>
  );
};

export default PageHero;
