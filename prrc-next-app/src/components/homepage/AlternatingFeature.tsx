import React from 'react';
import Link from 'next/link';

/**
 * One alternating homepage feature: copy on one side, artwork on the other,
 * flipping side by side down the page (`reversed` on odd rows).
 *
 * The artwork slot is a placeholder by design — a solid slate block with a
 * faint icon, sized 16:10 so a real screenshot can replace it later without
 * changing the card's rhythm. Pass `media` to supply that image instead.
 */

type IconComponent = (props: { className?: string }) => React.ReactElement;

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whiteSands focus-visible:ring-offset-2 focus-visible:ring-offset-oreBlue';

export const PrimaryLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className={`type-subheader inline-flex items-center gap-2 rounded-lg bg-quantumBlue px-6 py-3 text-sm text-white transition-colors hover:bg-quantumBlue/85 ${FOCUS}`}>
    {children}
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
      className="h-4 w-4">
      <path d="M5 12h13m0 0-5-5m5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </Link>
);

const MediaPlaceholder = ({ icon: Icon, label }: { icon: IconComponent; label: string }) => (
  <div
    role="img"
    aria-label={`${label} — image placeholder`}
    className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg bg-slate-700">
    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-800/50 text-slate-300">
      <Icon className="h-9 w-9" />
    </span>
    <span className="type-title absolute bottom-3 left-4 text-[10px] text-slate-400">
      Image placeholder
    </span>
  </div>
);

export default function AlternatingFeature({
  title,
  body,
  href,
  ctaLabel,
  icon,
  reversed = false,
  media,
}: {
  title: string;
  body: string;
  href: string;
  ctaLabel: string;
  icon: IconComponent;
  reversed?: boolean;
  media?: React.ReactNode;
}) {
  return (
    <div className="grid items-center gap-8 rounded-xl border border-cloudCircuit/20 bg-oreBlue p-6 sm:p-12 lg:grid-cols-2 lg:gap-14">
      <div className={reversed ? 'lg:order-2' : undefined}>
        <h2 className="type-header text-2xl text-whiteSands sm:text-3xl">{title}</h2>
        <p className="mt-4 text-pretty text-base/relaxed text-cloudCircuit sm:text-lg/relaxed">
          {body}
        </p>
        <div className="mt-8">
          <PrimaryLink href={href}>{ctaLabel}</PrimaryLink>
        </div>
      </div>

      <div className={reversed ? 'lg:order-1' : undefined}>
        {media ? (
          /* Fixed 16:10 crop so a real photo takes the identical footprint the
             placeholder reserved — swap the file, not the layout. */
          <div className="aspect-[16/10] w-full overflow-hidden rounded-lg">{media}</div>
        ) : (
          <MediaPlaceholder icon={icon} label={title} />
        )}
      </div>
    </div>
  );
}
