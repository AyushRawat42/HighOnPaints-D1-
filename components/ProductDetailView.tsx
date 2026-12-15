'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Clock,
  Droplets,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ArtworkImage } from '@/components/ArtworkImage';
import { CircularStampBadge } from '@/components/BrandMotifs';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/components/StoreProvider';
import { formatINR, type Product } from '@/lib/catalog';
import { cn } from '@/lib/utils';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const { addToBag } = useStore();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [customInitials, setCustomInitials] = useState('');
  const [openAccordion, setOpenAccordion] = useState<string | null>(
    'durability'
  );

  const activeMedia = product.images[activeImageIdx] || product.images[0];

  const whatsappDirect = encodeURIComponent(
    `Hi High on Paints! I'd like to order "${product.title}" in size ${selectedSize}${
      customInitials.trim() ? ` with custom initials/note: ${customInitials.trim()}` : ''
    } (${formatINR(product.price)}).`
  );

  const accordions = [
    {
      id: 'durability',
      title: 'Paint Durability & Waterproof Seal',
      icon: ShieldCheck,
      content: product.craftNotes.durability,
    },
    {
      id: 'care',
      title: 'Care Instructions',
      icon: Droplets,
      content: product.craftNotes.care,
    },
    {
      id: 'shipping',
      title: `Shipping Timeline (${product.leadTime})`,
      icon: Clock,
      content: product.craftNotes.shipping,
    },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Breadcrumb Back Link */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#3F3B37] transition-colors hover:text-[#111111]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Collection</span>
        </Link>
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#78716C]">
          {product.category} · {product.tag}
        </span>
      </div>

      {/* Split Layout: 55% Visual (7 cols) / 45% Details (5 cols) */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
        {/* LEFT: Large Rounded Gallery + 4 Thumbnails + Floating Circular Stamp */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative overflow-hidden rounded-[24px] border border-[#E8DDD0] bg-[#FFFFFF] aspect-[4/5]">
            <ArtworkImage
              src={activeMedia.src}
              alt={activeMedia.alt}
              crop={activeMedia.crop}
              aspectRatioValue={1.25}
              objectPosition={activeMedia.objectPosition}
              priority
              sizes="(max-width: 1024px) 95vw, 55vw"
            />
            {/* Floating circular WATERPROOF PAINT stamp badge */}
            <div className="absolute right-4 bottom-4 z-10 sm:right-6 sm:bottom-6">
              <CircularStampBadge
                size="sm"
                text="WATERPROOF PAINT • HAND-PAINTED • "
              />
            </div>
          </div>

          {/* 4 Thumbnails */}
          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            {product.images.slice(0, 4).map((media, idx) => {
              const isSelected = idx === activeImageIdx;
              return (
                <button
                  key={`${product.slug}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View angle ${idx + 1} of ${product.title}`}
                  className={cn(
                    'relative aspect-square overflow-hidden rounded-[14px] border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]',
                    isSelected
                      ? 'border-[#111111] shadow-sm'
                      : 'border-[#E8DDD0] opacity-75 hover:opacity-100 hover:border-[#FF7A38]'
                  )}
                >
                  <ArtworkImage
                    src={media.src}
                    alt={media.alt}
                    crop={media.crop}
                    aspectRatioValue={1}
                    objectPosition={media.objectPosition}
                    sizes="160px"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Contiguous Sticky Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="space-y-3 border-b border-[#E8DDD0] pb-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF7A38]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.tag}</span>
            </div>

            <h1 className="font-display text-[32px] sm:text-[40px] font-extrabold uppercase tracking-[-0.03em] leading-[1.03] text-[#111111]">
              {product.title}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums text-[#111111]">
                {formatINR(product.price)}
              </span>
              <span className="text-xs font-medium text-[#78716C]">
                Inclusive of all taxes · Hand-painted in {product.leadTime}
              </span>
            </div>

            <p className="pt-2 text-[15px] leading-[1.65] text-[#3F3B37]">
              {product.description}
            </p>
          </div>

          {/* Size Selector Pills */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#111111]">
                Select Size / Option
              </span>
              <span className="text-xs font-medium text-[#78716C]">
                Selected: <strong className="text-[#111111]">{selectedSize}</strong>
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      'min-w-[60px] rounded-full border-[1.5px] px-4 py-2.5 text-xs font-bold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]',
                      isSelected
                        ? 'border-[#111111] bg-[#111111] text-[#FDF6EC]'
                        : 'border-[#111111]/40 bg-[#FFFFFF] text-[#111111] hover:border-[#111111] hover:bg-[#FBC39C]/35'
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Custom Initials Input */}
          <div className="space-y-2">
            <label
              htmlFor="custom-initials"
              className="block text-xs font-bold uppercase tracking-[0.14em] text-[#111111]"
            >
              Optional Custom Initials / Personalization
            </label>
            <input
              id="custom-initials"
              type="text"
              maxLength={40}
              value={customInitials}
              onChange={(e) => setCustomInitials(e.target.value)}
              placeholder="e.g., Monogram 'R', child's name, or phone model"
              className="w-full rounded-xl border border-[#E8DDD0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#78716C] focus:border-[#111111] focus:outline-none"
            />
          </div>

          {/* Dual CTAs: Solid Black Pill + Outlined Pill */}
          <div className="space-y-3 pt-1">
            <button
              type="button"
              onClick={() => addToBag(product, selectedSize, customInitials)}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#111111] px-7 py-4 text-sm font-bold uppercase tracking-[0.06em] text-[#FDF6EC] transition-colors duration-200 ease-out hover:bg-[#FF7A38] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF6EC]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Add to Bag · {formatINR(product.price)}</span>
            </button>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={`https://wa.me/919811000000?text=${whatsappDirect}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-[#FFFFFF] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.06em] text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-[#FDF6EC] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </a>
              <Link
                href={`/custom-orders?piece=${encodeURIComponent(product.title)}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-transparent px-5 py-3.5 text-xs font-bold uppercase tracking-[0.06em] text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-[#FDF6EC] whitespace-nowrap"
              >
                <span>Customize Colors</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Craft & Care Accordions */}
          <div className="divide-y divide-[#E8DDD0] border-y border-[#E8DDD0] pt-1">
            {accordions.map((item) => {
              const Icon = item.icon;
              const isOpen = openAccordion === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(isOpen ? null : item.id)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-bold text-[#111111]">
                      <Icon className="h-4 w-4 text-[#FF7A38]" />
                      <span>{item.title}</span>
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-[#3F3B37] transition-transform duration-200',
                        isOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 pl-6.5 text-sm leading-relaxed text-[#3F3B37]">
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* More from the Studio */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 border-t border-[#E8DDD0] pt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#78716C]">
                CONTINUE EXPLORING
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.03em] text-[#111111]">
                MORE HAND-PAINTED PIECES
              </h2>
            </div>
            <Link
              href="/shop"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#111111] hover:text-[#FF7A38]"
            >
              <span>All Creations</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.slug} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
