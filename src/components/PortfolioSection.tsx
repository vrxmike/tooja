import Image from "next/image";
import { PORTFOLIO_HEADER, PORTFOLIO_ITEMS } from "@/data/siteContent";

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="bg-soft-limestone py-14 sm:py-section-y-sm lg:py-section-y border-t border-hairline-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-lg items-end mb-10 sm:mb-12 md:mb-14">
          <div className="md:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
              {PORTFOLIO_HEADER.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md lg:text-headline-lg text-charcoal-ink text-balance">
              {PORTFOLIO_HEADER.headline}
            </h2>
          </div>
          <div className="md:col-span-5 md:text-right">
            <p className="font-body text-body-sm text-warm-taupe italic">
              {PORTFOLIO_HEADER.privacyNote}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-gutter-xl">
          {PORTFOLIO_ITEMS.map((item) => (
            <article key={item.title} className="flex flex-col gap-gutter-md">
              <div className="relative aspect-[4/3] w-full bg-warm-alabaster overflow-hidden rounded-none border border-hairline-light">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-charcoal-ink">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-warm-taupe">
                  {item.subtitle}
                </p>
              </header>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
