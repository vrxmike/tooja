import Image from "next/image";
import { SocialIcon } from "@/components/SocialIcon";
import {
  BRAND_LOGO,
  CONSULTATION_CONTENT,
  FOOTER_INFO,
  FOOTER_NAV_LINKS,
  SOCIAL_LINKS,
} from "@/data/siteContent";

export function Footer() {
  return (
    <footer id="consultation" className="bg-deep-obsidian text-on-obsidian">
      {/* Top half: Consultation Invitation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-14 sm:py-section-y-sm lg:py-section-y">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md sm:gap-gutter-lg">
          <span className="font-eyebrow text-eyebrow uppercase text-antique-gold">
            {CONSULTATION_CONTENT.eyebrow}
          </span>

          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md lg:text-headline-lg text-on-obsidian text-balance">
            {CONSULTATION_CONTENT.headline}
          </h2>

          <p className="font-body text-body-md text-on-obsidian-muted max-w-xl text-pretty">
            {CONSULTATION_CONTENT.description}
          </p>

          <div className="w-full sm:w-auto pt-gutter-sm flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-gutter-md">
            <a
              href={CONSULTATION_CONTENT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3.5 sm:px-7 sm:py-4 bg-primary text-on-primary border border-antique-gold rounded-sm transition-colors duration-state-change ease-state-change hover:bg-on-obsidian hover:text-charcoal-ink hover:border-on-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
            >
              <span className="font-label text-label-lg uppercase">
                {CONSULTATION_CONTENT.whatsappLabel}
              </span>
            </a>

            <a
              href={CONSULTATION_CONTENT.phoneHref}
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3.5 sm:px-7 sm:py-4 bg-transparent text-on-obsidian border border-antique-gold rounded-sm transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
            >
              <span className="font-label text-label-lg uppercase tabular-nums">
                {CONSULTATION_CONTENT.phoneCtaLabel}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Thin 1px gold-tinted divider line (#2E2A22) */}
      <div className="border-t border-hairline-gold-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-12 sm:py-16">
          {/* Bottom footer: 3 clean columns */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-gutter-2xl items-start">
            {/* Col 1: Tooja Decor Evolution gold logo + 1-line brand statement */}
            <div className="md:col-span-5 flex flex-col items-start gap-gutter-md">
              <Image
                src={BRAND_LOGO.src}
                alt={BRAND_LOGO.alt}
                width={384}
                height={384}
                className="h-16 sm:h-20 md:h-24 w-auto object-contain mix-blend-lighten"
              />
              <p className="font-body text-body-sm text-on-obsidian-muted max-w-sm text-pretty">
                {FOOTER_INFO.brandStatement}
              </p>
            </div>

            {/* Col 2: Showroom & Hours */}
            <div className="md:col-span-4 flex flex-col gap-gutter-sm">
              <span className="font-eyebrow text-eyebrow uppercase text-antique-gold">
                {FOOTER_INFO.showroomLabel}
              </span>
              <p className="font-body text-body-sm text-on-obsidian">
                {FOOTER_INFO.address}
              </p>
              <p className="font-body text-body-sm text-on-obsidian-muted">
                {FOOTER_INFO.hours}
              </p>
              <a
                href={CONSULTATION_CONTENT.phoneHref}
                className="font-body text-body-sm text-antique-gold hover:text-on-obsidian transition-colors duration-state-change tabular-nums"
              >
                {CONSULTATION_CONTENT.phoneDisplay}
              </a>
            </div>

            {/* Col 3: Navigation & Socials */}
            <div className="md:col-span-3 flex flex-col gap-gutter-sm">
              <span className="font-eyebrow text-eyebrow uppercase text-antique-gold">
                {FOOTER_INFO.navigationLabel}
              </span>
              <ul className="flex flex-col gap-gutter-sm">
                {FOOTER_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-body text-body-sm text-on-obsidian-muted hover:text-antique-gold transition-colors duration-state-change"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-gutter-sm pt-gutter-md border-t border-hairline-gold-dark flex flex-col gap-gutter-sm">
                <span className="font-eyebrow text-eyebrow uppercase text-antique-gold">
                  Follow Us
                </span>
                <div className="flex flex-col gap-2.5">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 font-body text-body-sm text-on-obsidian-muted hover:text-antique-gold transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
                    >
                      <SocialIcon platform={social.platform} />
                      <span>
                        {social.label}
                        {social.handle ? (
                          <span className="text-antique-gold">
                            {" "}
                            ({social.handle})
                          </span>
                        ) : null}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal bottom copyright bar */}
      <div className="border-t border-hairline-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-6 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-center sm:text-left">
          <p className="font-body text-body-sm text-on-obsidian-muted">
            {FOOTER_INFO.copyright}
          </p>
          <p className="font-label text-label-md uppercase text-on-obsidian-muted">
            {FOOTER_INFO.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
