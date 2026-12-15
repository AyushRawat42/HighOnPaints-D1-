export type ProductCategory =
  | 'Shoes'
  | 'Dupattas'
  | 'Bags & Cases'
  | 'Apparel'
  | 'Kids';

export interface MediaCrop {
  /** Normalized vertical start (0..1) of the clean artwork inside a 717x1600 screenshot */
  yMin: number;
  /** Normalized vertical end (0..1) of the clean artwork inside a 717x1600 screenshot */
  yMax: number;
}

export interface ProductMedia {
  src: string;
  alt: string;
  crop?: MediaCrop;
  objectPosition?: string;
}

export interface Product {
  slug: string;
  title: string;
  category: ProductCategory;
  price: number;
  tag: 'WATERPROOF' | 'CUSTOMISABLE' | 'BESTSELLER';
  shortDescription: string;
  description: string;
  sizes: string[];
  leadTime: string;
  featured?: boolean;
  images: ProductMedia[];
  craftNotes: {
    durability: string;
    care: string;
    shipping: string;
  };
}

export const CATEGORIES: {
  id: 'All' | ProductCategory;
  label: string;
}[] = [
  { id: 'All', label: 'All' },
  { id: 'Shoes', label: 'Shoes' },
  { id: 'Dupattas', label: 'Dupattas' },
  { id: 'Bags & Cases', label: 'Bags & Cases' },
  { id: 'Apparel', label: 'Apparel' },
  { id: 'Kids', label: 'Kids' },
];

export const STUDIO_IMAGES = {
  heroEditorial: '/images/hero-editorial-model.jpg',
  artisanalDupatta: '/images/artisanal-dupatta.jpg',
  bagsAndCases: '/images/handpainted-bags-cases.jpg',
  atelierTeam: '/images/gunakshi-studio.jpg',
  brushworkDetail: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.11_PM__2__12b9e234.jpeg',
    alt: 'Close-up hand-painted botanical brushstroke detail on white leather sneaker',
    crop: { yMin: 0.45, yMax: 0.78 },
  },
} as const;

export const PRODUCTS: Product[] = [
  {
    slug: 'blossom-all-around-sneakers',
    title: 'Blossom All Around Sneakers',
    category: 'Shoes',
    price: 4499,
    tag: 'BESTSELLER',
    featured: true,
    shortDescription:
      'Delicate crimson hibiscus lilies and gold-outlined botanical stems hand-painted onto crisp platform sneakers.',
    description:
      'Hand-painted layer by layer in our Pitampura studio using flexible leather acrylics and double-coated with matte waterproof sealant. Each pair celebrates delicate Indian botanical brushwork designed to stand out with denim, kurtas, or wedding sangeet fits.',
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9'],
    leadTime: '7–10 days',
    images: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.12_PM_5ecbe9cf.jpeg',
        alt: 'Blossom All Around hand-painted pink floral white platform sneakers pair',
        crop: { yMin: 0.28, yMax: 0.80 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.11_PM__2__12b9e234.jpeg',
        alt: 'Blossom All Around sneaker side profile beside botanical plant',
        crop: { yMin: 0.28, yMax: 0.80 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.10_PM__2__c56ec600.jpeg',
        alt: 'Botanical brushstroke detail on white leather sneakers',
        crop: { yMin: 0.20, yMax: 0.71 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.10_PM_474b5a34.jpeg',
        alt: 'Studio angle of hand-painted floral footwear',
        crop: { yMin: 0.20, yMax: 0.71 },
      },
    ],
    craftNotes: {
      durability:
        'Painted with flexible Angelus-grade leather pigments and heat-set with two coats of matte UV & waterproof acrylic finisher. Crack-resistant, crease-tolerant, and rain-ready.',
      care: 'Wipe gently with a damp microfiber cloth and mild soap. Avoid harsh chemical cleaners, bleach, or stiff bristle scrubbing directly over the artwork.',
      shipping:
        'Hand-painted to order in Pitampura, New Delhi. Dispatched within 7–10 business days via tracked pan-India and international courier.',
    },
  },
  {
    slug: 'tropical-forest-wild-sneakers',
    title: 'Tropical Forest Wild Sneakers',
    category: 'Shoes',
    price: 5299,
    tag: 'WATERPROOF',
    featured: true,
    shortDescription:
      'Diving turquoise kingfisher, snow leopard, hibiscus blooms, and morpho butterfly wrapped across both shoes.',
    description:
      'A lush wearable canvas inspired by Indian rainforest canopies. One shoe features a diving kingfisher and songbirds while the companion shoe reveals a hidden snow leopard framed by birds-of-paradise and hibiscus petals.',
    sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    leadTime: '8–10 days',
    images: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.10_PM_474b5a34.jpeg',
        alt: 'Tropical Forest sneakers featuring hand-painted leopard and kingfisher',
        crop: { yMin: 0.20, yMax: 0.71 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.10_PM__1__b67a5058.jpeg',
        alt: 'Hand-painted turquoise kingfisher and blue songbirds on white sneakers',
        crop: { yMin: 0.20, yMax: 0.71 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.10_PM__2__c56ec600.jpeg',
        alt: 'Snow leopard and vibrant tropical hibiscus butterfly hand-painted sneaker detail',
        crop: { yMin: 0.20, yMax: 0.71 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.12_PM_5ecbe9cf.jpeg',
        alt: 'Companion botanical sneaker finish reference',
        crop: { yMin: 0.28, yMax: 0.80 },
      },
    ],
    craftNotes: {
      durability:
        'Multi-layered waterproof leather acrylics sealed against monsoon splashes and everyday street wear.',
      care: 'Clean with soft damp cloth. Stuff with tissue paper after wear to preserve the painted vamp structure.',
      shipping:
        'Made to order in 8–10 business days. Includes studio care card and spare cotton laces.',
    },
  },
  {
    slug: 'vintage-pop-art-retro-sneakers',
    title: 'Vintage Pop Art Retro Sneakers',
    category: 'Shoes',
    price: 5499,
    tag: 'BESTSELLER',
    featured: true,
    shortDescription:
      'Comic-strip bursts, retro portraits, Vespa scooters, and bubblegum pop illustrations with grape laces.',
    description:
      'Bold 360-degree storytelling on every panel—from heart-sunglasses pop portraits on the toe-boxes to comic callouts ("BOOM!", "BE FREE", "HELLO QUEEN??") wrapping the heels and quarters. Finished with crisp ink linework and vibrant satin varnish.',
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9'],
    leadTime: '8–10 days',
    images: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.13_PM__2__043002a1.jpeg',
        alt: 'Vintage Pop Art hand-painted sneakers top view with retro portraits and purple laces',
        crop: { yMin: 0.27, yMax: 0.58 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.14_PM__1__617bf019.jpeg',
        alt: 'Vintage Pop Art sneakers side view with Hello Queen and classic car artwork',
        crop: { yMin: 0.27, yMax: 0.58 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.14_PM__2__bd486d74.jpeg',
        alt: 'Vintage Pop Art sneakers heel artwork reading Boom and Smack',
        crop: { yMin: 0.27, yMax: 0.58 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.14_PM_72087703.jpeg',
        alt: 'Vintage Pop Art sneakers inner side view with Be Free and retro scooter',
        crop: { yMin: 0.27, yMax: 0.58 },
      },
    ],
    craftNotes: {
      durability:
        'Full-panel coverage primed with adhesion promoter and sealed with anti-scuff satin topcoat.',
      care: 'Wipe clean with lukewarm water. Do not machine wash or tumble dry.',
      shipping:
        'Ships in 8–10 days in custom protective dust bags from New Delhi.',
    },
  },
  {
    slug: 'crimson-flame-samurai-hightops',
    title: 'Crimson Flame Samurai High-Tops',
    category: 'Shoes',
    price: 6499,
    tag: 'CUSTOMISABLE',
    featured: true,
    shortDescription:
      'High-impact anime flame brushwork, torii silhouette, crimson sun, and matching scarlet laces.',
    description:
      'Some pieces don’t need a spotlight—they are meant to be in it. Hand-painted across full high-top silhouettes with fiery crimson, molten gold, and jet-black ink strokes inspired by anime swordsmanship.',
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    leadTime: '9–12 days',
    images: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.08_PM_b2dcbb8a.jpeg',
        alt: 'Crimson Flame Samurai high-top sneakers side profile with torii gate and anime artwork',
        crop: { yMin: 0.14, yMax: 0.65 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.08_PM__1__f3959a24.jpeg',
        alt: 'Crimson Flame Samurai high-top sneakers front lace and toebox flame detail',
        crop: { yMin: 0.14, yMax: 0.65 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.14_PM__1__617bf019.jpeg',
        alt: 'Studio custom sneaker brushwork craftsmanship detail',
        crop: { yMin: 0.27, yMax: 0.58 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.10_PM_474b5a34.jpeg',
        alt: 'Waterproof finish studio reference',
        crop: { yMin: 0.20, yMax: 0.71 },
      },
    ],
    craftNotes: {
      durability:
        'Triple-layered leather acrylic paint with waterproof flexible finisher designed for high-top ankle flexion.',
      care: 'Spot clean with damp soft cloth. Remove scarlet laces separately to hand-wash if needed.',
      shipping:
        'Intricate multi-panel artwork requires 9–12 days studio turnaround before express shipping.',
    },
  },
  {
    slug: 'lotus-folk-bird-chanderi-dupatta',
    title: 'Lotus & Folk Bird Chanderi Dupatta',
    category: 'Dupattas',
    price: 5899,
    tag: 'CUSTOMISABLE',
    shortDescription:
      'Feather-light ivory Chanderi silk organza hand-painted with tangerine lotuses, marigolds, and folk birds.',
    description:
      'Draped in contemporary Indian craft, this 2.5-metre ivory Chanderi organza dupatta features hand-brushed floral borders, folk paradise birds, and hand-tied silk tassels. Soft, breathable, and permanently heat-cured so pigments stay supple on the weave.',
    sizes: ['2.5m Standard', '2.75m Bridal'],
    leadTime: '7–10 days',
    images: [
      {
        src: STUDIO_IMAGES.artisanalDupatta,
        alt: 'Hand-painted ivory Chanderi silk organza dupatta with tangerine lotuses and folk birds',
      },
      {
        src: STUDIO_IMAGES.heroEditorial,
        alt: 'Editorial drape of hand-painted artisanal dupatta styled with floral sneakers',
        objectPosition: '50% 25%',
      },
      {
        src: STUDIO_IMAGES.atelierTeam,
        alt: 'Artisans hand-painting silk fabric at the New Delhi studio',
      },
      {
        src: STUDIO_IMAGES.bagsAndCases,
        alt: 'Matching hand-painted lotus motif colorway',
      },
    ],
    craftNotes: {
      durability:
        'Painted with permanent non-stiffening fabric pigments cured under controlled steam and heat for lasting colorfastness.',
      care: 'Dry clean recommended, or gentle cold hand-wash inside out with mild liquid detergent. Steam iron on reverse side.',
      shipping:
        'Folded in acid-free butter paper inside our signature keepsake box. Dispatches in 7–10 business days.',
    },
  },
  {
    slug: 'marigold-atelier-tote-and-case',
    title: 'Marigold Lotus Tote & Evil-Eye Case',
    category: 'Bags & Cases',
    price: 3299,
    tag: 'WATERPROOF',
    shortDescription:
      'Structured heavy cotton canvas tote paired with a custom hand-painted evil-eye & botanical phone case.',
    description:
      'Everyday carry transformed into portable studio art. Our structured ivory canvas tote features vachetta-tone handles and vibrant hand-painted Indian lotuses and folk songbirds, paired with a scratch-sealed evil-eye phone case tailored to your device.',
    sizes: ['Tote Only', 'Phone Case Only', 'Tote + Case Set'],
    leadTime: '5–7 days',
    images: [
      {
        src: STUDIO_IMAGES.bagsAndCases,
        alt: 'Hand-painted cream canvas tote bag and evil-eye botanical smartphone case on stone',
      },
      {
        src: STUDIO_IMAGES.artisanalDupatta,
        alt: 'Matching lotus botanical color palette reference',
      },
      {
        src: STUDIO_IMAGES.atelierTeam,
        alt: 'Hand-painted craftsmanship at High on Paints studio',
      },
      {
        src: STUDIO_IMAGES.heroEditorial,
        alt: 'Modern Indian Pop-Editorial styling',
        objectPosition: '50% 25%',
      },
    ],
    craftNotes: {
      durability:
        'Canvas tote is sealed with flexible textile water-repellent coat; phone cases receive a crystal-clear anti-yellowing resin gloss seal.',
      care: 'Spot-clean canvas with mild soap and cold water; wipe phone case clean with a soft cloth.',
      shipping:
        'Ready to ship within 5–7 business days. Specify phone model in custom initials/notes field.',
    },
  },
  {
    slug: 'fuchsia-hummingbird-linen-shirt',
    title: 'Fuchsia Hummingbird Linen Shirt',
    category: 'Apparel',
    price: 3699,
    tag: 'CUSTOMISABLE',
    shortDescription:
      'Breathable ivory mandarin-collar linen shirt with hovering hummingbird, cascading fuchsia blossoms, and monogram.',
    description:
      'Tailored from airy pure white linen and hand-painted across both front shoulder and back panel with trailing fuchsia flowers and an emerald hummingbird. Includes complimentary bespoke monogramming on the chest pocket zone—a favorite for festive gifting.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    leadTime: '7–9 days',
    images: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM__1__70a9eeb7.jpeg',
        alt: 'Hand-painted white linen shirt front with hummingbird, purple fuchsia flowers, and R monogram',
        crop: { yMin: 0.35, yMax: 0.89 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM__2__28083faa.jpeg',
        alt: 'Hand-painted white linen shirt back with cascading purple and pink fuchsia botanical vines',
        crop: { yMin: 0.30, yMax: 0.84 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM_aa79184c.jpeg',
        alt: 'Companion botanical hand-painted linen finish',
        crop: { yMin: 0.35, yMax: 0.89 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM__3__3c0f5fdb.jpeg',
        alt: 'Artisanal shirt brushwork studio series',
        crop: { yMin: 0.30, yMax: 0.84 },
      },
    ],
    craftNotes: {
      durability:
        'Soft-hand textile acrylics bonded into the linen fibers so the artwork moves naturally without cracking or peeling.',
      care: 'Gentle cold hand-wash inside out using mild detergent. Shade dry and iron on reverse side.',
      shipping:
        'Custom painted with your chosen initial in 7–9 business days.',
    },
  },
  {
    slug: 'paradise-folk-bird-shirt',
    title: 'Paradise Folk Bird Back-Art Shirt',
    category: 'Apparel',
    price: 3899,
    tag: 'BESTSELLER',
    shortDescription:
      'Crisp collared white cotton-linen shirt featuring a jewel-toned folk paradise bird sweeping across the back.',
    description:
      'Statement back-panel painting rendered in cobalt, magenta, marigold, and emerald. Inspired by folk ornamental plumage, every feather curl is painted freehand by Gunakshi & team.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    leadTime: '7–9 days',
    images: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM__3__3c0f5fdb.jpeg',
        alt: 'Hand-painted white collared shirt back with colorful folk paradise bird and floral vines',
        crop: { yMin: 0.30, yMax: 0.84 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM__1__70a9eeb7.jpeg',
        alt: 'Front monogram option for hand-painted linen shirts',
        crop: { yMin: 0.35, yMax: 0.89 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM__2__28083faa.jpeg',
        alt: 'Botanical sleeve and back brushwork detail',
        crop: { yMin: 0.30, yMax: 0.84 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM_aa79184c.jpeg',
        alt: 'Linen weave and permanent fabric pigment texture',
        crop: { yMin: 0.35, yMax: 0.89 },
      },
    ],
    craftNotes: {
      durability:
        'Wash-fast, heat-fixed textile pigments that retain jewel saturation through gentle wear.',
      care: 'Cold hand wash separately, do not wring painted area, press inside out.',
      shipping: 'Hand-painted to order in 7–9 business days.',
    },
  },
  {
    slug: 'meadow-lotus-linen-shirt',
    title: 'Meadow Lotus Botanical Linen Shirt',
    category: 'Apparel',
    price: 3499,
    tag: 'CUSTOMISABLE',
    shortDescription:
      'Minimalist tall-stem lotuses in vermilion, indigo, and rose blooming across the lower back of ivory linen.',
    description:
      'Effortless resort wear meets fine botanical inkwork. Slender olive stems rise from the curved hem into vibrant coral, cobalt, and crimson lotus buds.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    leadTime: '6–8 days',
    images: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM_aa79184c.jpeg',
        alt: 'Hand-painted white linen shirt back with coral, blue, and pink lotus flowers on slender stems',
        crop: { yMin: 0.35, yMax: 0.89 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM__2__28083faa.jpeg',
        alt: 'Botanical brushstroke linen detail',
        crop: { yMin: 0.30, yMax: 0.84 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM__1__70a9eeb7.jpeg',
        alt: 'Optional front monogram placement',
        crop: { yMin: 0.35, yMax: 0.89 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.09_PM__3__3c0f5fdb.jpeg',
        alt: 'Hand-painted apparel collection detail',
        crop: { yMin: 0.30, yMax: 0.84 },
      },
    ],
    craftNotes: {
      durability:
        'Permanent water-based fabric paints cured for softness and wash resilience.',
      care: 'Gentle cold wash inside out, dry flat in shade, iron on reverse.',
      shipping: 'Ships within 6–8 business days from New Delhi.',
    },
  },
  {
    slug: 'kachow-95-kids-racing-sneakers',
    title: 'Ka-Chow #95 Kids Racing Sneakers',
    category: 'Kids',
    price: 3499,
    tag: 'WATERPROOF',
    shortDescription:
      'Comic-outlined Lightning #95 racing flames, checkered flags, and bold speed typography for little racers.',
    description:
      'Every kid deserves shoes that spark imagination. Hand-painted in playful 2D comic outlines with fiery #95 decals, checkered toe boxes, and kid-tough waterproof sealing built for playground sprints.',
    sizes: ['Kids UK 8', 'Kids UK 10', 'Kids UK 12', 'Kids UK 1', 'Kids UK 3'],
    leadTime: '7–9 days',
    images: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.11_PM_d362c225.jpeg',
        alt: 'Kids Lightning McQueen 95 hand-painted white racing sneakers side profile',
        crop: { yMin: 0.28, yMax: 0.69 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.11_PM__1__33e8c305.jpeg',
        alt: 'Kids Lightning McQueen hand-painted sneakers showing flame 95 and race car eyes',
        crop: { yMin: 0.28, yMax: 0.69 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.12_PM__1__1f4cc0b3.jpeg',
        alt: 'Kids custom sneaker series',
        crop: { yMin: 0.32, yMax: 0.73 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.13_PM_bc9dd4c0.jpeg',
        alt: 'Kids hand-painted custom collection',
        crop: { yMin: 0.32, yMax: 0.73 },
      },
    ],
    craftNotes: {
      durability:
        'Extra-tough flexible scuff shield and waterproof sealant formulated for active kids.',
      care: 'Wipe mud or dust away with a damp cloth and mild soap.',
      shipping:
        'Add your child’s name or age number in the custom field. Dispatches in 7–9 days.',
    },
  },
  {
    slug: 'rainbow-unicorn-kids-sneakers',
    title: 'Rainbow Unicorn Cloud Kids Sneakers',
    category: 'Kids',
    price: 3199,
    tag: 'BESTSELLER',
    shortDescription:
      'Sweet hand-painted pastel unicorns on the toe-caps with fluffy blue clouds painted across easy velcro straps.',
    description:
      'Sweet enough to wear, magical enough to steal hearts. Crafted on comfy cushioned kids’ velcro sneakers with rainbow-maned unicorns, twinkling stars, and sky-blue cloud straps.',
    sizes: ['Kids UK 6', 'Kids UK 8', 'Kids UK 10', 'Kids UK 12', 'Kids UK 1'],
    leadTime: '7–9 days',
    images: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.12_PM__1__1f4cc0b3.jpeg',
        alt: 'Kids Rainbow Unicorn hand-painted velcro sneakers with blue cloud straps',
        crop: { yMin: 0.32, yMax: 0.73 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.11_PM_d362c225.jpeg',
        alt: 'Kids custom sneaker studio finish',
        crop: { yMin: 0.28, yMax: 0.69 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.12_PM_5ecbe9cf.jpeg',
        alt: 'Waterproof acrylic finish detail',
        crop: { yMin: 0.28, yMax: 0.80 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.13_PM_bc9dd4c0.jpeg',
        alt: 'Kids custom wardrobe pairing',
        crop: { yMin: 0.32, yMax: 0.73 },
      },
    ],
    craftNotes: {
      durability:
        'Non-toxic, child-safe leather paints sealed with waterproof scratch-resistant matte varnish.',
      care: 'Simply wipe with a damp cloth after playdates.',
      shipping:
        'Custom painted in 7–9 business days with complimentary name personalization.',
    },
  },
  {
    slug: 'little-space-rider-kids-denim',
    title: 'Little Space Rider Hand-Painted Denim',
    category: 'Kids',
    price: 2999,
    tag: 'CUSTOMISABLE',
    shortDescription:
      'Relaxed-fit washed denim featuring a starry nebula galaxy and astronaut cruising in a lilac convertible.',
    description:
      'Made for little space riders who break the rules one step at a time. Deep indigo galaxy splatters, golden stars, Saturn rings, and a joyful astronaut cruising across both trouser legs.',
    sizes: ['3–4 Yrs', '5–6 Yrs', '7–8 Yrs', '9–10 Yrs', '11–12 Yrs'],
    leadTime: '7–9 days',
    images: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.13_PM_bc9dd4c0.jpeg',
        alt: 'Kids Little Space Rider hand-painted denim jeans full length view',
        crop: { yMin: 0.32, yMax: 0.73 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.12_PM__2__07697d2f.jpeg',
        alt: 'Close-up of hand-painted astronaut driving lilac convertible on kids jeans',
        crop: { yMin: 0.32, yMax: 0.73 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.13_PM__1__43a90ff8.jpeg',
        alt: 'Mid-shot of galaxy star brushwork across denim legs',
        crop: { yMin: 0.32, yMax: 0.73 },
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_2.22.11_PM_d362c225.jpeg',
        alt: 'Pairing idea with hand-painted kids sneakers',
        crop: { yMin: 0.28, yMax: 0.69 },
      },
    ],
    craftNotes: {
      durability:
        'Heat-cured denim fabric paints designed to stay vibrant and flexible through everyday adventures.',
      care: 'Turn inside out, cold gentle wash with mild detergent, air dry in shade.',
      shipping:
        'Hand-painted to order in 7–9 business days from our New Delhi studio.',
    },
  },
];

export const INSTAGRAM_FEED: {
  id: string;
  caption: string;
  productSlug: string;
  media: ProductMedia;
}[] = [
  {
    id: 'ig-1',
    caption: 'IT FEELS LIKE BLOSSOM ALL AROUND',
    productSlug: 'blossom-all-around-sneakers',
    media: PRODUCTS[0].images[0],
  },
  {
    id: 'ig-2',
    caption: 'Tropical forest which completes your look',
    productSlug: 'tropical-forest-wild-sneakers',
    media: PRODUCTS[1].images[0],
  },
  {
    id: 'ig-3',
    caption: 'Pop art with vintage feel',
    productSlug: 'vintage-pop-art-retro-sneakers',
    media: PRODUCTS[2].images[0],
  },
  {
    id: 'ig-4',
    caption: 'Hand painted shirts for gifting',
    productSlug: 'paradise-folk-bird-shirt',
    media: PRODUCTS[7].images[0],
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
