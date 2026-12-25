export interface NavLink {
  label: string;
  href: string;
}

export interface AuthorityItem {
  title: string;
  description: string;
}

export interface CollectionItem {
  eyebrow: string;
  title: string;
  description: string;
  exploreLabel: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PortfolioItem {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

export interface InstagramReelItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  videoSrc: string;
  posterSrc: string;
  posterAlt: string;
}

export interface SocialLink {
  platform: "instagram" | "tiktok" | "facebook";
  label: string;
  handle?: string;
  href: string;
}

export const BRAND_LOGO = {
  src: "/images/tooja-logo.png",
  alt: "Tooja Decor — Evolution Interiors",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Collections", href: "#collections" },
  { label: "Heritage", href: "#heritage" },
  { label: "Our Process", href: "#process" },
  { label: "Portfolio", href: "#portfolio" },
];

export const FOOTER_NAV_LINKS: NavLink[] = [
  { label: "Collections", href: "#collections" },
  { label: "Heritage", href: "#heritage" },
  { label: "Process", href: "#process" },
  { label: "Portfolio", href: "#portfolio" },
];

export const HERO_CONTENT = {
  eyebrow: "OVER 30 YEARS OF BESPOKE INTERIORS • NAIROBI",
  headline: "Interiors Tailored for Distinction.",
  description:
    "Bespoke curtains, architectural hardware, fine carpeting, and custom furniture crafted for private residences, executive offices, and institutions.",
  primaryCta: {
    label: "Book a Private Consultation",
    href: "#consultation",
  },
  secondaryCta: {
    label: "Explore OUR WORK",
    href: "#collections",
  },
  videoSrc: "/images/instagram/master-suite-bespoke.mp4",
  videoPosterSrc: "/images/instagram/posters/master-suite-bespoke.jpg",
  imageSrc: "/images/hero-living-room.jpg",
  imageAlt:
    "Bespoke Tooja Decor master suite showcasing fluted upholstered furniture and architectural wall paneling",
} as const;

export const AUTHORITY_ITEMS: AuthorityItem[] = [
  {
    title: "30+ Years",
    description:
      "Three decades of word-of-mouth trust and master craftsmanship.",
  },
  {
    title: "Residential & Executive",
    description:
      "Trusted by private estates, corporate leaders, and public institutions.",
  },
  {
    title: "End-to-End Execution",
    description:
      "From private fabric curation and tailoring to white-glove installation.",
  },
];

export const COLLECTIONS_HEADER = {
  eyebrow: "OUR EXPERTISE",
  headline: "Four Pillars of Fine Living",
  description:
    "Tailored architectural textiles, hardware, and furnishings proportioned to endure.",
} as const;

export const COLLECTIONS: CollectionItem[] = [
  {
    eyebrow: "01 / Curtains & Sheers",
    title: "Curtains & Sheers",
    description:
      "Floor-to-ceiling bespoke drapery, motorized tracks, and layered sheer tailoring.",
    exploreLabel: "Explore Curtains & Sheers Collection",
    imageSrc: "/images/collection-curtains-sheers.jpg",
    imageAlt:
      "Floor-to-ceiling tailored linen drapery and soft translucent sheers",
  },
  {
    eyebrow: "02 / Curtain Rods & Hardware",
    title: "Curtain Rods & Hardware",
    description:
      "Architectural brass, matte black, and custom-fitted drapery rod systems.",
    exploreLabel: "Explore Curtain Rods & Hardware Collection",
    imageSrc: "/images/collection-rods-hardware.jpg",
    imageAlt:
      "Architectural brushed antique brass curtain rod and precision hardware",
  },
  {
    eyebrow: "03 / Fine Carpeting",
    title: "Fine Carpeting",
    description:
      "Plush wall-to-wall executive carpeting and bespoke woven area rugs.",
    exploreLabel: "Explore Fine Carpets Collection",
    imageSrc: "/images/collection-fine-carpeting.jpg",
    imageAlt:
      "Plush wall-to-wall neutral wool executive carpeting and bespoke woven area rug",
  },
  {
    eyebrow: "04 / Bespoke Furniture",
    title: "Bespoke Furniture",
    description:
      "Custom-upholstered lounge seating, statement pieces, and executive suites.",
    exploreLabel: "Explore Bespoke Furniture Collection",
    imageSrc: "/images/collection-bespoke-furniture.jpg",
    imageAlt: "Sculptural custom-upholstered lounge seating with walnut accents",
  },
];

export const HERITAGE_CONTENT = {
  eyebrow: "OUR LEGACY",
  headline: "Built on Discretion, Enduring Craft, and Referrals.",
  paragraphs: [
    "For over three decades, Tooja Decor Evolution has quietly outfitted Kenya’s most distinguished private residences, executive boardrooms, and public institutions. Our reputation was never built on mass-market volume, but on private introductions from clients who value unhurried precision.",
    "Every bolt of Belgian linen, every custom-milled brass rod, and every hand-finished pleat is selected for longevity—ensuring each space carries quiet authority long after installation day.",
  ],
  quote: "“True luxury speaks softly and lasts for decades.”",
  imageSrc: "/images/heritage-craftsmanship.jpg",
  imageAlt:
    "Luxury drapery fabric swatches, tailored curtain pleats, and brushed brass hardware in natural light",
} as const;

export const PROCESS_HEADER = {
  eyebrow: "HOW WE WORK",
  headline: "A Seamless, Private Experience",
} as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Private Consultation",
    description:
      "In-showroom or on-site assessment of your space, lighting, and architectural proportions.",
  },
  {
    number: "02",
    title: "Material Curation & Tailoring",
    description:
      "Hand-selected fabrics, custom rod finishes, carpeting, and furniture crafted to exact measurements.",
  },
  {
    number: "03",
    title: "White-Glove Installation",
    description:
      "Discreet, punctual delivery and precision fitting by our seasoned in-house specialists.",
  },
];

export const PORTFOLIO_HEADER = {
  eyebrow: "SELECTED COMMISSIONS",
  headline: "Spaces We Have Shaped",
  privacyNote:
    "Client privacy respected across all residential and executive commissions.",
} as const;

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    title: "Private Residence",
    subtitle: "Layered Sheers & Custom Lounge",
    imageSrc: "/images/portfolio-private-residence.jpg",
    imageAlt:
      "Private Residence featuring layered sheer curtains and custom lounge seating",
  },
  {
    title: "Executive Suite",
    subtitle: "Tailored Drapery & Wall-to-Wall Carpeting",
    imageSrc: "/images/portfolio-executive-suite.jpg",
    imageAlt:
      "Executive Suite with tailored drapery and wall-to-wall carpeting",
  },
  {
    title: "Diplomatic Reception",
    subtitle: "Architectural Rods & Statement Seating",
    imageSrc: "/images/portfolio-diplomatic-reception.jpg",
    imageAlt:
      "Diplomatic Reception with architectural brass curtain rods and statement seating",
  },
];

export const INSTAGRAM_SHOWCASE_HEADER = {
  headline: "Inside Our Recent Installations",
  description:
    "Walkthroughs and behind-the-scenes glimpses of bespoke drapery, custom bedrooms, and private residential fittings across Kenya.",
  profileHref: "https://www.instagram.com/tooja.decor.e/",
  profileLabel: "Follow @tooja.decor.e",
} as const;

export const INSTAGRAM_REELS: InstagramReelItem[] = [
  {
    id: "master-suite-bespoke",
    title: "Bespoke Master Suite",
    subtitle: "Fluted Upholstery & Geometric Wall Paneling",
    duration: "0:23",
    videoSrc: "/images/instagram/master-suite-bespoke.mp4",
    posterSrc: "/images/instagram/posters/master-suite-bespoke.jpg",
    posterAlt:
      "Custom fluted upholstered bed frame, matching bedside cabinetry, and geometric paneled accent wall by Tooja Decor",
  },
  {
    id: "private-residence-installation",
    title: "Private Residence Fitting",
    subtitle: "Full-Home White-Glove Drapery Installation",
    duration: "1:00",
    videoSrc: "/images/instagram/private-residence-installation.mp4",
    posterSrc: "/images/instagram/posters/private-residence-installation.jpg",
    posterAlt:
      "Grand multi-story private residence walkthrough showcasing Tooja Decor drapery installation",
  },
  {
    id: "layered-drapery-sheers",
    title: "Layered Drapery & Sheers",
    subtitle: "Ceiling-Track Pleats & Warm Cove Lighting",
    duration: "0:18",
    videoSrc: "/images/instagram/layered-drapery-sheers.mp4",
    posterSrc: "/images/instagram/posters/layered-drapery-sheers.jpg",
    posterAlt:
      "Floor-to-ceiling pleated blackout drapery paired with soft translucent white sheers under warm cove lighting",
  },
  {
    id: "skyline-lounge-drapery",
    title: "Skyline Residence Lounge",
    subtitle: "Taupe Drapery & Sculptural Seating",
    duration: "0:32",
    videoSrc: "/images/instagram/skyline-lounge-drapery.mp4",
    posterSrc: "/images/instagram/posters/skyline-lounge-drapery.jpg",
    posterAlt:
      "Nairobi skyline apartment lounge with tailored taupe curtains, white sheers, and sculptural armchair",
  },
  {
    id: "funzi-coast-villa-highlight",
    title: "Funzi Coast Villa",
    subtitle: "Coastal Residential Commission • Highlight",
    duration: "0:15",
    videoSrc: "/images/instagram/funzi-coast-villa-highlight.mp4",
    posterSrc: "/images/instagram/posters/funzi-coast-villa-highlight.jpg",
    posterAlt:
      "Modern stone-accented coastal villa project site in Funzi, Coast, Kenya",
  },
];

export const CONSULTATION_CONTENT = {
  eyebrow: "BEGIN YOUR PROJECT",
  headline: "Arrange a Private Consultation",
  description:
    "Visit our Nairobi showroom to review fabric archives in person, or request a confidential on-site assessment for your residence or executive suite.",
  whatsappHref: "https://wa.me/254722997691",
  whatsappLabel: "Schedule via WhatsApp",
  phoneHref: "tel:+254722997691",
  phoneDisplay: "+254 722 997 691",
  phoneCtaLabel: "Call +254 722 997 691",
} as const;

export const FOOTER_INFO = {
  brandStatement:
    "Three decades of bespoke drapery, architectural hardware, fine carpeting, and custom furnishings in Nairobi.",
  showroomLabel: "Showroom & Hours",
  address: "River Road, Nairobi, Kenya",
  hours: "Mon – Sat: 7:00 AM – 8:00 PM | Sun: Closed",
  navigationLabel: "Navigation & Socials",
  copyright: "© Tooja Decor Evolution Interiors. All rights reserved.",
  location: "Nairobi, Kenya",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "instagram",
    label: "Instagram",
    handle: "@tooja.decor.e",
    href: "https://www.instagram.com/tooja.decor.e/",
  },
  { platform: "tiktok", label: "TikTok", href: "https://tiktok.com" },
  { platform: "facebook", label: "Facebook", href: "https://facebook.com" },
];
