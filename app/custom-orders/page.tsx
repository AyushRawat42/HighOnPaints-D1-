import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CustomOrderForm } from '@/components/CustomOrderForm';

export const metadata: Metadata = {
  title: 'Custom Orders — High on Paints',
  description:
    'Commission custom hand-painted sneakers, dupattas, linen shirts, bags, and kids wear crafted by Gunakshi & team in New Delhi.',
};

export default function CustomOrdersPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1280px] px-6 py-20 text-sm text-[#78716C]">
          Loading custom order studio…
        </div>
      }
    >
      <CustomOrderForm />
    </Suspense>
  );
}
