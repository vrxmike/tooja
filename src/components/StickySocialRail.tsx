import { SocialIcon } from "@/components/SocialIcon";
import { STICKY_SOCIAL_LINKS } from "@/data/siteContent";

export function StickySocialRail() {
  return (
    <aside
      aria-label="Social media links"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-30"
    >
      <nav aria-label="Follow Tooja Decor">
        <ul className="flex flex-col bg-deep-obsidian/90 backdrop-blur-xs border-y border-l border-hairline-gold-dark divide-y divide-hairline-gold-dark shadow-lg">
          {STICKY_SOCIAL_LINKS.map((social) => {
            const ariaLabel = social.handle
              ? `${social.label} (${social.handle})`
              : social.label;

            return (
              <li key={social.platform} className="relative group">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ariaLabel}
                  className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 text-on-obsidian transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-antique-gold"
                >
                  <SocialIcon
                    platform={social.platform}
                    className="h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0"
                  />
                </a>

                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden md:inline-flex items-center gap-1.5 absolute right-full top-1/2 -translate-y-1/2 mr-2 px-3 py-1.5 bg-deep-obsidian text-on-obsidian border border-hairline-gold-dark whitespace-nowrap opacity-0 translate-x-1 transition-all duration-state-change ease-state-change group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
                >
                  <span className="font-label text-label-md uppercase">
                    {social.label}
                  </span>
                  {social.handle ? (
                    <span className="font-body text-body-sm text-antique-gold">
                      {social.handle}
                    </span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
