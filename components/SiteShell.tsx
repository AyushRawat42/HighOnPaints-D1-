'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '@/components/StoreProvider';
import { StarburstWordDivider } from '@/components/BrandMotifs';
import { ArtworkImage } from '@/components/ArtworkImage';
import { formatINR } from '@/lib/catalog';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/shop', label: 'Shop' },
  { href: '/custom-orders', label: 'Custom Orders' },
  { href: '/our-craft', label: 'Our Craft' },
  { href: '/#contact-footer', label: 'Contact' },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    items,
    totalCount,
    subtotal,
    isBagOpen,
    toastMessage,
    openBag,
    closeBag,
    updateQuantity,
    removeItem,
    clearBag,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [checkoutSubmitted, setCheckoutSubmitted] = useState<{
    orderId: string;
    total: number;
    customerName: string;
  } | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    const orderId = `HOP-${Math.floor(1000 + Math.random() * 9000)}`;
    setCheckoutSubmitted({
      orderId,
      total: subtotal,
      customerName: customerName.trim(),
    });
    clearBag();
    setShowCheckoutForm(false);
  };

  const whatsappSummary = encodeURIComponent(
    `Hi High on Paints! I'd like to order:\n` +
      items
        .map(
          (item) =>
            `• ${item.title} (${item.size}${
              item.customInitials ? `, Initials: ${item.customInitials}` : ''
            }) x${item.quantity} — ${formatINR(item.price * item.quantity)}`
        )
        .join('\n') +
      `\nTotal: ${formatINR(subtotal)}`
  );

  return (
    <div className="relative min-h-screen bg-[#FDF6EC] text-[#111111]">
      {/* Subtle #FBC39C outer vertical editorial margins on desktop (hidden on mobile per spec) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-0 z-30 hidden w-4 bg-[#FBC39C] lg:block xl:w-5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-0 z-30 hidden w-4 bg-[#FBC39C] lg:block xl:w-5"
      />

      <div className="lg:px-4 xl:px-5">
        {/* Minimal 3-Zone Top Navigation Bar (Height 72px, Transparent over #FDF6EC) */}
        <header className="sticky top-0 z-40 h-[72px] bg-[#FDF6EC]/95 backdrop-blur-sm border-b border-[#E8DDD0]/80">
          <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
            {/* Zone 1: Single-line brand wordmark */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-lg font-extrabold uppercase tracking-[-0.03em] text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF6EC] rounded-sm"
            >
              <span>HIGH ON PAINTS</span>
              <StarburstWordDivider size="sm" variant="dark" className="h-5 w-5" />
            </Link>

            {/* Zone 2: Clean single-line text nav links */}
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#3F3B37]"
            >
              {NAV_LINKS.map((link) => {
                const active =
                  link.href !== '/#contact-footer' &&
                  pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm',
                      active && 'text-[#111111] font-semibold'
                    )}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#FF7A38]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Bag + Primary Action */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openBag}
                aria-label={`Open shopping bag, ${totalCount} items`}
                className="relative inline-flex h-10 min-w-[40px] items-center justify-center gap-1.5 rounded-full px-2.5 text-[#111111] transition-colors duration-200 hover:bg-[#FBC39C]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="h-5 w-5" strokeWidth={1.9} />
                <span className="text-xs font-bold tabular-nums">
                  {totalCount}
                </span>
              </button>

              <Link
                href="/custom-orders"
                className="hidden sm:inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-transparent px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#111111] transition-colors duration-200 ease-out hover:bg-[#111111] hover:text-[#FDF6EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF6EC] whitespace-nowrap shrink-0"
              >
                <span>Custom Order</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#111111] md:hidden hover:bg-[#FBC39C]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-[#E8DDD0] bg-[#FDF6EC] px-6 py-5 md:hidden"
              >
                <div className="flex flex-col gap-3">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2 text-base font-semibold text-[#111111] transition-colors hover:text-[#FF7A38]"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/custom-orders"
                    onClick={() => setMobileMenuOpen(false)}
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#111111] px-5 py-3 text-sm font-bold text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FDF6EC]"
                  >
                    <span>Start Custom Order</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Main Content with Route Transition */}
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="min-h-[calc(100vh-72px)]"
        >
          {children}
        </motion.main>

        {/* Dark #111111 Editorial Footer */}
        <footer
          id="contact-footer"
          className="mt-20 bg-[#111111] text-[#FDF6EC]"
        >
          <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
              <div className="md:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2.5 font-display text-2xl font-extrabold uppercase tracking-[-0.03em] text-[#FDF6EC]">
                  <span>HIGH ON PAINTS</span>
                  <StarburstWordDivider size="sm" variant="tangerine" />
                </div>
                <p className="max-w-md text-[15px] leading-relaxed text-[#E8DDD0]">
                  Hand-painted sneakers, artisanal dupattas, linen shirts, and
                  wearable keepsakes crafted in Pitampura, New Delhi by Gunakshi
                  &amp; team. Waterproof, durable, and painted just for you.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="https://instagram.com/high.on.paints"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#FDF6EC]/30 px-4 py-2 text-xs font-semibold tracking-wide text-[#FDF6EC] transition-colors duration-200 hover:border-[#FF7A38] hover:bg-[#FF7A38] hover:text-[#111111]"
                  >
                    <Instagram className="h-4 w-4" />
                    <span>@high.on.paints</span>
                  </a>
                  <a
                    href="https://wa.me/919811000000?text=Hi%20High%20on%20Paints!%20I%27d%20love%20to%20discuss%20a%20hand-painted%20piece."
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF7A38] px-4 py-2 text-xs font-bold tracking-wide text-[#111111] transition-colors duration-200 hover:bg-[#FBC39C]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Studio</span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-3 space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FBC39C]">
                  Explore
                </h3>
                <ul className="space-y-3 text-sm text-[#E8DDD0]">
                  <li>
                    <Link
                      href="/shop"
                      className="transition-colors hover:text-[#FF7A38]"
                    >
                      The Collection
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/shop?category=Shoes"
                      className="transition-colors hover:text-[#FF7A38]"
                    >
                      Hand-Painted Shoes
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/shop?category=Dupattas"
                      className="transition-colors hover:text-[#FF7A38]"
                    >
                      Artisanal Dupattas
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/custom-orders"
                      className="transition-colors hover:text-[#FF7A38]"
                    >
                      Commission a Piece
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/our-craft"
                      className="transition-colors hover:text-[#FF7A38]"
                    >
                      Our Craft &amp; Care Guide
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-4 space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FBC39C]">
                  New Delhi Atelier
                </h3>
                <div className="space-y-3 text-sm leading-relaxed text-[#E8DDD0]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A38]" />
                    <span>
                      Studio High on Paints, Pitampura, New Delhi — 110034,
                      India
                    </span>
                  </p>
                  <p className="text-[#A8A29E]">
                    Studio Visits by Appointment · Mon–Sat, 11:00 AM – 7:00 PM
                    IST
                  </p>
                  <p className="text-[#A8A29E]">
                    Pan-India &amp; Worldwide Shipping · 7–10 Days Custom
                    Turnaround
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FDF6EC]/15 pt-6 text-xs text-[#A8A29E] sm:flex-row sm:items-center">
              <p>
                © {new Date().getFullYear()} High on Paints by Gunakshi &amp;
                Team. All artwork hand-painted in New Delhi.
              </p>
              <p className="tracking-wide text-[#FBC39C]">
                100% Handmade · Waterproof Sealed
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Subtle Add-to-Bag Toast */}
      <AnimatePresence>
        {toastMessage && !isBagOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-[#111111] px-5 py-3 text-sm font-medium text-[#FDF6EC] shadow-lg"
          >
            <Check className="h-4 w-4 text-[#FF7A38]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Shopping Bag Drawer */}
      <AnimatePresence>
        {isBagOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeBag}
              className="fixed inset-0 z-50 bg-[#111111]/50 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Shopping bag"
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[#FDF6EC] shadow-2xl border-l border-[#E8DDD0]"
            >
              <div className="flex items-center justify-between border-b border-[#E8DDD0] px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <h2 className="font-display text-xl font-extrabold uppercase tracking-[-0.02em]">
                    Your Bag
                  </h2>
                  <span className="text-sm font-medium text-[#78716C] tabular-nums">
                    ({totalCount})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    closeBag();
                    setCheckoutSubmitted(null);
                  }}
                  aria-label="Close bag"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#FBC39C]/40"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5">
                {checkoutSubmitted ? (
                  <div className="rounded-2xl border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 text-center space-y-4">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FF7A38] text-[#FDF6EC]">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-2xl font-extrabold uppercase">
                      Order Request Confirmed
                    </h3>
                    <p className="text-sm text-[#3F3B37] leading-relaxed">
                      Thank you,{' '}
                      <span className="font-semibold text-[#111111]">
                        {checkoutSubmitted.customerName}
                      </span>
                      ! Order{' '}
                      <span className="font-bold tabular-nums text-[#111111]">
                        #{checkoutSubmitted.orderId}
                      </span>{' '}
                      ({formatINR(checkoutSubmitted.total)}) has been logged
                      with Gunakshi&apos;s Pitampura studio. We will confirm
                      sizing &amp; color notes on WhatsApp shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCheckoutSubmitted(null);
                        closeBag();
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-bold text-[#FDF6EC] transition-colors hover:bg-[#FF7A38] hover:text-[#111111]"
                    >
                      <span>Continue Browsing</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center py-16 text-center space-y-4">
                    <ShoppingBag className="h-10 w-10 text-[#78716C]" />
                    <div className="space-y-1">
                      <p className="font-display text-lg font-bold uppercase">
                        Your bag is empty
                      </p>
                      <p className="text-sm text-[#78716C]">
                        Explore hand-painted sneakers, dupattas, and custom
                        linen apparel.
                      </p>
                    </div>
                    <Link
                      href="/shop"
                      onClick={closeBag}
                      className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] px-5 py-2.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FDF6EC]"
                    >
                      <span>Explore Collection</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ) : showCheckoutForm ? (
                  <form onSubmit={handlePlaceOrder} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-extrabold uppercase">
                        Delivery &amp; Studio Confirmation
                      </h3>
                      <button
                        type="button"
                        onClick={() => setShowCheckoutForm(false)}
                        className="text-xs font-semibold text-[#78716C] underline hover:text-[#111111]"
                      >
                        Back to Bag
                      </button>
                    </div>
                    <p className="text-xs text-[#3F3B37]">
                      Every piece is painted to order in 7–10 days. Free
                      shipping across India on orders above ₹3,500.
                    </p>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="bag-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#3F3B37]"
                      >
                        Full Name
                      </label>
                      <input
                        id="bag-name"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g., Ananya Sharma"
                        className="w-full rounded-xl border border-[#E8DDD0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="bag-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#3F3B37]"
                      >
                        WhatsApp Number
                      </label>
                      <input
                        id="bag-phone"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-[#E8DDD0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="bag-city"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#3F3B37]"
                      >
                        Delivery City &amp; Pin Code
                      </label>
                      <input
                        id="bag-city"
                        required
                        value={customerCity}
                        onChange={(e) => setCustomerCity(e.target.value)}
                        placeholder="New Delhi — 110034"
                        className="w-full rounded-xl border border-[#E8DDD0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-sm font-bold text-[#FDF6EC] transition-colors hover:bg-[#FF7A38] hover:text-[#111111]"
                    >
                      <span>Confirm Studio Order · {formatINR(subtotal)}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                ) : (
                  <ul className="divide-y divide-[#E8DDD0]">
                    {items.map((item) => (
                      <li key={item.id} className="flex gap-4 py-4 first:pt-0">
                        <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E8DDD0]">
                          <ArtworkImage
                            src={item.imageSrc}
                            alt={item.imageAlt}
                            crop={item.imageCrop}
                            aspectRatioValue={1.2}
                            sizes="80px"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/product/${item.productSlug}`}
                                onClick={closeBag}
                                className="text-sm font-bold text-[#111111] hover:text-[#FF7A38] transition-colors"
                              >
                                {item.title}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                aria-label={`Remove ${item.title}`}
                                className="text-[#78716C] hover:text-[#111111] p-1"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <p className="mt-0.5 text-xs text-[#78716C]">
                              Size: {item.size}
                              {item.customInitials
                                ? ` · Initials: ${item.customInitials}`
                                : ''}
                            </p>
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#E8DDD0] bg-[#FFFFFF]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, -1)}
                                aria-label="Decrease quantity"
                                className="inline-flex h-7 w-7 items-center justify-center text-[#111111] hover:text-[#FF7A38]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[24px] text-center text-xs font-bold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, 1)}
                                aria-label="Increase quantity"
                                className="inline-flex h-7 w-7 items-center justify-center text-[#111111] hover:text-[#FF7A38]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-bold tabular-nums text-[#111111]">
                              {formatINR(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && !showCheckoutForm && !checkoutSubmitted && (
                <div className="border-t border-[#E8DDD0] bg-[#FFFFFF] px-6 py-5 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#3F3B37]">Subtotal</span>
                    <span className="font-display text-xl font-extrabold tabular-nums text-[#111111]">
                      {formatINR(subtotal)}
                    </span>
                  </div>
                  <p className="text-xs text-[#78716C]">
                    Hand-painted to order in 7–10 days · Free pan-India shipping
                    over ₹3,500
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowCheckoutForm(true)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-sm font-bold text-[#FDF6EC] transition-colors duration-200 hover:bg-[#FF7A38] hover:text-[#111111]"
                  >
                    <span>Reserve &amp; Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href={`https://wa.me/919811000000?text=${whatsappSummary}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-transparent px-6 py-3 text-xs font-bold uppercase tracking-[0.06em] text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-[#FDF6EC]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Order via WhatsApp</span>
                  </a>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
