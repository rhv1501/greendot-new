'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '@/data/greendot';

export function HeroSlideshow() {
  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
      }),
    []
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start' },
    [autoplay]
  );

  const [activeIndex, setActiveIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      autoplay.stop();
    }

    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, autoplay, onSelect]);

  const scrollPrev = () => {
    emblaApi?.scrollPrev();
  };

  const scrollNext = () => {
    emblaApi?.scrollNext();
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="GreenDot Build & Interiors Showcase"
      className="gd-dark-band relative flex flex-col justify-end overflow-hidden bg-[var(--gd-bg-dark)] text-[var(--gd-ink-light)] lg:min-h-[calc(100svh-4.25rem)]"
    >
      {/* Desktop Full-Bleed Background Media Layer (Hidden on Mobile so image is never cropped/buried) */}
      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover object-center ${
                  isActive ? 'gd-hero-media' : ''
                }`}
              />
            </div>
          );
        })}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,22,20,0.52) 0%, rgba(17,22,20,0.78) 46%, rgba(17,22,20,0.96) 100%)',
          }}
        />
      </div>

      {/* Mobile Responsive Architectural Image Frame (Shown cleanly above text on < lg) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--gd-hairline-dark)] lg:hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          );
        })}

        {/* Mobile Floating Arrow Controls on Bottom-Right of Image */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous slide"
            className="gd-interactive inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[var(--gd-hairline-dark)] bg-[rgba(17,22,20,0.72)] text-[var(--gd-ink-light)] backdrop-blur-sm"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next slide"
            className="gd-interactive inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[var(--gd-hairline-dark)] bg-[rgba(17,22,20,0.72)] text-[var(--gd-ink-light)] backdrop-blur-sm"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Foreground Content */}
      <div className="gd-container relative z-10 flex flex-1 flex-col justify-end py-5 sm:py-7 lg:py-12">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {HERO_SLIDES.map((slide) => (
              <div key={slide.id} className="min-w-0 flex-[0_0_100%]">
                <div className="max-w-3xl space-y-2.5 sm:space-y-4 lg:space-y-5">
                  <p className="gd-eyebrow text-[0.6875rem] text-[#A8D5C2] sm:text-xs">
                    {slide.eyebrow}
                  </p>

                  <h1 className="gd-serif text-[2rem] leading-[1.06] tracking-[-0.025em] text-[var(--gd-ink-light)] sm:text-[2.75rem] lg:text-[4.75rem] lg:leading-[1.02]">
                    {slide.headline}
                  </h1>

                  <p className="max-w-2xl text-[0.875rem] leading-relaxed text-[#D8DFDB] sm:text-[1rem] lg:text-[1.125rem]">
                    {slide.lead}
                  </p>

                  <div className="grid grid-cols-1 gap-2.5 pt-2 sm:flex sm:flex-row sm:items-center sm:gap-3.5">
                    <Link
                      href="#enquire"
                      className="gd-interactive inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-[var(--gd-bg-alabaster)] px-5 py-2.5 text-[0.875rem] font-semibold text-[var(--gd-ink)] hover:bg-white sm:min-h-[48px] sm:px-7 sm:py-3.5 sm:text-[0.9375rem]"
                    >
                      {'primaryCtaLabel' in slide ? slide.primaryCtaLabel : 'Get a free site check →'}
                    </Link>
                    <Link
                      href={slide.secondaryCta.href}
                      className="gd-interactive inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-[var(--gd-hairline-dark)] bg-[rgba(17,22,20,0.45)] px-5 py-2.5 text-[0.875rem] font-medium text-[var(--gd-ink-light)] backdrop-blur-md hover:border-[var(--gd-ink-light)] sm:min-h-[48px] sm:px-7 sm:py-3.5 sm:text-[0.9375rem]"
                    >
                      {slide.secondaryCta.label}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Arrow Controls & Metrics Strip */}
        <div className="mt-5 border-t border-[var(--gd-hairline-dark)] pt-4 lg:mt-10 lg:pt-6">
          <div className="mb-5 hidden items-center justify-end gap-2 lg:flex">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous slide"
              className="gd-interactive inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[var(--gd-hairline-dark)] bg-[rgba(17,22,20,0.55)] text-[var(--gd-ink-light)] hover:border-[var(--gd-ink-light)]"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next slide"
              className="gd-interactive inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[var(--gd-hairline-dark)] bg-[rgba(17,22,20,0.55)] text-[var(--gd-ink-light)] hover:border-[var(--gd-ink-light)]"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-4 md:gap-8">
            {currentSlide.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="gd-serif gd-tabular text-[1.25rem] leading-none text-[var(--gd-ink-light)] sm:text-[1.625rem] lg:text-[2.25rem]">
                  {metric.value}
                </div>
                <div className="mt-1 text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-[#D8DFDB] sm:text-xs">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
