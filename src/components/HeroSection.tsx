"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_CONTENT } from "@/data/siteContent";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    video.play().catch(() => {
      video.pause();
    });
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <section className="relative min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] md:min-h-[90vh] bg-deep-obsidian flex items-center overflow-hidden">
      <video
        ref={videoRef}
        src={HERO_CONTENT.videoSrc}
        poster={HERO_CONTENT.videoPosterSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        onPlay={() => setIsPaused(false)}
        onPause={() => setIsPaused(true)}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Responsive gradient overlay for crisp text legibility on mobile & desktop */}
      <div className="absolute inset-0 bg-gradient-to-t from-deep-obsidian via-deep-obsidian/85 to-deep-obsidian/55 md:bg-gradient-to-r md:from-deep-obsidian md:via-deep-obsidian/85 md:to-deep-obsidian/25" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-page-margin py-12 sm:py-section-y-sm">
        <div className="max-w-2xl flex flex-col items-start gap-gutter-md sm:gap-gutter-lg">
          <span className="font-eyebrow text-eyebrow uppercase text-antique-gold">
            {HERO_CONTENT.eyebrow}
          </span>

          <h1 className="font-display text-display-lg-mobile sm:text-[46px] sm:leading-[54px] lg:text-display-lg text-on-obsidian text-balance">
            {HERO_CONTENT.headline}
          </h1>

          <p className="font-body text-body-md sm:text-body-lg text-on-obsidian-muted max-w-xl text-pretty">
            {HERO_CONTENT.description}
          </p>

          <div className="w-full sm:w-auto pt-gutter-sm flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-gutter-md sm:gap-gutter-xl">
            <a
              href={HERO_CONTENT.primaryCta.href}
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3.5 sm:px-7 sm:py-4 bg-primary text-on-primary border border-antique-gold rounded-sm transition-colors duration-state-change ease-state-change hover:bg-on-obsidian hover:text-charcoal-ink hover:border-on-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold text-center"
            >
              <span className="font-label text-label-lg uppercase">
                {HERO_CONTENT.primaryCta.label}
              </span>
            </a>

            <a
              href={HERO_CONTENT.secondaryCta.href}
              className="inline-flex items-center gap-2 text-on-obsidian border-b border-transparent pb-1 transition-colors duration-state-change ease-state-change hover:text-antique-gold hover:border-antique-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold"
            >
              <span className="font-label text-label-lg uppercase">
                {HERO_CONTENT.secondaryCta.label}
              </span>
              <span
                className="material-symbols-outlined text-body-sm"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle play/pause control for background motion */}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPaused ? "Play background video" : "Pause background video"}
        className="absolute bottom-5 right-5 z-10 inline-flex items-center gap-2 px-3 py-2 bg-deep-obsidian/70 text-on-obsidian border border-antique-gold/40 rounded-sm backdrop-blur-xs transition-colors duration-state-change hover:border-antique-gold hover:text-antique-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold cursor-pointer"
      >
        <span className="font-label text-label-md uppercase">
          {isPaused ? "Play" : "Pause"}
        </span>
      </button>
    </section>
  );
}
