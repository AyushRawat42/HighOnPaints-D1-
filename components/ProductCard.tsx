'use client';

import Link from 'next/link';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { ArtworkImage } from '@/components/ArtworkImage';
import { useStore } from '@/components/StoreProvider';
import { formatINR, type Product } from '@/lib/catalog';

interface ProductCardProps {
  product: Product;
  showQuickAdd?: boolean;
}

export function ProductCard({
  product,
  showQuickAdd = true,
}: ProductCardProps) {
  const { addToBag } = useStore();
  const lead = product.images[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-[16px] border border-[#E8DDD0] bg-[#FFFFFF] transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-md">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5E6D3]">
        <Link
          href={`/product/${product.slug}`}
          className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#111111]"
          aria-label={`View ${product.title}`}
        >
          <ArtworkImage
            src={lead.src}
            alt={lead.alt}
            crop={lead.crop}
            aspectRatioValue={1.25}
            objectPosition={lead.objectPosition}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Subtle editorial highlight tag & quick-add overlay on hover */}
        <div className="pointer-events-none absolute top-3 left-3 z-10">
          <span className="inline-block rounded-full bg-[#FF7A38] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#FDF6EC]">
            {product.tag}
          </span>
        </div>

        {showQuickAdd && (
          <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2 opacity-0 translate-y-1 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0">
            <button
              type="button"
              onClick={() => addToBag(product, product.sizes[0])}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#111111] px-3.5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#FDF6EC] transition-colors duration-200 hover:bg-[#FF7A38] hover:text-[#111111] whitespace-nowrap"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Quick Add</span>
            </button>
            <Link
              href={`/product/${product.slug}`}
              aria-label={`Quick view ${product.title}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FDF6EC] text-[#111111] border border-[#111111]/15 transition-colors hover:bg-[#111111] hover:text-[#FDF6EC]"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#78716C]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.leadTime}</span>
          </div>
          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="font-display text-base font-extrabold uppercase leading-snug tracking-[-0.01em] text-[#111111] transition-colors group-hover:text-[#FF7A38]">
              {product.title}
            </h3>
          </Link>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#E8DDD0]/70 pt-3">
          <span className="font-display text-base font-extrabold tabular-nums text-[#111111]">
            {formatINR(product.price)}
          </span>
          <Link
            href={`/product/${product.slug}`}
            className="text-xs font-semibold text-[#3F3B37] underline-offset-4 hover:text-[#111111] hover:underline"
          >
            View Piece
          </Link>
        </div>
      </div>
    </article>
  );
}
