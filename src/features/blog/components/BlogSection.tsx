import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import { Icon } from '@iconify/react';
import { useBlogPosts } from '../hooks/useBlogPosts';

export const BlogSection = () => {
  const { posts } = useBlogPosts();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start' });
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback((api: any) => {
    setPrevBtnDisabled(!api.canScrollPrev());
    setNextBtnDisabled(!api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-5">
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-brand-navy mb-3 leading-tight">
            Acontece <br /> <span className="text-brand-blue">CSFA</span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">
            Últimas notícias, projetos pedagógicos e comunicados
          </p>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <button
              onClick={scrollPrev}
              disabled={prevBtnDisabled}
              className="w-10 h-10 rounded-full border border-sky-200 bg-white flex items-center justify-center text-brand-navy hover:bg-brand-blue hover:text-white hover:border-brand-blue disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-brand-navy disabled:hover:border-sky-200 transition-colors cursor-pointer"
              aria-label="Anterior"
            >
              <Icon icon="lucide:chevron-left" className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              disabled={nextBtnDisabled}
              className="w-10 h-10 rounded-full border border-sky-200 bg-white flex items-center justify-center text-brand-navy hover:bg-brand-blue hover:text-white hover:border-brand-blue disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-brand-navy disabled:hover:border-sky-200 transition-colors cursor-pointer"
              aria-label="Próximo"
            >
              <Icon icon="lucide:chevron-right" className="w-5 h-5" />
            </button>
          </div>

          <Link
            to="/noticias"
            className="hidden sm:flex items-center gap-2 text-brand-blue font-bold text-sm hover:gap-3 transition-all"
          >
            Ver todas as notícias
            <Icon icon="lucide:arrow-right" className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="overflow-hidden py-2" ref={emblaRef}>
        {posts.length === 0 ? (
          <div className="py-16 px-6 text-center flex flex-col items-center justify-center space-y-4 bg-sky-50/50 rounded-3xl border border-sky-100">
            <Icon icon="lucide:newspaper" className="w-12 h-12 text-brand-blue/50" />
            <h3 className="text-base text-slate-500 max-w-xl">
              Acompanhe nossas redes sociais. Novos eventos e notícias serão publicados em breve.
            </h3>
          </div>
        ) : (
          <div className="flex -ml-5">
            {posts.map((item) => (
              <div
                key={item.id}
                className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 pl-5"
              >
                <article className="h-full bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col justify-between hover:border-brand-blue/60 transition-colors duration-200 group">
                  <div>
                    <Link
                      to={`/noticias/${item.slug || item.id}`}
                      className="block relative aspect-[16/10] overflow-hidden bg-slate-100"
                    >
                      <img
                        src={item.coverImageId || '/posts/post-1-robotica.jpg'}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider text-brand-navy bg-white/95 px-3 py-1 rounded-full border border-slate-200/80">
                        {item.tag}
                      </span>
                    </Link>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-2.5">
                        <Icon icon="lucide:calendar" className="w-3.5 h-3.5 text-brand-blue" />
                        <span>{item.date}</span>
                      </div>

                      <h3 className="text-lg font-extrabold text-brand-navy mb-2.5 group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                        <Link to={`/noticias/${item.slug || item.id}`}>
                          {item.title}
                        </Link>
                      </h3>

                      <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400 truncate max-w-[55%]">
                      {item.author || 'Redação CSFA'}
                    </span>
                    <Link
                      to={`/noticias/${item.slug || item.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-blue hover:text-brand-navy transition-colors"
                    >
                      Ler mais
                      <Icon icon="lucide:arrow-right" className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 text-center sm:hidden">
        <Link
          to="/noticias"
          className="inline-flex items-center gap-2 text-brand-blue font-bold text-sm"
        >
          Ver todas as notícias
          <Icon icon="lucide:arrow-right" className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};
