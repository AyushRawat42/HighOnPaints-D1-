'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Palette } from 'lucide-react';
import type { MediaCrop } from '@/lib/catalog';
import { cn } from '@/lib/utils';

interface ArtworkImageProps {
  src: string;
  alt: string;
  crop?: MediaCrop;
  /** Container height / width ratio (e.g., 1.25 for 4:5, 1 for 1:1, 1.333 for 3:4) */
  aspectRatioValue?: number;
  objectPosition?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  sizes?: string;
}

const SCREENSHOT_ASPECT = 1600 / 717; // 2.2315 for 717x1600 WhatsApp IG captures

export function ArtworkImage({
  src,
  alt,
  crop,
  aspectRatioValue = 1.25,
  objectPosition = '50% 50%',
  priority = false,
  className,
  imgClassName,
  sizes = '(max-width: 768px) 50vw, 33vw',
}: ArtworkImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={cn(
          'relative flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F5E6D3] p-4 text-center text-[#3F3B37]',
          className
        )}
      >
        <Palette className="h-7 w-7 text-[#FF7A38]" aria-hidden="true" />
        <span className="text-xs font-medium">{alt}</span>
      </div>
    );
  }

  if (crop) {
    const span = Math.max(0.18, crop.yMax - crop.yMin);
    const centerY = (crop.yMin + crop.yMax) / 2;
    const cleanHeightRatio = span * SCREENSHOT_ASPECT;
    const widthScale = Math.max(1, aspectRatioValue / cleanHeightRatio) * 1.05;
    const widthPercent = `${(widthScale * 100).toFixed(2)}%`;
    const translateYPercent = `${(-centerY * 100).toFixed(2)}%`;

    return (
      <div className={cn('relative h-full w-full overflow-hidden bg-[#F5E6D3]', className)}>
        <Image
          src={src}
          alt={alt}
          width={717}
          height={1600}
          priority={priority}
          sizes={sizes}
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          style={{
            width: widthPercent,
            maxWidth: 'none',
            height: 'auto',
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(-50%, ${translateYPercent})`,
          }}
          className={cn('select-none', imgClassName)}
        />
      </div>
    );
  }

  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-[#F5E6D3]', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        style={{ objectPosition }}
        className={cn('object-cover select-none', imgClassName)}
      />
    </div>
  );
}
