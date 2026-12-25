import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import {
  COLLECTIONS,
  INSTAGRAM_REELS,
  getCollectionBySlug,
} from "@/data/siteContent";

interface CollectionDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COLLECTIONS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: CollectionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return { title: "Collection Not Found | Tooja Decor" };
  }

  return {
    title: `${collection.title} | Tooja Decor — Evolution Interiors`,
    description: collection.longDescription,
  };
}

export default async function CollectionDetailPage({
  params,
}: CollectionDetailPageProps) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const featuredReel = INSTAGRAM_REELS.find(
    (reel) => reel.id === collection.featuredReelId
  );
  const otherCollections = COLLECTIONS.filter(
    (item) => item.slug !== collection.slug
  );
  const whatsappInquiryHref = `https://wa.me/254790384963?text=${encodeURIComponent(
    collection.whatsappMessage
  )}`;

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar />

      <main id="top" className="flex-1">
        {/* Product Detail Editorial Hero */}
        <section className="bg-deep-obsidian text-on-obsidian py-12 sm:py-16 lg:py-24 border-b border-hairline-gold-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-8 sm:mb-10 flex flex-wrap items-center gap-2 font-label text-label-md uppercase text-on-obsidian-muted"
            >
              <Link
                href="/"
                className="hover:text-antique-gold transition-colors duration-state-change"
              >
                Home
              </Link>
              <span aria-hidden="true" className="text-hairline-gold-dark">
                /
              </span>
              <Link
                href="/#collections"
                className="hover:text-antique-gold transition-colors duration-state-change"
              >
                Collections
              </Link>
              <span aria-hidden="true" className="text-hairline-gold-dark">
                /
              </span>
              <span className="text-antique-gold">{collection.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-gutter-2xl items-center">
              {/* Left: Editorial Copy & CTAs */}
              <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md sm:gap-gutter-lg">
                <span className="font-eyebrow text-eyebrow uppercase text-antique-gold">
                  {collection.eyebrow}
                </span>

                <h1 className="font-display text-display-lg-mobile sm:text-[46px] sm:leading-[54px] lg:text-display-lg text-on-obsidian text-balance">
                  {collection.title}
                </h1>

                <p className="font-headline text-title-md sm:text-headline-sm text-antique-gold/90 text-pretty">
                  {collection.tagline}
                </p>

                <p className="font-body text-body-md sm:text-body-lg text-on-obsidian-muted text-pretty">
                  {collection.longDescription}
                </p>

                <div className="w-full sm:w-auto pt-gutter-sm flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md">
                  <a
                    href={whatsappInquiryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 sm:px-7 sm:py-4 bg-primary text-on-primary border border-antique-gold rounded-sm transition-colors duration-state-change ease-state-change hover:bg-on-obsidian hover:text-charcoal-ink hover:border-on-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
                  >
                    <span className="font-label text-label-lg uppercase">
                      Inquire on WhatsApp
                    </span>
                  </a>

                  <a
                    href="#consultation"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 sm:px-7 sm:py-4 bg-transparent text-on-obsidian border border-antique-gold rounded-sm transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
                  >
                    <span className="font-label text-label-lg uppercase">
                      Book Consultation
                    </span>
                  </a>
                </div>
              </div>

              {/* Right: Signature Portrait */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/5] w-full max-w-xl mx-auto lg:ml-auto bg-deep-obsidian overflow-hidden rounded-none border border-hairline-gold-dark">
                  <Image
                    src={collection.imageSrc}
                    alt={collection.imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature Offerings Grid */}
        <section className="bg-warm-alabaster py-14 sm:py-section-y-sm lg:py-section-y border-b border-hairline-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
            <div className="max-w-2xl flex flex-col gap-gutter-sm mb-10 sm:mb-12 md:mb-14">
              <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
                SIGNATURE OFFERINGS
              </span>
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md lg:text-headline-lg text-charcoal-ink text-balance">
                Tailored to Every Architectural Detail
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-gutter-2xl">
              {collection.offerings.map((offering, index) => (
                <article
                  key={offering.title}
                  className="flex flex-col gap-gutter-sm pt-gutter-lg border-t border-hairline-light"
                >
                  <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink tabular-nums">
                    0{index + 1}
                  </span>
                  <h3 className="font-title text-title-md text-charcoal-ink">
                    {offering.title}
                  </h3>
                  <p className="font-body text-body-md text-warm-taupe text-pretty">
                    {offering.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Craftsmanship Specifications + Real Installation Preview */}
        <section className="bg-soft-limestone py-14 sm:py-section-y-sm lg:py-section-y border-b border-hairline-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-gutter-2xl items-start">
              {/* Left: Specifications & Ideal Spaces */}
              <div className="lg:col-span-7 flex flex-col gap-10">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
                    SPECIFICATIONS &amp; FINISHES
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md text-charcoal-ink text-balance">
                    Materials, Tailoring &amp; Execution
                  </h2>
                </div>

                <dl className="divide-y divide-hairline-light border-y border-hairline-light">
                  {collection.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-gutter-md"
                    >
                      <dt className="sm:col-span-4 font-eyebrow text-eyebrow uppercase text-antique-gold-ink pt-1">
                        {spec.label}
                      </dt>
                      <dd className="sm:col-span-8 font-body text-body-md text-charcoal-ink">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-col gap-gutter-md">
                  <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
                    IDEAL SPACES
                  </span>
                  <ul className="flex flex-wrap gap-2.5">
                    {collection.idealSpaces.map((space) => (
                      <li
                        key={space}
                        className="px-4 py-2 bg-warm-alabaster border border-hairline-light font-body text-body-sm text-charcoal-ink"
                      >
                        {space}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Featured Installation Video */}
              {featuredReel ? (
                <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
                      RECENT INSTALLATION
                    </span>
                    <h3 className="font-title text-title-md text-charcoal-ink">
                      {featuredReel.title}
                    </h3>
                    <p className="font-body text-body-sm text-warm-taupe">
                      {featuredReel.subtitle}
                    </p>
                  </div>

                  <div className="relative aspect-[4/5] w-full max-w-md bg-deep-obsidian overflow-hidden rounded-none border border-hairline-light">
                    <video
                      src={featuredReel.videoSrc}
                      poster={featuredReel.posterSrc}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* Cross-Navigation: Explore Other Collections */}
        <section className="bg-warm-alabaster py-14 sm:py-section-y-sm lg:py-section-y">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-10 sm:mb-12">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
                  CONTINUE EXPLORING
                </span>
                <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md text-charcoal-ink">
                  Other Pillars of Fine Living
                </h2>
              </div>

              <Link
                href="/#collections"
                className="inline-flex items-center gap-1.5 text-charcoal-ink border-b border-hairline-light pb-1 transition-colors duration-state-change hover:text-antique-gold-ink hover:border-antique-gold-ink self-start sm:self-auto"
              >
                <span className="font-label text-label-md uppercase">
                  All Collections
                </span>
                <span
                  className="material-symbols-outlined text-body-sm"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-gutter-xl">
              {otherCollections.map((item) => (
                <Link
                  key={item.slug}
                  href={`/collections/${item.slug}`}
                  className="group flex flex-col gap-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold"
                >
                  <div className="relative aspect-[4/5] w-full bg-soft-limestone overflow-hidden rounded-none border border-hairline-light">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-eyebrow text-eyebrow uppercase text-antique-gold-ink">
                      {item.eyebrow}
                    </span>
                    <h3 className="font-headline text-title-md text-charcoal-ink group-hover:text-antique-gold-ink transition-colors duration-state-change">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-warm-taupe text-pretty">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
