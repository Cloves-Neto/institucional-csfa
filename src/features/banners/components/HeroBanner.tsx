import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { Icon } from '@iconify/react';
import { useBanners } from '../hooks/useBanners';

export const HeroBanner = () => {
  const { banners } = useBanners();
  const autoplay = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
  );
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [autoplay.current]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onInit = useCallback((api: any) => {
    setScrollSnaps(api.scrollSnapList());
  }, []);

  const onSelect = useCallback((api: any) => {
    setSelectedIndex(api.selectedScrollSnap());
  }, []);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on('reInit', onInit);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);

    if (banners.length > 1) {
      autoplay.current.play();
    }

    return () => {
      emblaApi.off('reInit', onInit);
      emblaApi.off('reInit', onSelect);
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onInit, onSelect, banners.length]);

  const displayBanners = banners;

  if (displayBanners.length === 0) {
    return (
      <section className="w-full h-[24rem] sm:h-[28rem] lg:h-[36rem] xl:h-[42rem] 2xl:h-[46rem] flex flex-col items-center justify-center bg-white text-brand-navy relative overflow-hidden border-b border-slate-100">
        
        <div className="relative z-10 text-center px-6 max-w-4xl flex flex-col items-center gap-5">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight uppercase text-brand-navy">
            Colégio São Francisco de Assis
          </h1>
          <p className="text-base md:text-xl text-slate-600 max-w-2xl font-normal">
            Educação de excelência, valores humanos e inovação. Formando cidadãos éticos e preparados para os desafios do futuro.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white border border-sky-200 text-brand-navy rounded-full hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all duration-300 shadow-xs" aria-label="Instagram">
              <Icon icon="mdi:instagram" className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white border border-sky-200 text-brand-navy rounded-full hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all duration-300 shadow-xs" aria-label="Facebook">
              <Icon icon="mdi:facebook" className="w-5 h-5" />
            </a>
            <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white border border-sky-200 text-brand-navy rounded-full hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all duration-300 shadow-xs" aria-label="YouTube">
              <Icon icon="mdi:youtube" className="w-5 h-5" />
            </a>
            <Link to="/contato" className="ml-2 px-7 py-3 bg-brand-blue text-white font-bold rounded-full hover:bg-brand-navy transition-all uppercase tracking-wide shadow-md shadow-brand-blue/25 text-sm">
              Entre em Contato
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full relative overflow-hidden group">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {displayBanners.map((slide) => {
            const content = (
              <div 
                key={slide.id} 
                className="flex-[0_0_100%] min-w-0 h-[24rem] sm:h-[28rem] lg:h-[36rem] xl:h-[42rem] 2xl:h-[46rem] w-full flex items-center justify-center text-white relative select-none"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center" 
                  style={{ backgroundImage: `url("${slide.imageUrl}")` }} 
                />
              </div>
            );

            if (slide.targetUrl) {
              const isExternal = slide.targetUrl.startsWith('http');
              return isExternal ? (
                <a key={slide.id} href={slide.targetUrl} target="_blank" rel="noopener noreferrer" className="flex-[0_0_100%] min-w-0 block">
                  {content}
                </a>
              ) : (
                <Link key={slide.id} to={slide.targetUrl} className="flex-[0_0_100%] min-w-0 block cursor-pointer">
                  {content}
                </Link>
              );
            }

            return content;
          })}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={scrollPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white transition-colors opacity-0 group-hover:opacity-100 drop-shadow-md z-20"
        aria-label="Slide anterior"
      >
        <Icon icon="lucide:chevron-left" className="w-8 h-8" />
      </button>

      <button 
        onClick={scrollNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-white/70 hover:text-white transition-colors opacity-0 group-hover:opacity-100 drop-shadow-md z-20"
        aria-label="Próximo slide"
      >
        <Icon icon="lucide:chevron-right" className="w-8 h-8" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-20">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi && emblaApi.scrollTo(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === selectedIndex 
                ? 'bg-brand-blue w-8' 
                : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
