"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import {
  INSTAGRAM_REELS,
  INSTAGRAM_SHOWCASE_HEADER,
} from "@/data/siteContent";

export function InstagramShowcaseSection() {
  const [activeReelId, setActiveReelId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);

  const scrollToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(INSTAGRAM_REELS.length - 1, index));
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
    scrollToSlide(
      activeIndex === 0 ? INSTAGRAM_REELS.length - 1 : activeIndex - 1
    );
  };

  const handleNext = () => {
    scrollToSlide(
      activeIndex === INSTAGRAM_REELS.length - 1 ? 0 : activeIndex + 1
    );
  };

  return (
    <section
      id="instagram"
      className="bg-warm-alabaster py-14 sm:py-section-y-sm lg:py-section-y border-t border-hairline-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-lg items-end mb-8 sm:mb-10 md:mb-12">
          <div className="md:col-span-8 flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md lg:text-headline-lg text-charcoal-ink text-balance">
              {INSTAGRAM_SHOWCASE_HEADER.headline}
            </h2>
            <p className="font-body text-body-md text-warm-taupe max-w-2xl text-pretty">
              {INSTAGRAM_SHOWCASE_HEADER.description}
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-4 md:items-end md:text-right">
            <a
              href={INSTAGRAM_SHOWCASE_HEADER.profileHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center self-start md:self-end px-5 py-3 bg-transparent text-charcoal-ink border border-hairline-light rounded-sm transition-colors duration-state-change ease-state-change hover:border-antique-gold hover:text-antique-gold-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
            >
              <span className="font-label text-label-md uppercase">
                {INSTAGRAM_SHOWCASE_HEADER.profileLabel}
              </span>
            </a>

            {/* Mobile & tablet slider controls */}
            <div className="flex lg:hidden items-center justify-between md:justify-end gap-4 w-full md:w-auto">
              <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(INSTAGRAM_REELS.length).padStart(2, "0")}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous installation"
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
                  aria-label="Next installation"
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

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={INSTAGRAM_SHOWCASE_HEADER.headline}
        >
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex gap-5 sm:gap-6 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-5 lg:gap-gutter-lg lg:overflow-visible lg:pb-0"
          >
            {INSTAGRAM_REELS.map((reel, index) => {
              const isPlaying = activeReelId === reel.id;

              return (
                <article
                  key={reel.id}
                  ref={(el) => {
                    slideRefs.current[index] = el;
                  }}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${INSTAGRAM_REELS.length}: ${reel.title}`}
                  className="snap-start shrink-0 w-[82%] sm:w-[62%] md:w-[calc(50%-0.75rem)] lg:w-auto flex flex-col gap-gutter-md"
                >
                  <div className="relative aspect-[4/5] w-full bg-deep-obsidian overflow-hidden rounded-none border border-hairline-light">
                    {isPlaying ? (
                      <video
                        src={reel.videoSrc}
                        poster={reel.posterSrc}
                        controls
                        autoPlay
                        playsInline
                        className="h-full w-full object-cover"
                        onEnded={() => setActiveReelId(null)}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveReelId(reel.id)}
                        aria-label={`Play ${reel.title} video`}
                        className="group relative h-full w-full text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
                      >
                        <Image
                          src={reel.posterSrc}
                          alt={reel.posterAlt}
                          fill
                          sizes="(min-width: 1024px) 20vw, (min-width: 768px) 50vw, 82vw"
                          className="object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-deep-obsidian/65 via-deep-obsidian/10 to-transparent transition-opacity duration-state-change group-hover:from-deep-obsidian/75" />

                        <span className="absolute top-3 right-3 px-2 py-1 bg-deep-obsidian/80 text-on-obsidian font-label text-label-md tabular-nums">
                          {reel.duration}
                        </span>

                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-antique-gold/80 bg-deep-obsidian/70 text-on-obsidian transition-transform duration-state-change group-hover:scale-105 group-hover:bg-primary group-hover:text-on-primary">
                            <svg
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="h-5 w-5 translate-x-0.5"
                            >
                              <path d="M8 5.14v14l11-7-11-7z" />
                            </svg>
                          </span>
                        </span>
                      </button>
                    )}
                  </div>

                  <header className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md text-charcoal-ink">
                      {reel.title}
                    </h3>
                    <p className="font-body text-body-sm text-warm-taupe">
                      {reel.subtitle}
                    </p>
                  </header>
                </article>
              );
            })}
          </div>

          {/* Slide Indicator Dots (mobile & tablet slider only) */}
          <div
            className="mt-8 flex lg:hidden items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Choose an installation reel"
          >
            {INSTAGRAM_REELS.map((reel, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${index + 1}: ${reel.title}`}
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
