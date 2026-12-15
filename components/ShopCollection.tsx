'use client';

import { useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  type ProductCategory,
} from '@/lib/catalog';
import {
  FourPetalFolkMotif,
  StarburstWordDivider,
} from '@/components/BrandMotifs';
import { ProductCard } from '@/components/ProductCard';
import { cn } from '@/lib/utils';

export function ShopCollection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category');

  const activeCategory: 'All' | ProductCategory =
    initialCategory && CATEGORIES.some((c) => c.id === initialCategory)
      ? (initialCategory as ProductCategory)
      : 'All';

  const handleSelectCategory = (category: 'All' | ProductCategory) => {
    const nextUrl =
      category === 'All'
        ? '/shop'
        : `/shop?category=${encodeURIComponent(category)}`;
    router.replace(nextUrl, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col items-start justify-between gap-6 border-b border-[#E8DDD0] pb-10 md:flex-row md:items-end">
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#78716C]">
            HAND-PAINTED WEARABLE ART · MADE TO ORDER IN NEW DELHI
          </p>
          <h1 className="font-display text-[42px] sm:text-[58px] lg:text-[72px] font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#111111] flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>THE</span>
            <StarburstWordDivider size="md" variant="dark" />
            <span>COLLECTION</span>
          </h1>
          <p className="max-w-xl text-[15px] leading-relaxed text-[#3F3B37]">
            Every pair of sneakers, Chanderi dupatta, linen shirt, and tote is
            painted freehand and waterproof-sealed by Gunakshi &amp; team.
          </p>
        </div>

        <FourPetalFolkMotif className="hidden md:block h-16 w-16 shrink-0" />
      </div>

      {/* Outlined Black Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter collection by category"
          className="flex flex-wrap items-center gap-2.5"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(category.id)}
                className={cn(
                  'rounded-full border-[1.5px] border-[#111111] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-200 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF6EC]',
                  isActive
                    ? 'bg-[#111111] text-[#FDF6EC]'
                    : 'bg-transparent text-[#111111] hover:bg-[#FBC39C]/50'
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78716C] tabular-nums">
          Showing {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
        </p>
      </div>

      {/* Product Grid: 3-column desktop / 2-column mobile */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      {/* Custom Commission Footer Callout */}
      <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[24px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-7 sm:flex-row sm:items-center sm:p-9">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF7A38]">
            WANT A DIFFERENT COLORWAY OR THEME?
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#111111]">
            COMMISSION A ONE-OF-ONE PIECE
          </h2>
          <p className="text-sm text-[#3F3B37]">
            Send your sneaker size, linen garment, or dupatta idea directly to
            our Pitampura artists.
          </p>
        </div>
        <Link
          href="/custom-orders"
          className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-sm font-bold text-[#FDF6EC] transition-colors duration-200 hover:bg-[#FF7A38] hover:text-[#111111] whitespace-nowrap shrink-0"
        >
          <span>Custom Orders</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
