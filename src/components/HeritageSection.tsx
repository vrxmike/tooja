import Image from "next/image";
import { HERITAGE_CONTENT } from "@/data/siteContent";

export function HeritageSection() {
  return (
    <section
      id="heritage"
      className="bg-soft-limestone py-14 sm:py-section-y-sm lg:py-section-y border-t border-b border-hairline-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 lg:gap-gutter-2xl items-center">
          {/* Left column: Editorial close-up photo */}
          <div className="md:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none border border-hairline-light bg-warm-alabaster">
              <Image
                src={HERITAGE_CONTENT.imageSrc}
                alt={HERITAGE_CONTENT.imageAlt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right column: Heritage narrative & pull-quote */}
          <div className="md:col-span-6 flex flex-col gap-gutter-md sm:gap-gutter-lg md:pl-4 lg:pl-gutter-xl">
            <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
              {HERITAGE_CONTENT.eyebrow}
            </span>

            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md lg:text-headline-lg text-charcoal-ink text-balance">
              {HERITAGE_CONTENT.headline}
            </h2>

            <div className="flex flex-col gap-gutter-md">
              {HERITAGE_CONTENT.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-body text-body-md text-warm-taupe max-w-prose text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-gutter-sm flex flex-col gap-gutter-md">
              <div className="w-16 h-px bg-antique-gold-ink" />
              <blockquote className="font-headline italic text-title-md sm:text-headline-sm text-charcoal-ink text-pretty">
                {HERITAGE_CONTENT.quote}
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
