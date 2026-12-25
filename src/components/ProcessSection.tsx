import { PROCESS_HEADER, PROCESS_STEPS } from "@/data/siteContent";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-soft-limestone border-y border-hairline-light py-14 sm:py-section-y-sm lg:py-section-y"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
        <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-gutter-sm mb-10 sm:mb-14 md:mb-16">
          <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
            {PROCESS_HEADER.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md lg:text-headline-lg text-charcoal-ink text-balance">
            {PROCESS_HEADER.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-gutter-2xl">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-hairline-light"
            >
              <span className="font-headline text-headline-md lg:text-headline-lg text-antique-gold-ink tabular-nums">
                {step.number}
              </span>
              <h3 className="font-title text-title-md text-charcoal-ink">
                {step.title}
              </h3>
              <p className="font-body text-body-md text-warm-taupe text-pretty">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
