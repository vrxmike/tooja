"use client";

import Image from "next/image";
import { useState } from "react";
import {
  INSTAGRAM_REELS,
  INSTAGRAM_SHOWCASE_HEADER,
} from "@/data/siteContent";

export function InstagramShowcaseSection() {
  const [activeReelId, setActiveReelId] = useState<string | null>(null);

  return (
    <section
      id="instagram"
      className="bg-warm-alabaster py-14 sm:py-section-y-sm lg:py-section-y border-t border-hairline-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-lg items-end mb-10 sm:mb-12 md:mb-14">
          <div className="md:col-span-8 flex flex-col gap-gutter-sm">
            <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
              {INSTAGRAM_SHOWCASE_HEADER.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md lg:text-headline-lg text-charcoal-ink text-balance">
              {INSTAGRAM_SHOWCASE_HEADER.headline}
            </h2>
            <p className="font-body text-body-md text-warm-taupe max-w-2xl text-pretty">
              {INSTAGRAM_SHOWCASE_HEADER.description}
            </p>
          </div>

          <div className="md:col-span-4 md:text-right">
            <a
              href={INSTAGRAM_SHOWCASE_HEADER.profileHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 bg-transparent text-charcoal-ink border border-hairline-light rounded-sm transition-colors duration-state-change ease-state-change hover:border-antique-gold hover:text-antique-gold-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
            >
              <span className="font-label text-label-md uppercase">
                {INSTAGRAM_SHOWCASE_HEADER.profileLabel}
              </span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-gutter-lg">
          {INSTAGRAM_REELS.map((reel) => {
            const isPlaying = activeReelId === reel.id;

            return (
              <article key={reel.id} className="flex flex-col gap-gutter-md">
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
                        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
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
      </div>
    </section>
  );
}
