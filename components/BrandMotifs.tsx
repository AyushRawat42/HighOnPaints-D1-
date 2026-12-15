'use client';

import { useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';
import { ArtworkImage } from '@/components/ArtworkImage';
import { STUDIO_IMAGES } from '@/lib/catalog';

/**
 * Solid black circle (#111111) containing a crisp white 4-point sparkle/star
 * placed inline between display headline words (e.g., HANDPAINTED ✦ MODERN).
 */
export function StarburstWordDivider({
  size = 'lg',
  variant = 'dark',
  className,
}: {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'tangerine' | 'cream';
  className?: string;
}) {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-10 w-10 md:h-12 md:w-12',
    lg: 'h-11 w-11 sm:h-14 sm:w-14 lg:h-[72px] lg:w-[72px]',
  }[size];

  const bgClasses = {
    dark: 'bg-[#111111] text-[#FDF6EC]',
    tangerine: 'bg-[#FF7A38] text-[#FDF6EC]',
    cream: 'bg-[#FDF6EC] text-[#111111]',
  }[variant];

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full align-middle',
        sizeClasses,
        bgClasses,
        className
      )}
    >
      <svg
        viewBox="0 0 40 40"
        fill="currentColor"
        className="h-[62%] w-[62%]"
      >
        <path d="M20 2C21.2 12.8 27.2 18.8 38 20C27.2 21.2 21.2 27.2 20 38C18.8 27.2 12.8 21.2 2 20C12.8 18.8 18.8 12.8 20 2Z" />
      </svg>
    </span>
  );
}

/**
 * Crisp 4-petal folk diamond/lotus motif alternating Jet Black (#111111) and Soft Peach (#FBC39C).
 */
export function FourPetalFolkMotif({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={cn('h-16 w-16', className)}
    >
      {/* Top Black Petal */}
      <path
        d="M40 6C47 16 49 27 40 37C31 27 33 16 40 6Z"
        fill="#111111"
      />
      {/* Bottom Black Petal */}
      <path
        d="M40 74C33 64 31 53 40 43C49 53 47 64 40 74Z"
        fill="#111111"
      />
      {/* Left Soft Peach Petal */}
      <path
        d="M6 40C16 33 27 31 37 40C27 49 16 47 6 40Z"
        fill="#FBC39C"
      />
      {/* Right Soft Peach Petal */}
      <path
        d="M74 40C64 47 53 49 43 40C53 31 64 33 74 40Z"
        fill="#FBC39C"
      />
    </svg>
  );
}

/**
 * Hand-drawn black looping curved arrow pointing down toward primary CTAs.
 */
export function LoopingArrowDoodle({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 110 88"
      fill="none"
      aria-hidden="true"
      className={cn('h-16 w-20 text-[#111111]', className)}
    >
      <path
        d="M96 34C96 14 77 10 66 20C55 30 62 46 72 41C81 36 74 17 55 18C34 19 20 40 16 74"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 60L16 76L29 64"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Playful hand-drawn black ink zig-zag squiggle doodle for editorial balance.
 */
export function ZigZagInkDoodle({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 96 42"
      fill="none"
      aria-hidden="true"
      className={cn('h-9 w-20 text-[#111111]', className)}
    >
      <path
        d="M8 34C12 24 19 16 23 18C26 20 18 32 23 33C29 34 39 14 45 15C49 16 40 28 48 26C58 24 72 19 88 15"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Scalloped vibrant tangerine starburst badge (for 100% HANDMADE / waterproof highlights).
 */
export function ScallopedTangerineBadge({
  label = '100%',
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative flex h-14 w-14 shrink-0 items-center justify-center text-[#FDF6EC]',
        className
      )}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full text-[#FF7A38]"
      >
        <path
          d="M32 2L37.8 7.5L45.6 5.6L48.4 13.1L56.3 14.5L55.9 22.5L62.4 27.1L58.7 34.3L62.4 41.5L55.9 46.1L56.3 54.1L48.4 55.5L45.6 63L37.8 61.1L32 64L26.2 61.1L18.4 63L15.6 55.5L7.7 54.1L8.1 46.1L1.6 41.5L5.3 34.3L1.6 27.1L8.1 22.5L7.7 14.5L15.6 13.1L18.4 5.6L26.2 7.5L32 2Z"
          fill="currentColor"
        />
      </svg>
      <span className="relative z-10 font-display text-sm font-extrabold tracking-tight">
        {label}
      </span>
    </div>
  );
}

/**
 * Rotating circular editorial text stamp with tangerine core & crisp white 4-point star.
 */
export function CircularStampBadge({
  text = 'HAND-PAINTED • WATERPROOF • NEW DELHI • ',
  size = 'md',
  className,
}: {
  text?: string;
  size?: 'sm' | 'md';
  className?: string;
}) {
  const pathId = useId();
  const prefersReducedMotion = useReducedMotion();
  const dims = size === 'sm' ? 'h-24 w-24' : 'h-28 w-28 sm:h-32 sm:w-32';
  const coreDims = size === 'sm' ? 'h-11 w-11' : 'h-14 w-14';

  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center rounded-full bg-[#EFE7DC]/95 shadow-sm ring-1 ring-[#E8DDD0]',
        dims,
        className
      )}
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="h-full w-full p-1"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={
          prefersReducedMotion
            ? undefined
            : { repeat: Infinity, duration: 12, ease: 'linear' }
        }
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#111111"
          fontSize="8.4"
          fontWeight="700"
          letterSpacing="2.1"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </motion.svg>
      <div
        className={cn(
          'absolute flex items-center justify-center rounded-full bg-[#FF7A38] text-[#FDF6EC]',
          coreDims
        )}
      >
        <svg viewBox="0 0 40 40" fill="currentColor" className="h-6 w-6" aria-hidden="true">
          <path d="M20 4C21.2 13.4 26.6 18.8 36 20C26.6 21.2 21.2 26.6 20 36C18.8 26.6 13.4 21.2 4 20C13.4 18.8 18.8 13.4 20 4Z" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Dual Circular Stamp Badge from reference UI:
 * Circular brushwork close-up photo overlapped by the rotating circular text stamp.
 */
export function DualCircularStampBadge({
  className,
}: {
  className?: string;
}) {
  return (
    <div className={cn('relative inline-flex items-center', className)}>
      <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-[#FDF6EC] shadow-sm sm:h-28 sm:w-28">
        <ArtworkImage
          src={STUDIO_IMAGES.brushworkDetail.src}
          alt={STUDIO_IMAGES.brushworkDetail.alt}
          crop={STUDIO_IMAGES.brushworkDetail.crop}
          aspectRatioValue={1}
          sizes="120px"
        />
      </div>
      <CircularStampBadge className="-ml-7 z-10" />
    </div>
  );
}

/**
 * Subtle 8% opacity botanical lotus line-art watermark for tangerine arch backdrops.
 */
export function LotusArchWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 280"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none opacity-10', className)}
    >
      <path
        d="M90 250C60 210 55 155 90 110C125 155 120 210 90 250Z"
        stroke="#FDF6EC"
        strokeWidth="2"
      />
      <path
        d="M90 250C40 230 16 190 28 145C68 160 90 205 90 250Z"
        stroke="#FDF6EC"
        strokeWidth="2"
      />
      <path
        d="M90 250C140 230 164 190 152 145C112 160 90 205 90 250Z"
        stroke="#FDF6EC"
        strokeWidth="2"
      />
      <path
        d="M275 260C248 220 245 168 275 128C305 168 302 220 275 260Z"
        stroke="#FDF6EC"
        strokeWidth="2"
      />
      <path
        d="M275 260C228 242 206 205 218 162C254 176 275 218 275 260Z"
        stroke="#FDF6EC"
        strokeWidth="2"
      />
      <path
        d="M275 260C322 242 344 205 332 162C296 176 275 218 275 260Z"
        stroke="#FDF6EC"
        strokeWidth="2"
      />
    </svg>
  );
}
