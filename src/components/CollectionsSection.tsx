"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { COLLECTIONS, COLLECTIONS_HEADER } from "@/data/siteContent";

export function CollectionsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(COLLECTIONS.length - 1, index));
    const slide = slideRefs.current[clamped];
    const track = trackRef.current;
    if (!slide || !track) return;

    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  }, []);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const trackLeft = track.scrollLeft + track.offsetLeft;
    let closestIndex = 0;
    let smallestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const distance = Math.abs(slide.offsetLeft - trackLeft);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = idx;
      }
    });

    setActiveIndex(closestIndex);
  }, []);

  const handlePrev = () => {
    scrollToSlide(activeIndex === 0 ? COLLECTIONS.length - 1 : activeIndex - 1);
  };

  const handleNext = () => {
    scrollToSlide(activeIndex === COLLECTIONS.length - 1 ? 0 : activeIndex + 1);
  };

  return (
    <section
      id="collections"
      className="bg-warm-alabaster py-14 sm:py-section-y-sm lg:py-section-y"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
        {/* Section Header + Carousel Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-lg items-end pb-8 mb-8 sm:pb-10 sm:mb-10 md:pb-12 md:mb-12 border-b border-hairline-light">
          <div className="md:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
              {COLLECTIONS_HEADER.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md lg:text-headline-lg text-charcoal-ink text-balance">
              {COLLECTIONS_HEADER.headline}
            </h2>
          </div>

          <div className="md:col-span-5 flex flex-col gap-5 md:items-end md:text-right">
            <p className="font-body text-body-md text-warm-taupe text-pretty">
              {COLLECTIONS_HEADER.description}
            </p>

            {/* Prev / Next Controls + Slide Counter (mobile & tablet slider only) */}
            <div className="flex lg:hidden items-center justify-between md:justify-end gap-4 w-full md:w-auto">
              <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(COLLECTIONS.length).padStart(2, "0")}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous pillar"
                  className="inline-flex items-center justify-center w-11 h-11 bg-transparent text-charcoal-ink border border-hairline-light rounded-sm transition-colors duration-state-change ease-state-change hover:border-antique-gold hover:text-antique-gold-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-body-md"
                    aria-hidden="true"
                  >
                    arrow_back
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next pillar"
                  className="inline-flex items-center justify-center w-11 h-11 bg-transparent text-charcoal-ink border border-hairline-light rounded-sm transition-colors duration-state-change ease-state-change hover:border-antique-gold hover:text-antique-gold-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-body-md"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Scroll-Snap Slider Carousel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={COLLECTIONS_HEADER.headline}
        >
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex gap-5 sm:gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:gap-6 xl:gap-gutter-lg lg:overflow-visible lg:pb-0"
          >
            {COLLECTIONS.map((item, index) => (
              <article
                key={item.eyebrow}
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${COLLECTIONS.length}: ${item.title}`}
                className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[calc(50%-1rem)] lg:w-auto flex flex-col gap-gutter-md bg-transparent"
              >
                <Link
                  href={`/collections/${item.slug}`}
                  className="group relative aspect-[4/5] w-full bg-soft-limestone overflow-hidden rounded-none border border-hairline-light block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
                >
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 86vw"
                    className="object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
                  />
                </Link>

                <header className="flex flex-col gap-gutter-sm pt-2">
                  <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
                    {item.eyebrow}
                  </span>
                  <h3 className="font-headline text-title-md sm:text-headline-sm text-charcoal-ink">
                    <Link
                      href={`/collections/${item.slug}`}
                      className="hover:text-antique-gold-ink transition-colors duration-state-change"
                    >
                      {item.title}
                    </Link>
                  </h3>
                </header>

                <p className="font-body text-body-md text-warm-taupe text-pretty">
                  {item.description}
                </p>

                <footer className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-x-gutter-lg gap-y-3">
                  <a
                    href="#consultation"
                    className="inline-flex items-center gap-1.5 text-antique-gold-ink border-b border-transparent pb-0.5 transition-colors duration-state-change hover:border-antique-gold-ink"
                  >
                    <span className="font-label text-label-md uppercase">
                      Request Consultation
                    </span>
                    <span
                      className="material-symbols-outlined text-body-sm shrink-0"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </a>
                  <Link
                    href={`/collections/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-charcoal-ink border-b border-hairline-light pb-0.5 transition-colors duration-state-change hover:text-antique-gold-ink hover:border-antique-gold-ink"
                  >
                    <span className="font-label text-label-md uppercase">
                      {item.exploreLabel}
                    </span>
                    <span
                      className="material-symbols-outlined text-body-sm shrink-0"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </Link>
                </footer>
              </article>
            ))}
          </div>

          {/* Slide Indicator Dots (mobile & tablet slider only) */}
          <div
            className="mt-8 flex lg:hidden items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Choose a pillar slide"
          >
            {COLLECTIONS.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.eyebrow}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${index + 1}: ${item.title}`}
                  onClick={() => scrollToSlide(index)}
                  className={`h-1.5 transition-all duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold ${
                    isActive
                      ? "w-8 bg-antique-gold"
                      : "w-3 bg-hairline-light hover:bg-warm-taupe"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
