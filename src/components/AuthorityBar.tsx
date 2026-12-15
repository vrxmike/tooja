import { AUTHORITY_ITEMS } from "@/data/siteContent";

export function AuthorityBar() {
  const columnPadding = [
    "md:pr-6 lg:pr-gutter-xl",
    "md:px-6 lg:px-gutter-xl",
    "md:pl-6 lg:pl-gutter-xl",
  ];

  return (
    <section className="bg-warm-alabaster border-t border-b border-hairline-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-hairline-light">
          {AUTHORITY_ITEMS.map((item, index) => (
            <div
              key={item.title}
              className={`py-7 sm:py-8 md:py-10 ${columnPadding[index] ?? ""} flex flex-col gap-gutter-sm`}
            >
              <h2 className="font-headline text-title-md sm:text-headline-sm text-charcoal-ink">
                {item.title}
              </h2>
              <p className="font-body text-body-sm text-warm-taupe text-pretty">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
