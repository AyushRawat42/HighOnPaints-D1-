'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  MessageCircle,
  Upload,
  X,
} from 'lucide-react';
import {
  FourPetalFolkMotif,
  LoopingArrowDoodle,
  StarburstWordDivider,
} from '@/components/BrandMotifs';
import { cn } from '@/lib/utils';

const CANVAS_OPTIONS = [
  'Sneakers (Adults)',
  'Kids Sneakers',
  'Chanderi Dupatta',
  'Linen Shirt / Denim',
  'Canvas Tote / Bag',
  'Phone Case',
];

const STEPS = [
  {
    num: '01',
    title: 'Choose Canvas',
    desc: 'Pick sneakers, Chanderi dupatta, linen apparel, kids wear, or everyday accessories.',
  },
  {
    num: '02',
    title: 'Share Theme',
    desc: 'Send color swatches, motifs, initials, or reference images of what inspires you.',
  },
  {
    num: '03',
    title: 'We Paint & Ship',
    desc: 'Gunakshi & team paint freehand, waterproof-seal, and dispatch in 7–10 days.',
  },
];

export function CustomOrderForm() {
  const searchParams = useSearchParams();
  const referencedPiece = searchParams.get('piece');

  const [selectedCanvas, setSelectedCanvas] = useState(CANVAS_OPTIONS[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sizeOrModel, setSizeOrModel] = useState('');
  const [idea, setIdea] = useState(
    referencedPiece
      ? `I would love to customize colors/motifs based on "${referencedPiece}". `
      : ''
  );
  const [referenceFileName, setReferenceFileName] = useState<string | null>(
    null
  );
  const [referencePreviewUrl, setReferencePreviewUrl] = useState<string | null>(
    null
  );
  const [submittedRequest, setSubmittedRequest] = useState<{
    refId: string;
    canvas: string;
    name: string;
    idea: string;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (referencePreviewUrl) {
        URL.revokeObjectURL(referencePreviewUrl);
      }
    };
  }, [referencePreviewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (referencePreviewUrl) {
      URL.revokeObjectURL(referencePreviewUrl);
    }
    setReferenceFileName(file.name);
    setReferencePreviewUrl(URL.createObjectURL(file));
  };

  const clearReferenceFile = () => {
    if (referencePreviewUrl) {
      URL.revokeObjectURL(referencePreviewUrl);
    }
    setReferenceFileName(null);
    setReferencePreviewUrl(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !idea.trim()) return;
    const refId = `CUSTOM-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRequest({
      refId,
      canvas: selectedCanvas,
      name: name.trim(),
      idea: idea.trim(),
    });
  };

  const whatsappCommissionUrl = submittedRequest
    ? `https://wa.me/919811000000?text=${encodeURIComponent(
        `Hi High on Paints! Custom Order Ref #${submittedRequest.refId}\nName: ${submittedRequest.name}\nCanvas: ${submittedRequest.canvas}\nSize/Details: ${sizeOrModel || 'To confirm'}\nIdea: ${submittedRequest.idea}`
      )}`
    : '#';

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Editorial Header + Looping Arrow pointing to 3-Step Flow */}
      <div className="relative flex flex-col items-start justify-between gap-6 pb-10 md:flex-row md:items-end">
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#78716C]">
            COMMISSION A ONE-OF-ONE PIECE · PITAMPURA STUDIO
          </p>
          <h1 className="font-display text-[42px] sm:text-[58px] lg:text-[72px] font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#111111] flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>CUSTOM</span>
            <StarburstWordDivider size="md" variant="tangerine" />
            <span>ORDERS</span>
          </h1>
          <p className="max-w-xl text-[15px] leading-relaxed text-[#3F3B37]">
            From bridal sneakers and themed kids&apos; kicks to monogrammed
            Rakhi linen shirts and folk-art dupattas—tell us your story and we
            will hand-paint it onto your chosen canvas.
          </p>
        </div>

        <div className="hidden md:flex items-center gap-4 shrink-0 pr-2">
          <FourPetalFolkMotif className="h-14 w-14" />
          <LoopingArrowDoodle className="h-16 w-20 translate-y-2" />
        </div>
      </div>

      {/* 3-Step Horizontal Flow */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {STEPS.map((step, index) => (
          <div
            key={step.num}
            className="relative flex flex-col justify-between rounded-[20px] border border-[#E8DDD0] bg-[#FFFFFF] p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-3xl font-extrabold tabular-nums text-[#FF7A38]">
                {step.num}.
              </span>
              {index < STEPS.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden md:block h-4 w-4 text-[#78716C]"
                />
              )}
            </div>
            <div className="mt-4 space-y-1.5">
              <h2 className="font-display text-xl font-extrabold uppercase tracking-[-0.02em] text-[#111111]">
                {step.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#3F3B37]">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Centered #FFFFFF Form Card with 1.5px solid #111111 border */}
      <div className="mx-auto mt-12 max-w-3xl rounded-[28px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 sm:p-10">
        {submittedRequest ? (
          <div className="py-6 text-center space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FF7A38] text-[#FDF6EC]">
              <Check className="h-7 w-7" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF7A38] tabular-nums">
                REQUEST #{submittedRequest.refId} RECEIVED
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] text-[#111111]">
                WE&apos;VE GOT YOUR BRIEF, {submittedRequest.name}!
              </h2>
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#3F3B37]">
                Gunakshi &amp; team will review your custom{' '}
                <strong className="text-[#111111]">
                  {submittedRequest.canvas}
                </strong>{' '}
                concept and send a sketch estimate + timeline on WhatsApp within
                24 hours.
              </p>
            </div>

            <div className="mx-auto max-w-md rounded-2xl border border-[#E8DDD0] bg-[#FDF6EC] p-4 text-left text-xs text-[#3F3B37] space-y-1">
              <p>
                <strong className="text-[#111111]">Canvas:</strong>{' '}
                {submittedRequest.canvas}
              </p>
              <p>
                <strong className="text-[#111111]">Concept:</strong>{' '}
                {submittedRequest.idea}
              </p>
              {referenceFileName && (
                <p>
                  <strong className="text-[#111111]">Reference:</strong>{' '}
                  {referenceFileName}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={whatsappCommissionUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.06em] text-[#FDF6EC] transition-colors hover:bg-[#FF7A38] hover:text-[#111111]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Directly on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRequest(null);
                  setIdea('');
                  clearReferenceFile();
                }}
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.06em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FDF6EC]"
              >
                <span>Submit Another Idea</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-7">
            <div className="space-y-1">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#111111]">
                SHARE YOUR COMMISSION BRIEF
              </h2>
              <p className="text-sm text-[#78716C]">
                Tell us what you&apos;d like painted—we reply with a custom
                quote and sketch timeline.
              </p>
            </div>

            {/* Product Type Pills */}
            <div className="space-y-3">
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#111111]">
                01. Select Product Canvas
              </span>
              <div className="flex flex-wrap gap-2.5">
                {CANVAS_OPTIONS.map((option) => {
                  const isActive = selectedCanvas === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedCanvas(option)}
                      className={cn(
                        'rounded-full border-[1.5px] px-4 py-2.5 text-xs font-bold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]',
                        isActive
                          ? 'border-[#111111] bg-[#111111] text-[#FDF6EC]'
                          : 'border-[#111111]/35 bg-[#FDF6EC]/60 text-[#111111] hover:border-[#111111] hover:bg-[#FBC39C]/45'
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name & Phone */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="custom-name"
                  className="block text-xs font-bold uppercase tracking-[0.14em] text-[#111111]"
                >
                  Your Name *
                </label>
                <input
                  id="custom-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Meera Kapoor"
                  className="w-full rounded-xl border border-[#E8DDD0] bg-[#FDF6EC]/40 px-4 py-3 text-sm text-[#111111] placeholder:text-[#78716C] focus:border-[#111111] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="custom-phone"
                  className="block text-xs font-bold uppercase tracking-[0.14em] text-[#111111]"
                >
                  WhatsApp / Phone Number *
                </label>
                <input
                  id="custom-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-xl border border-[#E8DDD0] bg-[#FDF6EC]/40 px-4 py-3 text-sm text-[#111111] placeholder:text-[#78716C] focus:border-[#111111] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>
            </div>

            {/* Size / Model / Occasion */}
            <div className="space-y-2">
              <label
                htmlFor="custom-size"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#111111]"
              >
                Size, Phone Model, or Target Date (Optional)
              </label>
              <input
                id="custom-size"
                type="text"
                value={sizeOrModel}
                onChange={(e) => setSizeOrModel(e.target.value)}
                placeholder="e.g., UK 7 sneakers, or Medium linen shirt needed before 25th"
                className="w-full rounded-xl border border-[#E8DDD0] bg-[#FDF6EC]/40 px-4 py-3 text-sm text-[#111111] placeholder:text-[#78716C] focus:border-[#111111] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            {/* Idea Textarea */}
            <div className="space-y-2">
              <label
                htmlFor="custom-idea"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#111111]"
              >
                02. Describe Your Artwork Theme &amp; Colors *
              </label>
              <textarea
                id="custom-idea"
                rows={4}
                required
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="Tell us about your theme — botanical florals, anime characters, pet portrait, wedding color palette, initials, or kids' favorite cartoons..."
                className="w-full rounded-xl border border-[#E8DDD0] bg-[#FDF6EC]/40 px-4 py-3 text-sm leading-relaxed text-[#111111] placeholder:text-[#78716C] focus:border-[#111111] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            {/* Reference Image Upload Box */}
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#111111]">
                03. Upload Reference Image / Inspiration (Optional)
              </span>

              {referencePreviewUrl ? (
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#111111] bg-[#FDF6EC] p-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={referencePreviewUrl}
                      alt="Uploaded inspiration preview"
                      className="h-14 w-14 rounded-xl object-cover border border-[#E8DDD0] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#111111]">
                        {referenceFileName}
                      </p>
                      <p className="text-xs text-[#78716C]">
                        Reference image attached
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearReferenceFile}
                    aria-label="Remove reference image"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8DDD0] bg-[#FFFFFF] text-[#111111] hover:bg-[#111111] hover:text-[#FDF6EC]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="reference-upload"
                  className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-[1.5px] border-dashed border-[#111111]/40 bg-[#FDF6EC]/60 px-6 py-8 text-center transition-colors hover:border-[#FF7A38] hover:bg-[#FBC39C]/20"
                >
                  <Upload className="h-6 w-6 text-[#FF7A38]" />
                  <p className="text-sm font-bold text-[#111111]">
                    Click to attach an inspiration photo or outfit swatch
                  </p>
                  <p className="text-xs text-[#78716C]">
                    PNG, JPG, or WEBP up to 10MB
                  </p>
                  <input
                    id="reference-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              )}
            </div>

            {/* Submit CTA */}
            <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
              <p className="text-xs text-[#78716C]">
                No upfront payment required until your sketch &amp; quote are
                approved.
              </p>
              <button
                type="submit"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#111111] px-8 py-4 text-sm font-bold uppercase tracking-[0.06em] text-[#FDF6EC] transition-colors duration-200 ease-out hover:bg-[#FF7A38] hover:text-[#111111] whitespace-nowrap"
              >
                <span>Send Request</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Inspiration link */}
      <div className="mt-10 text-center">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#3F3B37] hover:text-[#111111]"
        >
          <span>Need inspiration? Browse ready-to-customize pieces</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
