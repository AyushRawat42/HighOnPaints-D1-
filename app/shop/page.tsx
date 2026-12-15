import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ShopCollection } from '@/components/ShopCollection';

export const metadata: Metadata = {
  title: 'The Collection — High on Paints',
  description:
    'Browse hand-painted sneakers, Chanderi dupattas, botanical linen shirts, canvas totes, and custom kids footwear by High on Paints.',
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1280px] px-6 py-20 text-sm text-[#78716C]">
          Loading collection…
        </div>
      }
    >
      <ShopCollection />
    </Suspense>
  );
}
