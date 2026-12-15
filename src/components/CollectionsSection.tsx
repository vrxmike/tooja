import Image from "next/image";
import { COLLECTIONS, COLLECTIONS_HEADER } from "@/data/siteContent";

export function CollectionsSection() {
  return (
    <section
      id="collections"
      className="bg-warm-alabaster py-14 sm:py-section-y-sm lg:py-section-y"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-lg items-end pb-8 mb-10 sm:pb-12 sm:mb-12 md:pb-14 md:mb-14 border-b border-hairline-light">
          <div className="md:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
              {COLLECTIONS_HEADER.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md lg:text-headline-lg text-charcoal-ink text-balance">
              {COLLECTIONS_HEADER.headline}
            </h2>
          </div>
          <div className="md:col-span-5 md:text-right">
            <p className="font-body text-body-md text-warm-taupe text-pretty">
              {COLLECTIONS_HEADER.description}
            </p>
          </div>
        </div>

        {/* 2x2 Architectural Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-gutter-2xl gap-y-12 md:gap-y-16">
          {COLLECTIONS.map((item) => (
            <article
              key={item.eyebrow}
              className="flex flex-col gap-gutter-md bg-transparent"
            >
              <div className="relative aspect-[4/5] w-full bg-soft-limestone overflow-hidden rounded-none border border-hairline-light">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.02]"
                />
              </div>

              <header className="flex flex-col gap-gutter-sm pt-2">
                <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
                  {item.eyebrow}
                </span>
                <h3 className="font-headline text-title-md sm:text-headline-sm text-charcoal-ink">
                  {item.title}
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
                <a
                  href="#portfolio"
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
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
