import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Icon } from "@iconify/react";
import type { EmblaCarouselType } from "embla-carousel";
import { useBanners } from "../hooks/useBanners";
import { HeroBannerFallback } from "./HeroBannerFallback";

export const HeroBanner = () => {
  const { visibleBanners, isMobileViewport } = useBanners();
  const autoplay = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
  );
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [autoplay.current]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onInit = useCallback((api: EmblaCarouselType) => {
    setScrollSnaps(api.scrollSnapList());
  }, []);

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setSelectedIndex(api.selectedScrollSnap());
  }, []);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on("reInit", onInit);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);

    if (visibleBanners.length > 1) {
      autoplay.current.play();
    }

    return () => {
      emblaApi.off("reInit", onInit);
      emblaApi.off("reInit", onSelect);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onInit, onSelect, visibleBanners.length, isMobileViewport]);

  if (visibleBanners.length === 0) {
    return <HeroBannerFallback />;
  }

  return (
    <section className="w-full relative overflow-hidden group">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {visibleBanners.map((slide) => {
            const activeImageUrl = isMobileViewport ? slide.mobileImageUrl : slide.imageUrl;
            if (!activeImageUrl) return null;

            const content = (
              <div
                key={slide.id}
                className="flex-[0_0_100%] min-w-0 aspect-4/5 md:aspect-auto md:h-[32rem] lg:h-[36rem] xl:h-[42rem] 2xl:h-[46rem] w-full flex items-center justify-center text-white relative select-none"
              >
                <img
                  src={activeImageUrl}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>
            );

            if (slide.targetUrl) {
              const isExternal = slide.targetUrl.startsWith("http");
              return isExternal ? (
                <a
                  key={slide.id}
                  href={slide.targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-[0_0_100%] min-w-0 block"
                >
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

      {visibleBanners.length > 1 && (
        <>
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

          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-20">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === selectedIndex ? "bg-brand-blue w-8" : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};
