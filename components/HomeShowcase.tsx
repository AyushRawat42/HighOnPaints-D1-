'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, Instagram } from 'lucide-react';
import {
  DualCircularStampBadge,
  FourPetalFolkMotif,
  LoopingArrowDoodle,
  LotusArchWatermark,
  ScallopedTangerineBadge,
  StarburstWordDivider,
  ZigZagInkDoodle,
} from '@/components/BrandMotifs';
import { ArtworkImage } from '@/components/ArtworkImage';
import { ProductCard } from '@/components/ProductCard';
import {
  INSTAGRAM_FEED,
  PRODUCTS,
  STUDIO_IMAGES,
} from '@/lib/catalog';

const CATEGORY_CARDS = [
  {
    title: 'Hand-Painted Shoes',
    subtitle: 'Adults & Kids · Waterproof Sealed',
    href: '/shop?category=Shoes',
    bgClass: 'bg-[#FBC39C]/50',
    image: PRODUCTS[0].images[0],
  },
  {
    title: 'Artisanal Dupattas',
    subtitle: 'Chanderi Silk & Organza · Botanicals',
    href: '/shop?category=Dupattas',
    bgClass: 'bg-[#F2E2CE]',
    image: {
      src: STUDIO_IMAGES.artisanalDupatta,
      alt: 'Hand-painted ivory Chanderi silk organza dupatta with lotuses and folk birds',
    },
  },
  {
    title: 'Bags & Cases',
    subtitle: 'Canvas Totes & Evil-Eye Phone Cases',
    href: '/shop?category=Bags%20%26%20Cases',
    bgClass: 'bg-[#FF7A38]/20',
    image: {
      src: STUDIO_IMAGES.bagsAndCases,
      alt: 'Hand-painted cream canvas tote bag and evil-eye botanical phone case',
    },
  },
];

export function HomeShowcase() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const customKidsShoes = PRODUCTS.find(
    (p) => p.slug === 'kachow-95-kids-racing-sneakers'
  )!;
  const customShirt = PRODUCTS.find(
    (p) => p.slug === 'fuchsia-hummingbird-linen-shirt'
  )!;
  const customDenim = PRODUCTS.find(
    (p) => p.slug === 'little-space-rider-kids-denim'
  )!;

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      {/* 1. HERO SECTION — Exact Modern Indian Pop-Editorial Reference Layout */}
      <section className="relative pt-6 pb-16 sm:pt-10 lg:pb-20">
        {/* Top Full-Width Massive Uppercase Headline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <h1 className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[#111111] flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:flex-nowrap sm:gap-x-5 text-[42px] sm:text-[58px] md:text-[72px] lg:text-[88px] xl:text-[100px]">
            <span>HANDPAINTED</span>
            <StarburstWordDivider size="lg" variant="dark" />
            <span>MODERN</span>
          </h1>
        </motion.div>

        {/* Desktop 3-Column Editorial Hero Composition / Clean Mobile Stack */}
        <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:mt-4 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* LEFT COLUMN (Desktop Left / Mobile Order 3) */}
          <div className="order-3 flex flex-col justify-between gap-8 lg:order-1 lg:col-span-4 lg:py-4">
            {/* Upper-Left Wide-Tracked Subhead */}
            <div className="hidden lg:block">
              <p className="text-[14px] font-medium uppercase tracking-[0.18em] leading-[1.65] text-[#111111]">
                CUSTOM ARTISANAL
                <br />
                SHOES, DUPATTAS &amp; BAGS
              </p>
            </div>

            {/* Scalloped Orange Badge + 100% Handmade Callout */}
            <div className="flex items-start gap-4">
              <ScallopedTangerineBadge label="100%" />
              <div className="space-y-1">
                <p className="font-display text-2xl font-extrabold uppercase tracking-[-0.02em] leading-none text-[#111111]">
                  100% HANDMADE
                </p>
                <p className="max-w-[210px] text-sm leading-snug text-[#3F3B37]">
                  Waterproof &amp; Durable Painted Collections
                </p>
              </div>
            </div>

            {/* Dual Circular Stamp Badge + Bottom-Left Ink Zig-Zag Doodle */}
            <div className="flex items-end justify-between gap-4 pt-2 lg:flex-col lg:items-start lg:gap-8">
              <DualCircularStampBadge />
              <ZigZagInkDoodle className="text-[#111111]" />
            </div>
          </div>

          {/* CENTERPIECE ARCH VISUAL (Desktop Center / Mobile Order 1) */}
          <div className="order-1 lg:order-2 lg:col-span-4 flex flex-col items-center">
            {/* Mobile Subhead above Arch */}
            <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.18em] text-[#3F3B37] lg:hidden">
              CUSTOM ARTISANAL · SHOES, DUPATTAS &amp; BAGS
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[430px] aspect-[3/4] overflow-hidden rounded-t-[48px] rounded-b-[16px]"
            >
              {/* Soft edge blending keeps the studio editorial subject & tangerine arch seamless on #FDF6EC */}
              <Image
                src={STUDIO_IMAGES.heroEditorial}
                alt="Editorial portrait of model draping a hand-painted floral silk dupatta and holding hand-painted floral white sneakers in front of a tangerine lotus arch"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 430px"
                referrerPolicy="no-referrer"
                className="object-cover object-top"
              />
              {/* Subtle warm cream edge feather so the portrait integrates directly with the page canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  boxShadow:
                    'inset 0 18px 24px -8px #FDF6EC, inset 18px 0 24px -10px #FDF6EC, inset -18px 0 24px -10px #FDF6EC, inset 0 -16px 20px -10px #FDF6EC',
                }}
              />
            </motion.div>
          </div>

          {/* RIGHT COLUMN (Desktop Right / Mobile Order 2) */}
          <div className="order-2 flex flex-col justify-between gap-7 lg:order-3 lg:col-span-4 lg:py-8 lg:pl-6">
            {/* 4-Petal Folk Motif + Hand-Drawn Looping Arrow pointing down to CTA */}
            <div className="hidden lg:flex items-center justify-between pr-4 pt-6">
              <FourPetalFolkMotif className="h-16 w-16" />
              <LoopingArrowDoodle className="h-16 w-20 translate-y-3" />
            </div>

            {/* Outlined Pill CTA Button + Editorial Blurb */}
            <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-3 rounded-full border-[1.5px] border-[#111111] bg-transparent px-8 py-4 text-sm font-bold tracking-[0.02em] text-[#111111] transition-colors duration-200 ease-out hover:bg-[#111111] hover:text-[#FDF6EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF6EC] whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <p className="max-w-[330px] text-[15px] leading-[1.65] text-[#3F3B37]">
                Hand-painted shoes, dupattas, and bags crafted by Gunakshi &amp;
                team. From botanical sneakers to vibrant folk-art cases,
                discover wearable art made just for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY SHOWCASE — 3-Column Rounded Arch Grid */}
      <section className="py-14 sm:py-16 border-t border-[#E8DDD0]">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#78716C]">
              CURATED WEARABLE CANVASES
            </p>
            <h2 className="mt-2 font-display text-[32px] sm:text-[44px] lg:text-[52px] font-extrabold uppercase tracking-[-0.03em] leading-[1.05] text-[#111111] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>SHOP</span>
              <StarburstWordDivider size="md" variant="dark" />
              <span>CATEGORIES</span>
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#111111] underline-offset-4 hover:text-[#FF7A38] hover:underline whitespace-nowrap"
          >
            <span>View All 12 Pieces</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className={`group flex flex-col justify-between overflow-hidden rounded-t-[32px] rounded-b-[12px] p-5 sm:p-6 transition-transform duration-200 ease-out hover:-translate-y-1 ${cat.bgClass}`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[24px] rounded-b-[10px] bg-[#FFFFFF]">
                <ArtworkImage
                  src={cat.image.src}
                  alt={cat.image.alt}
                  crop={'crop' in cat.image ? cat.image.crop : undefined}
                  aspectRatioValue={1.25}
                  sizes="(max-width: 768px) 92vw, 32vw"
                  imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-5 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#111111]">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#3F3B37]">
                    {cat.subtitle}
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#111111] text-[#111111] transition-colors duration-200 group-hover:bg-[#111111] group-hover:text-[#FDF6EC]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED CREATIONS — 4-Column Editorial Grid */}
      <section className="py-14 sm:py-16 border-t border-[#E8DDD0]">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#78716C]">
              FRESH FROM OUR NEW DELHI STUDIO
            </p>
            <h2 className="mt-2 font-display text-[32px] sm:text-[44px] lg:text-[52px] font-extrabold uppercase tracking-[-0.03em] leading-[1.05] text-[#111111] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>FEATURED</span>
              <StarburstWordDivider size="md" variant="tangerine" />
              <span>CREATIONS</span>
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-[#FDF6EC] whitespace-nowrap"
          >
            <span>Shop Collection</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* 4. CUSTOM ORDERS SPOTLIGHT — Bold #FF7A38 Editorial Split Banner */}
      <section className="py-10 sm:py-14">
        <div className="relative overflow-hidden rounded-[32px] bg-[#FF7A38] px-6 py-10 text-[#FDF6EC] sm:px-10 sm:py-14 lg:px-14">
          <LotusArchWatermark className="absolute -bottom-8 -left-10 h-72 w-96 opacity-15" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FDF6EC]/90">
                BESPOKE COMMISSIONS · ADULTS &amp; KIDS
              </p>
              <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold uppercase tracking-[-0.03em] leading-[1.02] text-[#FDF6EC] flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>YOUR IDEA</span>
                <StarburstWordDivider size="md" variant="cream" />
                <span>OUR BRUSH</span>
              </h2>
              <p className="max-w-lg text-[16px] leading-[1.65] text-[#FDF6EC]/95">
                Have a child&apos;s favorite cartoon, a wedding palette, a pet
                portrait, or initials for a festive linen shirt? Share your
                theme or reference photo and Gunakshi &amp; team will paint a
                one-of-one wearable heirloom.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/custom-orders"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#111111] px-7 py-4 text-sm font-bold text-[#FDF6EC] transition-colors duration-200 hover:bg-[#FDF6EC] hover:text-[#111111] whitespace-nowrap"
                >
                  <span>Start a Custom Order</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FDF6EC]/90">
                  7–10 Days Turnaround · Pan-India Delivery
                </span>
              </div>
            </div>

            {/* Editorial Arch Collage of Real Custom Kids Sneakers, Monogrammed Shirt & Space Denim */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 items-end">
                <Link
                  href={`/product/${customShirt.slug}`}
                  className="col-span-6 group block overflow-hidden rounded-t-[28px] rounded-b-[12px] border-2 border-[#FDF6EC]/80 bg-[#FDF6EC] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-[4/5] w-full">
                    <ArtworkImage
                      src={customShirt.images[0].src}
                      alt={customShirt.images[0].alt}
                      crop={customShirt.images[0].crop}
                      aspectRatioValue={1.25}
                      sizes="(max-width: 1024px) 45vw, 24vw"
                    />
                  </div>
                </Link>
                <div className="col-span-6 flex flex-col gap-4">
                  <Link
                    href={`/product/${customKidsShoes.slug}`}
                    className="group block overflow-hidden rounded-[20px] border-2 border-[#FDF6EC]/80 bg-[#FDF6EC] transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] w-full">
                      <ArtworkImage
                        src={customKidsShoes.images[0].src}
                        alt={customKidsShoes.images[0].alt}
                        crop={customKidsShoes.images[0].crop}
                        aspectRatioValue={0.75}
                        sizes="(max-width: 1024px) 45vw, 24vw"
                      />
                    </div>
                  </Link>
                  <Link
                    href={`/product/${customDenim.slug}`}
                    className="group block overflow-hidden rounded-[20px] border-2 border-[#FDF6EC]/80 bg-[#FDF6EC] transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] w-full">
                      <ArtworkImage
                        src={customDenim.images[0].src}
                        alt={customDenim.images[0].alt}
                        crop={customDenim.images[0].crop}
                        aspectRatioValue={0.75}
                        sizes="(max-width: 1024px) 45vw, 24vw"
                      />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INSTAGRAM STUDIO GALLERY (@high.on.paints) */}
      <section className="pt-12 pb-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#78716C]">
              <Instagram className="h-3.5 w-3.5 text-[#FF7A38]" />
              <span>STUDIO DIARY · @HIGH.ON.PAINTS</span>
            </div>
            <h2 className="font-display text-[32px] sm:text-[42px] font-extrabold uppercase tracking-[-0.03em] leading-[1.05] text-[#111111]">
              PAINTED IN PITAMPURA
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <ZigZagInkDoodle className="hidden sm:block h-7 w-16" />
            <a
              href="https://instagram.com/high.on.paints"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-[#FDF6EC] whitespace-nowrap"
            >
              <span>Follow @high.on.paints</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {INSTAGRAM_FEED.map((post) => (
            <Link
              key={post.id}
              href={`/product/${post.productSlug}`}
              className="group relative aspect-square overflow-hidden rounded-[20px] border border-[#E8DDD0] bg-[#FFFFFF]"
            >
              <ArtworkImage
                src={post.media.src}
                alt={post.media.alt}
                crop={post.media.crop}
                aspectRatioValue={1}
                sizes="(max-width: 1024px) 50vw, 25vw"
                imgClassName="transition-transform duration-300 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#111111]/75 via-[#111111]/15 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <p className="text-xs font-semibold leading-snug text-[#FDF6EC]">
                  {post.caption}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
