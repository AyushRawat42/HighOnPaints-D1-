import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/components/StoreProvider';
import { SiteShell } from '@/components/SiteShell';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'High on Paints — Hand-Painted Wearable Art by Gunakshi & Team',
  description:
    'Modern Indian hand-painted wearable art — custom sneakers, artisanal dupattas, linen apparel, bags, and accessories crafted by Gunakshi & team in New Delhi.',
  openGraph: {
    title: 'High on Paints — Hand-Painted Wearable Art',
    description:
      'Hand-painted shoes, dupattas, apparel, and bags crafted in New Delhi. Waterproof, durable, and custom-made just for you.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'High on Paints — Hand-Painted Wearable Art',
    description:
      'Hand-painted shoes, dupattas, apparel, and bags crafted in New Delhi.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakartaSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FDF6EC] text-[#111111] font-sans antialiased selection:bg-[#FF7A38] selection:text-[#FDF6EC]"
      >
        <StoreProvider>
          <SiteShell>{children}</SiteShell>
        </StoreProvider>
      </body>
    </html>
  );
}
