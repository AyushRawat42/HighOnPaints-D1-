import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  Briefcase,
  Droplets,
  Footprints,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CircularStampBadge,
  FourPetalFolkMotif,
  LotusArchWatermark,
  StarburstWordDivider,
  ZigZagInkDoodle,
} from '@/components/BrandMotifs';
import { STUDIO_IMAGES } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Our Craft & Care Guide — High on Paints',
  description:
    'Meet Gunakshi & team in Pitampura, New Delhi. Discover our waterproof hand-painting process and care guide for shoes, dupattas, and bags.',
};

const CARE_GUIDES = [
  {
    title: 'Hand-Painted Shoes',
    subtitle: 'Leather, Canvas & Kids Sneakers',
    icon: Footprints,
    accentBg: 'bg-[#FBC39C]/45',
    sealNote: 'Double-coated with flexible UV & waterproof matte leather finisher.',
    points: [
      'Wipe gently with a soft damp microfiber cloth and mild soapy water after wear.',
      'Never machine-wash, soak overnight, or scrub painted panels with stiff brushes.',
      'Air-dry away from direct heaters and insert shoe trees or tissue paper to reduce creasing.',
    ],
  },
  {
    title: 'Artisanal Dupattas & Linen',
    subtitle: 'Chanderi Silk, Organza & Pure Linen',
    icon: Sparkles,
    accentBg: 'bg-[#F2E2CE]',
    sealNote: 'Heat-cured permanent fabric pigments that stay feather-soft on the drape.',
    points: [
      'Dry clean recommended for silk organza dupattas; gentle cold hand-wash for linen shirts.',
      'Always wash inside out with mild liquid detergent—never wring or bleach painted areas.',
      'Dry in natural shade and steam or iron strictly on the reverse side of the artwork.',
    ],
  },
  {
    title: 'Bags & Phone Cases',
    subtitle: 'Heavy Canvas Totes & Hard Cases',
    icon: Briefcase,
    accentBg: 'bg-[#FF7A38]/20',
    sealNote: 'Water-repellent textile shield on totes; crystal anti-yellowing resin gloss on cases.',
    points: [
      'Spot-clean canvas totes using a damp sponge and mild soap; let dry flat in shade.',
      'Wipe hand-painted phone cases with a soft dry or lightly dampened lint-free cloth.',
      'Avoid alcohol wipes or acetone solvents directly on glossy resin-sealed phone covers.',
    ],
  },
];

export default function OurCraftPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Editorial Story Split Layout */}
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        {/* Left: Vibrant #FF7A38 Arch framing Studio / Artisan photo */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="relative flex-1 overflow-hidden rounded-t-[48px] rounded-b-[20px] bg-[#FF7A38] p-4 sm:p-6">
            <LotusArchWatermark className="absolute top-2 right-2 h-48 w-64 opacity-15" />
            <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-t-[36px] rounded-b-[14px] bg-[#FDF6EC]">
              <Image
                src={STUDIO_IMAGES.atelierTeam}
                alt="Gunakshi and studio artisans hand-painting botanical sneakers and silk dupattas at their sunlit worktable in Pitampura, New Delhi"
                fill
                priority
                sizes="(max-width: 1024px) 95vw, 48vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 sm:bottom-4 sm:right-4 z-10">
              <CircularStampBadge
                size="sm"
                text="PITAMPURA • NEW DELHI • STUDIO • "
              />
            </div>
          </div>
        </div>

        {/* Right: Founder & Studio Narrative */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#78716C]">
                OUR CRAFT · PITAMPURA, NEW DELHI
              </p>
              <FourPetalFolkMotif className="h-11 w-11" />
            </div>

            <h1 className="font-display text-[38px] sm:text-[52px] lg:text-[60px] font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#111111] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>CRAFT</span>
              <StarburstWordDivider size="md" variant="dark" />
              <span>STORY</span>
            </h1>

            <p className="text-[16px] leading-[1.7] text-[#3F3B37]">
              Founded by <strong className="text-[#111111]">Gunakshi</strong> and
              her tight-knit team of illustrators in{' '}
              <strong className="text-[#111111]">Pitampura, New Delhi</strong>,{' '}
              High on Paints started with a simple belief: fine Indian brushwork
              shouldn&apos;t stay locked behind glass frames—it belongs on the
              sneakers you sprint in, the Chanderi dupattas you drape for
              celebrations, and the everyday totes you carry.
            </p>

            <p className="text-[16px] leading-[1.7] text-[#3F3B37]">
              No screens, no transfers, no shortcuts. Every canvas is
              hand-sketched, layered with flexible archival acrylics or soft
              textile pigments, heat-cured, and sealed so your artwork endures
              monsoon splashes, dance floors, and childhood playdates alike.
            </p>

            {/* Studio Quantitative Proof Grid */}
            <div className="grid grid-cols-2 gap-4 pt-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-[#E8DDD0] bg-[#FFFFFF] p-4">
                <p className="font-display text-2xl font-extrabold tabular-nums text-[#FF7A38]">
                  100%
                </p>
                <p className="mt-1 text-xs font-semibold text-[#3F3B37]">
                  Freehand Painted
                </p>
              </div>
              <div className="rounded-2xl border border-[#E8DDD0] bg-[#FFFFFF] p-4">
                <p className="font-display text-2xl font-extrabold tabular-nums text-[#111111]">
                  2x
                </p>
                <p className="mt-1 text-xs font-semibold text-[#3F3B37]">
                  Waterproof Seal
                </p>
              </div>
              <div className="rounded-2xl border border-[#E8DDD0] bg-[#FFFFFF] p-4">
                <p className="font-display text-2xl font-extrabold tabular-nums text-[#111111]">
                  7–10d
                </p>
                <p className="mt-1 text-xs font-semibold text-[#3F3B37]">
                  Studio Turnaround
                </p>
              </div>
              <div className="rounded-2xl border border-[#E8DDD0] bg-[#FFFFFF] p-4">
                <p className="font-display text-2xl font-extrabold tabular-nums text-[#111111]">
                  1-of-1
                </p>
                <p className="mt-1 text-xs font-semibold text-[#3F3B37]">
                  Bespoke Ready
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8DDD0] pt-6">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111]">
              <MapPin className="h-4 w-4 text-[#FF7A38]" />
              <span>Pitampura Atelier, New Delhi</span>
            </div>
            <Link
              href="/custom-orders"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] px-6 py-3 text-xs font-bold uppercase tracking-[0.06em] text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-[#FDF6EC] whitespace-nowrap"
            >
              <span>Commission With Us</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CARE GUIDE SECTION — 3 Clean Graphic Cards */}
      <section className="mt-20 border-t border-[#E8DDD0] pt-16">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#78716C]">
              WATERPROOF SEALED · BUILT TO LAST
            </p>
            <h2 className="mt-2 font-display text-[32px] sm:text-[46px] font-extrabold uppercase tracking-[-0.03em] leading-[1.05] text-[#111111] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>CARE</span>
              <StarburstWordDivider size="md" variant="tangerine" />
              <span>GUIDE</span>
            </h2>
          </div>
          <ZigZagInkDoodle className="hidden sm:block" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {CARE_GUIDES.map((guide) => {
            const Icon = guide.icon;
            return (
              <article
                key={guide.title}
                className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#E8DDD0] bg-[#FFFFFF]"
              >
                <div>
                  <div
                    className={`flex items-center justify-between px-6 py-6 ${guide.accentBg}`}
                  >
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3F3B37]">
                        {guide.subtitle}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#111111]">
                        {guide.title}
                      </h3>
                    </div>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[#FDF6EC]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="p-6 space-y-5">
                    <div className="flex items-start gap-2.5 rounded-xl bg-[#FDF6EC] p-3.5 text-xs font-medium leading-relaxed text-[#3F3B37]">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A38]" />
                      <span>{guide.sealNote}</span>
                    </div>

                    <ul className="space-y-3">
                      {guide.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3F3B37]"
                        >
                          <Droplets className="mt-1 h-3.5 w-3.5 shrink-0 text-[#111111]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Studio CTA */}
        <div className="mt-14 rounded-[28px] bg-[#111111] px-7 py-10 text-[#FDF6EC] sm:px-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FBC39C]">
              READY TO WEAR ORIGINAL ART?
            </p>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em]">
              EXPLORE THE HAND-PAINTED COLLECTION
            </h3>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#FF7A38] px-7 py-4 text-sm font-bold uppercase tracking-[0.06em] text-[#111111] transition-colors duration-200 hover:bg-[#FDF6EC] whitespace-nowrap shrink-0"
          >
            <span>Shop Now</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
