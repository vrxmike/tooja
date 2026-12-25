export interface NavLink {
  label: string;
  href: string;
}

export interface CollectionOffering {
  title: string;
  description: string;
}

export interface CollectionSpec {
  label: string;
  value: string;
}

export interface CollectionItem {
  slug: string;
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  exploreLabel: string;
  imageSrc: string;
  imageAlt: string;
  offerings: CollectionOffering[];
  specifications: CollectionSpec[];
  idealSpaces: string[];
  featuredReelId: string;
  whatsappMessage: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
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

export type SocialPlatform = "instagram" | "tiktok" | "facebook" | "whatsapp";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  handle?: string;
  href: string;
}

export const BRAND_LOGO = {
  src: "/images/tooja-logo.png",
  alt: "Tooja Decor — Evolution Interiors",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Installations", href: "/#instagram" },
  { label: "Collections", href: "/#collections" },
  { label: "Our Process", href: "/#process" },
];

export const FOOTER_NAV_LINKS: NavLink[] = [
  { label: "Installations", href: "/#instagram" },
  { label: "Collections", href: "/#collections" },
  { label: "Process", href: "/#process" },
];

export const HERO_CONTENT = {
  headline: "TOOJA DECOR, 30+ YEARS EXPERIENCE",
  description:
    "Specialists in custom curtains, rods & rails, carpeting, and custom furniture.",
  primaryCta: {
    label: "Book a Private Consultation",
    href: "#consultation",
  },
  secondaryCta: {
    label: "Explore OUR WORK",
    href: "#collections",
  },
  videoSrc: "/images/instagram/private-residence-installation.mp4",
  videoPosterSrc:
    "/images/instagram/posters/private-residence-installation.jpg",
  imageSrc: "/images/hero-living-room.jpg",
  imageAlt:
    "Private residence walkthrough showcasing Tooja Decor custom drapery installation",
} as const;

export const COLLECTIONS_HEADER = {
  eyebrow: "OUR EXPERTISE",
  headline: "Four Pillars of Fine Living",
  description:
    "Tailored architectural textiles, hardware, and furnishings proportioned to endure.",
} as const;

export const COLLECTIONS: CollectionItem[] = [
  {
    slug: "curtains-sheers",
    eyebrow: "01 / Curtains & Sheers",
    title: "Curtains & Sheers",
    tagline: "Floor-to-ceiling drapery proportioned to your architecture.",
    description:
      "Floor-to-ceiling bespoke drapery, motorized tracks, and layered sheer tailoring.",
    longDescription:
      "Every window treatment is measured on-site and tailored in our Nairobi workroom for crisp vertical fall, balanced light filtration, and acoustic softness. From sunlit Belgian-linen sheers to triple-weave blackout drapery and whisper-quiet motorized tracks, each commission is finished and steamed in place by our installation specialists.",
    exploreLabel: "Explore Curtains & Sheers Collection",
    imageSrc: "/images/collection-curtains-sheers.jpg",
    imageAlt:
      "Floor-to-ceiling tailored linen drapery and soft translucent sheers",
    offerings: [
      {
        title: "Triple-Pinch & Wave-Fold Drapery",
        description:
          "Hand-pleated and S-fold curtains tailored for architectural ceiling recesses and double-height living spaces.",
      },
      {
        title: "Layered Day Sheers",
        description:
          "Translucent voiles and textured linen sheers that diffuse Nairobi sunlight while preserving daytime privacy.",
      },
      {
        title: "Thermal & Blackout Linings",
        description:
          "Discreet multi-pass blackout and thermal linings ideal for master suites, nurseries, and executive boardrooms.",
      },
      {
        title: "Motorized & Smart Tracks",
        description:
          "Silent automated track systems integrated with wall switches, remotes, or smart-home scenes.",
      },
    ],
    specifications: [
      { label: "Fabric Origins", value: "European linen, silk blends, velvet & triple-weave blackouts" },
      { label: "Header Styles", value: "Wave / S-fold, triple pinch pleat, goblet & eyelet" },
      { label: "Measurement", value: "Complimentary on-site laser measurement in Nairobi" },
      { label: "Turnaround", value: "7 – 14 working days including white-glove fitting" },
    ],
    idealSpaces: [
      "Private Residences & Master Suites",
      "Double-Height Lounges",
      "Executive Boardrooms",
      "Boutique Hospitality Suites",
    ],
    featuredReelId: "layered-drapery-sheers",
    whatsappMessage:
      "Hello Tooja Decor, I would like to inquire about bespoke Curtains & Sheers.",
  },
  {
    slug: "rods-hardware",
    eyebrow: "02 / Curtain Rods & Hardware",
    title: "Curtain Rods & Hardware",
    tagline: "Precision architectural hardware engineered to carry heavy drapery effortlessly.",
    description:
      "Architectural brass, matte black, and custom-fitted drapery rod systems.",
    longDescription:
      "Hardware is the quiet structural backbone of fine drapery. We supply and custom-fit heavy-gauge curtain poles, recessed ceiling tracks, bay-window bends, and hand-finished finials in antique brass, matte black, brushed nickel, and warm bronze—calibrated to glide smoothly without sagging across wide architectural spans.",
    exploreLabel: "Explore Curtain Rods & Hardware Collection",
    imageSrc: "/images/collection-rods-hardware.jpg",
    imageAlt:
      "Architectural brushed antique brass curtain rod and precision hardware",
    offerings: [
      {
        title: "Architectural Curtain Poles",
        description:
          "Solid-feel 28mm and 35mm drapery poles in brushed brass, antique bronze, satin nickel, and matte black.",
      },
      {
        title: "Recessed Ceiling & Pelmet Tracks",
        description:
          "Flush-mounted aluminum tracks built directly into gypsum pelmets for a seamless floating-curtain effect.",
      },
      {
        title: "Double-Track Sheer + Drape Systems",
        description:
          "Precision dual-channel rails and double brackets allowing independent movement of sheers and main drapes.",
      },
      {
        title: "Custom Finials, Tiebacks & Brackets",
        description:
          "Coordinated architectural end-caps, heavy-duty wall/ceiling brackets, and tailored holdbacks.",
      },
    ],
    specifications: [
      { label: "Finishes", value: "Brushed antique brass, matte black, champagne gold, satin steel" },
      { label: "Load Rating", value: "Heavy-duty brackets engineered for lined floor-to-ceiling drapery" },
      { label: "Custom Bending", value: "Bay windows, curved walls & corner returns bent to template" },
      { label: "Installation", value: "Precision spirit-level mounting by Tooja Decor technicians" },
    ],
    idealSpaces: [
      "Gypsum Pelmet Ceilings",
      "Panoramic & Bay Windows",
      "Diplomatic Receptions",
      "Luxury Apartments & Villas",
    ],
    featuredReelId: "private-residence-installation",
    whatsappMessage:
      "Hello Tooja Decor, I would like to inquire about Curtain Rods, Rails & Hardware.",
  },
  {
    slug: "fine-carpeting",
    eyebrow: "03 / Fine Carpeting",
    title: "Fine Carpeting",
    tagline: "Underfoot warmth, acoustic serenity, and tailored floorcraft.",
    description:
      "Plush wall-to-wall executive carpeting and bespoke woven area rugs.",
    longDescription:
      "From plush wall-to-wall residential broadloom and heavy-contract executive tiles to custom-bound area rugs, our carpeting collection brings warmth, acoustic absorption, and understated poise to every room. Each installation includes high-density underlay selection, seamless edge finishing, and precision fitting around staircases and built-in millwork.",
    exploreLabel: "Explore Fine Carpets Collection",
    imageSrc: "/images/collection-fine-carpeting.jpg",
    imageAlt:
      "Plush wall-to-wall neutral wool executive carpeting and bespoke woven area rug",
    offerings: [
      {
        title: "Wall-to-Wall Residential Broadloom",
        description:
          "Deep-pile velvet, loop, and textured neutral broadloom fitted seamlessly across bedrooms and lounges.",
      },
      {
        title: "Bespoke Woven Area Rugs",
        description:
          "Custom-sized area rugs finished with cotton, linen, or leather-look borders to anchor seating groups.",
      },
      {
        title: "Executive & Commercial Carpet Tiles",
        description:
          "High-traffic acoustic carpet tiles engineered for corporate suites, institutions, and conference rooms.",
      },
      {
        title: "Staircase Runners & Underlay",
        description:
          "Tailored stair runners paired with high-density acoustic underlay and solid brass stair rods.",
      },
    ],
    specifications: [
      { label: "Pile Options", value: "Plush cut-pile, loop Berber, Saxony & wool-blend weaves" },
      { label: "Acoustics", value: "High-density rubber & felt underlays for sound insulation" },
      { label: "Color Palette", value: "Warm alabaster, limestone, taupe, charcoal & custom tones" },
      { label: "Fitting", value: "Power-stretched installation with concealed gripper strips" },
    ],
    idealSpaces: [
      "Master Bedrooms & Walk-In Closets",
      "Executive Offices & Boardrooms",
      "Formal Living & Dining Rooms",
      "Staircases & Private Libraries",
    ],
    featuredReelId: "skyline-lounge-drapery",
    whatsappMessage:
      "Hello Tooja Decor, I would like to inquire about Fine Carpeting and bespoke rugs.",
  },
  {
    slug: "bespoke-furniture",
    eyebrow: "04 / Bespoke Furniture",
    title: "Bespoke Furniture",
    tagline: "Custom-upholstered silhouettes crafted to your room's exact proportions.",
    description:
      "Custom-upholstered lounge seating, statement pieces, and executive suites.",
    longDescription:
      "Our bespoke furniture atelier builds made-to-order upholstered beds, sculptural lounge seating, architectural wall paneling, and coordinated bedside cabinetry. Every hardwood frame is kilned and joined for decades of daily use, then upholstered in performance linens, velvets, bouclés, or fine leathers curated to harmonize with your drapery and carpeting.",
    exploreLabel: "Explore Bespoke Furniture Collection",
    imageSrc: "/images/collection-bespoke-furniture.jpg",
    imageAlt: "Sculptural custom-upholstered lounge seating with walnut accents",
    offerings: [
      {
        title: "Fluted & Upholstered Master Beds",
        description:
          "Custom headboards, upholstered bed frames, and coordinated geometric accent wall paneling.",
      },
      {
        title: "Sculptural Lounge & Accent Seating",
        description:
          "Tailored sofas, curved bouclé armchairs, and ottomans proportioned to your exact floor plan.",
      },
      {
        title: "Executive & Reception Suites",
        description:
          "Refined reception seating, boardroom upholstery, and statement timber-accented pieces.",
      },
      {
        title: "Re-Upholstery & Fabric Restoration",
        description:
          "Heirloom-grade re-upholstery and foam renewal using our curated drapery and upholstery fabric library.",
      },
    ],
    specifications: [
      { label: "Frame Construction", value: "Seasoned solid hardwood frames with reinforced joinery" },
      { label: "Upholstery", value: "Performance bouclé, Belgian linen, velvet & full-grain leather" },
      { label: "Cushioning", value: "High-resilience layered foam & feather-wrapped comfort cores" },
      { label: "Customization", value: "Built to exact room dimensions, finishes & fabric swatches" },
    ],
    idealSpaces: [
      "Master Suites & Guest Bedrooms",
      "Formal Reception Lounges",
      "Executive Suites & Lounges",
      "Coastal Villas & Private Estates",
    ],
    featuredReelId: "master-suite-bespoke",
    whatsappMessage:
      "Hello Tooja Decor, I would like to inquire about Bespoke Furniture.",
  },
];

export function getCollectionBySlug(slug: string): CollectionItem | undefined {
  return COLLECTIONS.find((item) => item.slug === slug);
}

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

export const STICKY_SOCIAL_LINKS: SocialLink[] = [
  ...SOCIAL_LINKS,
  {
    platform: "whatsapp",
    label: "WhatsApp",
    handle: "+254 790 384963",
    href: "https://wa.me/254790384963",
  },
];
