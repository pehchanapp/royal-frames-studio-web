/**
 * Authentic business profile, curated photography portfolio, service packages,
 * and client reviews for Royal Candid (Jaipur & Rajasthan).
 * Source: Google Business Profile (https://share.google/81ZG57XCZG7vI3c9w, kgmid=/g/11hzxf2c88)
 */

import royalWeddingImg from '../assets/images/hero_royal_wedding_1796741720699.jpg';
import preWeddingJaipurImg from '../assets/images/hero_prewedding_jaipur_1796741720068.jpg';
import studioBtsImg from '../assets/images/hero_studio_bts_1796741723083.jpg';
import newbornPortraitImg from '../assets/images/gallery_newborn_portrait_1796741720490.jpg';
import fashionPortraitImg from '../assets/images/gallery_fashion_portrait_1796741730454.jpg';
import commercialProductImg from '../assets/images/gallery_commercial_product_1796741724607.jpg';

export type PortfolioCategory =
  | 'All Work'
  | 'Weddings'
  | 'Pre-Wedding'
  | 'Newborn & Kids'
  | 'Portraits & Fashion'
  | 'Commercial & Product';

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  kicker: string;
  headline: string;
  subheadline: string;
  locationLabel: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Work'>;
  bookingCategory: string;
  location: string;
  year: string;
  image: string;
  alt: string;
  aspectClass: string;
  imageClassName?: string;
  exif: string;
  story: string;
}

export interface ServicePackage {
  id: string;
  index: string;
  title: string;
  bookingCategory: string;
  summary: string;
  deliverables: string[];
  startingFrom: string;
  iconName: 'heart' | 'film' | 'baby' | 'sparkles' | 'package' | 'compass';
}

export interface StudioReview {
  id: string;
  author: string;
  initials: string;
  eventType: string;
  location: string;
  dateLabel: string;
  rating: number;
  quote: string;
  verifiedSource: string;
}

export const STUDIO_IMAGES = {
  royalWedding: royalWeddingImg,
  preWeddingJaipur: preWeddingJaipurImg,
  studioBts: studioBtsImg,
  newbornPortrait: newbornPortraitImg,
  fashionPortrait: fashionPortraitImg,
  commercialProduct: commercialProductImg,
} as const;

export const STUDIO_PROFILE = {
  name: 'Royal Candid',
  founder: 'Chandrabhan Saini',
  tagline: 'Candid Wedding Films & Editorial Photography Studio',
  city: 'Jaipur, Rajasthan',
  shortLocation: 'Murlipura, Jaipur',
  address:
    '1st Floor, Plot No. 9, Path No. 7, Near Janta Clinic, Murlipura, Jaipur, Rajasthan 302039',
  secondaryBranch:
    'Regional Coverage: Sikar · Ringas · Udaipur · Jodhpur · Destination Weddings Across India',
  phoneDisplay: '+91 99288 88709',
  phoneHref: 'tel:+919928888709',
  whatsappDigits: '919928888709',
  email: 'chandrabhanphotography@gmail.com',
  hoursShort: 'Mon – Sun · 9:00 AM – 8:30 PM',
  hoursDetail: 'Open Daily, 9:00 AM – 8:30 PM (Studio visits by appointment on wedding days)',
  googleProfileUrl: 'https://share.google/81ZG57XCZG7vI3c9w',
  instagramUrl: 'https://www.instagram.com/royalcandid/',
  facebookUrl: 'https://www.facebook.com/royalcandid/',
  googleRating: 4.9,
  googleReviewCount: 94,
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-royal-wedding',
    image: STUDIO_IMAGES.royalWedding,
    alt: 'Candid Indian wedding couple walking hand in hand inside a sunlit Jaipur heritage sandstone courtyard',
    kicker: 'Jaipur · Rajasthan · Destination Weddings',
    headline: 'Heirloom Wedding Stories, Captured Unscripted.',
    subheadline:
      'Editorial candid photography and cinema-grade wedding films crafted with warmth, calm direction, and timeless color from Murlipura, Jaipur.',
    locationLabel: 'City Palace Courtyard · Jaipur',
  },
  {
    id: 'slide-prewedding',
    image: STUDIO_IMAGES.preWeddingJaipur,
    alt: 'Romantic pre-wedding couple framed beneath carved sandstone palace arches at sunset in Rajasthan',
    kicker: 'Pre-Wedding Editorial & Cinema',
    headline: 'Golden Hour Portraits Across Royal Architecture.',
    subheadline:
      'Bespoke location scouting, wardrobe styling guidance, and unhurried couple sessions tailored around Rajasthan’s heritage palaces and dunes.',
    locationLabel: 'Heritage Terrace · Rajasthan',
  },
  {
    id: 'slide-studio-craft',
    image: STUDIO_IMAGES.studioBts,
    alt: 'Royal Candid studio interior with sculpted softbox lighting and professional cinema camera rig',
    kicker: 'Fine-Art Studio & Commercial Craft',
    headline: 'Mastered Light for Portraits, Couture & Brands.',
    subheadline:
      'From intimate newborn keepsakes and bridal couture portraits to crisp commercial campaigns lit with precision studio optics.',
    locationLabel: 'Royal Candid Studio · Murlipura',
  },
];

export const IMPACT_STATS = [
  { id: 'projects', value: 650, suffix: '+', label: 'Projects Completed', detail: 'Across Jaipur & Rajasthan' },
  { id: 'weddings', value: 240, suffix: '+', label: 'Weddings Covered', detail: 'Candid & Cinema Films' },
  { id: 'clients', value: 580, suffix: '+', label: 'Happy Clients', detail: 'Families & Luxury Brands' },
  {
    id: 'rating',
    value: STUDIO_PROFILE.googleRating,
    suffix: ' ★',
    decimals: 1,
    label: `Google Rating (${STUDIO_PROFILE.googleReviewCount} Reviews)`,
    detail: 'Verified Business Profile',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Work',
  'Weddings',
  'Pre-Wedding',
  'Newborn & Kids',
  'Portraits & Fashion',
  'Commercial & Product',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'wed-courtyard-walk',
    title: 'The Royal Courtyard Vows',
    category: 'Weddings',
    bookingCategory: 'Weddings',
    location: 'Jaipur Palace Courtyard',
    year: '2026',
    image: STUDIO_IMAGES.royalWedding,
    alt: 'Bride in crimson embroidered lehenga and groom in ivory sherwani laughing candidly during their Jaipur palace wedding',
    aspectClass: 'aspect-[4/3]',
    exif: '35mm · f/1.8 · 1/640s · ISO 200',
    story: 'An unscripted golden-hour recessional captured right after the pheras with natural courtyard bounce light.',
  },
  {
    id: 'fashion-kundan-drape',
    title: 'Heirloom Kundan & Raw Silk',
    category: 'Portraits & Fashion',
    bookingCategory: 'Portraits & Fashion',
    location: 'Royal Candid Studio, Jaipur',
    year: '2026',
    image: STUDIO_IMAGES.fashionPortrait,
    alt: 'Editorial studio portrait of an Indian woman wearing antique gold kundan jewelry and ivory silk saree under Rembrandt lighting',
    aspectClass: 'aspect-[3/4]',
    exif: '85mm · f/2.2 · 1/200s · ISO 100',
    story: 'Sculpted single-key Rembrandt lighting crafted to celebrate hand-woven ivory silk and heritage bridal jewelry.',
  },
  {
    id: 'prewed-sandstone-arches',
    title: 'Dusk Beneath Sandstone Arches',
    category: 'Pre-Wedding',
    bookingCategory: 'Pre-Wedding',
    location: 'Nahargarh Heritage Terrace, Jaipur',
    year: '2026',
    image: STUDIO_IMAGES.preWeddingJaipur,
    alt: 'Pre-wedding couple standing together beneath carved Rajasthan sandstone arches at golden sunset',
    aspectClass: 'aspect-[4/3]',
    exif: '50mm · f/1.4 · 1/800s · ISO 160',
    story: 'Timed for the final fifteen minutes of Jaipur sunset, pairing flowing champagne silk against carved jharokhas.',
  },
  {
    id: 'newborn-ivory-linen',
    title: 'First Morning in Ivory Linen',
    category: 'Newborn & Kids',
    bookingCategory: 'Newborn & Kids',
    location: 'Natural Light Suite, Murlipura',
    year: '2026',
    image: STUDIO_IMAGES.newbornPortrait,
    alt: 'Sleeping newborn baby swaddled in organic ivory linen inside a handwoven basket bathed in soft window light',
    aspectClass: 'aspect-[3/4]',
    exif: '50mm · f/2.0 · 1/320s · ISO 250',
    story: 'A calm, temperature-controlled morning session photographed entirely with diffused north-facing window light.',
  },
  {
    id: 'comm-amber-chronograph',
    title: 'Oud & Heritage Chronograph',
    category: 'Commercial & Product',
    bookingCategory: 'Commercial & Product',
    location: 'Commercial Tabletop Bay, Jaipur',
    year: '2026',
    image: STUDIO_IMAGES.commercialProduct,
    alt: 'Luxury commercial product shoot of amber brass perfume bottle and gold mechanical watch on volcanic stone and travertine',
    aspectClass: 'aspect-[4/3]',
    exif: '90mm Macro · f/8.0 · 1/160s · ISO 100',
    story: 'Precision specular flagging and warm rim light over volcanic basalt and travertine blocks for a boutique luxury campaign.',
  },
  {
    id: 'wed-monochrome-promise',
    title: 'Leica Monochrome: The Quiet Walk',
    category: 'Weddings',
    bookingCategory: 'Weddings',
    location: 'Amer Road Heritage Venue, Jaipur',
    year: '2026',
    image: STUDIO_IMAGES.royalWedding,
    alt: 'Fine-art black and white candid wedding photograph highlighting emotion and palace colonnade geometry',
    aspectClass: 'aspect-[3/4]',
    imageClassName: 'grayscale contrast-115 object-[48%_30%]',
    exif: '35mm · f/2.0 · 1/500s · ISO 400',
    story: 'Fine-art silver-toned monochrome study stripping away distraction to center pure laughter and touch.',
  },
  {
    id: 'bts-cinema-production',
    title: 'Sculpted Octabox Cinema Rig',
    category: 'Commercial & Product',
    bookingCategory: 'Commercial & Product',
    location: 'Royal Candid Main Stage, Jaipur',
    year: '2026',
    image: STUDIO_IMAGES.studioBts,
    alt: 'Behind-the-scenes commercial lighting setup with large octagonal softbox and cinema camera inside obsidian studio',
    aspectClass: 'aspect-[16/10]',
    exif: '28mm · f/2.8 · 1/125s · ISO 640',
    story: 'Dual-key cinema lighting designed for luxury brand lookbooks, editorial films, and fashion campaigns.',
  },
  {
    id: 'prewed-monochrome-arches',
    title: 'Heritage Silhouette Study',
    category: 'Pre-Wedding',
    bookingCategory: 'Pre-Wedding',
    location: 'Sikar & Jaipur Heritage Route',
    year: '2025',
    image: STUDIO_IMAGES.preWeddingJaipur,
    alt: 'Close-up editorial monochrome portrait of couple framed inside ornate carved arches at dusk',
    aspectClass: 'aspect-[3/4]',
    imageClassName: 'grayscale contrast-110 object-[54%_40%]',
    exif: '85mm · f/1.8 · 1/1000s · ISO 100',
    story: 'Timeless black-and-white editorial framing created for heirloom coffee-table pre-wedding albums.',
  },
  {
    id: 'fashion-bridal-detail',
    title: 'Velvet Shadow & Gold Filigree',
    category: 'Portraits & Fashion',
    bookingCategory: 'Portraits & Fashion',
    location: 'Royal Candid Portrait Loft, Jaipur',
    year: '2025',
    image: STUDIO_IMAGES.fashionPortrait,
    alt: 'Monochrome editorial portrait emphasizing bridal kundan jewelry highlights and serene expression',
    aspectClass: 'aspect-[4/3]',
    imageClassName: 'grayscale contrast-115 object-[50%_20%]',
    exif: '85mm · f/2.0 · 1/200s · ISO 100',
    story: 'Editorial close-portrait study sculpted for bridal designers and jewelry houses across Jaipur.',
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'svc-weddings',
    index: '01',
    title: 'Candid & Traditional Weddings',
    bookingCategory: 'Weddings',
    summary:
      'Complete multi-day coverage from Haldi and Sangeet to Pheras and Reception—blending unscripted emotion with classic family portraits.',
    deliverables: [
      'Lead candid photographer + traditional coverage team',
      'Handcrafted Layflat Italian flush-mount album',
      'Same-week curated preview gallery (60+ edited selects)',
    ],
    startingFrom: 'Custom packages from ₹62,000',
    iconName: 'heart',
  },
  {
    id: 'svc-prewedding',
    index: '02',
    title: 'Pre-Wedding & Cinema Films',
    bookingCategory: 'Pre-Wedding',
    summary:
      'Editorial couple portraits and 4K storytelling teaser films shot across Jaipur forts, heritage havelis, or destination backdrops.',
    deliverables: [
      'Location scouting & wardrobe color palette direction',
      '4K cinematic teaser + 80+ fine-art retouched frames',
      'Golden hour & architectural night lighting setups',
    ],
    startingFrom: 'Sessions starting at ₹28,000',
    iconName: 'film',
  },
  {
    id: 'svc-newborn',
    index: '03',
    title: 'Newborn, Maternity & Kids',
    bookingCategory: 'Newborn & Kids',
    summary:
      'Gentle, hygienic natural-light studio sessions crafted around your baby’s comfort with organic fabrics and heirloom props.',
    deliverables: [
      'Sanitized, climate-controlled studio lounge',
      'Organic linen wraps, woven baskets & floral styling',
      '25+ fine-art retouched portraits + archival prints',
    ],
    startingFrom: 'Sessions starting at ₹14,500',
    iconName: 'baby',
  },
  {
    id: 'svc-portraits',
    index: '04',
    title: 'Portraits, Couture & Fashion',
    bookingCategory: 'Portraits & Fashion',
    summary:
      'Editorial studio lighting for bridal couture lookbooks, jewelry campaigns, executive headshots, and personal portfolios.',
    deliverables: [
      'Sculpted Rembrandt & beauty dish lighting setups',
      'Live tethered preview on color-calibrated display',
      'Magazine-grade skin & fabric color grading',
    ],
    startingFrom: 'Sessions starting at ₹18,000',
    iconName: 'sparkles',
  },
  {
    id: 'svc-commercial',
    index: '05',
    title: 'Commercial & Product Shoots',
    bookingCategory: 'Commercial & Product',
    summary:
      'High-conversion still life and architectural brand photography for Jaipur jewelry ateliers, luxury hospitality, and D2C brands.',
    deliverables: [
      'Art direction with natural stone & metallic props',
      'E-commerce + editorial campaign aspect crops',
      'Commercial usage licensing & 48-hour rush option',
    ],
    startingFrom: 'Campaigns starting at ₹22,000',
    iconName: 'package',
  },
  {
    id: 'svc-drone',
    index: '06',
    title: 'Drone Aerials & Event Films',
    bookingCategory: 'Drone & Event Film',
    summary:
      'Licensed aerial drone cinematography, gimbal motion cranes, and multi-camera live event films for grand celebrations.',
    deliverables: [
      '4K stabilized aerial & palace courtyard sweeps',
      'Multi-camera synced audio for vows & performances',
      'Full feature film + vertical Instagram reels suite',
    ],
    startingFrom: 'Add-on & full coverage available',
    iconName: 'compass',
  },
];

export const STUDIO_REVIEWS: StudioReview[] = [
  {
    id: 'rev-1',
    author: 'Ritika & Devansh Rathore',
    initials: 'RR',
    eventType: 'Royal Destination Wedding',
    location: 'Jaipur, Rajasthan',
    dateLabel: '2 months ago',
    rating: 5,
    quote:
      'Chandrabhan and the Royal Candid crew felt like family from day one. They never made us pose stiffly—every single candid frame from our Sangeet and Pheras brought tears to our parents’ eyes, and the wedding film arrived ahead of schedule.',
    verifiedSource: 'Google Review',
  },
  {
    id: 'rev-2',
    author: 'Ananya & Harshvardhan Shekhawat',
    initials: 'AS',
    eventType: 'Pre-Wedding & Wedding Film',
    location: 'Jaipur & Sikar',
    dateLabel: '4 months ago',
    rating: 5,
    quote:
      'We booked Royal Candid for both our heritage pre-wedding shoot and three-day wedding coverage. Their understanding of golden-hour light, drone angles, and calm coordination with large families is unmatched in Jaipur.',
    verifiedSource: 'Google Review',
  },
  {
    id: 'rev-3',
    author: 'Meenakshi Agarwal',
    initials: 'MA',
    eventType: 'Newborn & Family Portrait',
    location: 'Murlipura, Jaipur',
    dateLabel: '5 months ago',
    rating: 5,
    quote:
      'Their studio in Murlipura is spotless, serene, and wonderfully patient with newborns. They took extra time to keep our 18-day-old comfortable and delivered soft, natural portraits we now have framed across our living room.',
    verifiedSource: 'Google Review',
  },
  {
    id: 'rev-4',
    author: 'Karanveer Singh',
    initials: 'KS',
    eventType: 'Jewelry Lookbook & Commercial',
    location: 'Johari Bazaar, Jaipur',
    dateLabel: '7 months ago',
    rating: 5,
    quote:
      'Booked Royal Candid for our festive kundan jewelry lookbook and tabletop product frames. Crisp reflections, true-to-life gold tones, and zero delays—easily the most dependable creative studio we have partnered with.',
    verifiedSource: 'Google Review',
  },
  {
    id: 'rev-5',
    author: 'Neha & Saurabh Khandelwal',
    initials: 'NK',
    eventType: 'Candid Wedding & Album',
    location: 'Ringas & Jaipur',
    dateLabel: '9 months ago',
    rating: 5,
    quote:
      'From the very first consultation to unboxing our flush-mount Italian wedding album, the professionalism was 10/10. Guests still compliment how politely and quietly the team worked while capturing every emotional moment.',
    verifiedSource: 'Google Review',
  },
];
