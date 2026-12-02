import React from 'react';
import Link from 'next/link';
import TopoField from '../backgrounds/TopoField';
import { MOCK_NEWS } from '../../data/news';

/**
 * Homepage.
 *
 * Order: topographic hero (title + Our Focus) → Objectives → three alternating
 * CTA cards → news grid. Sections sit on the body's own Ore Blue + topography
 * canvas (painted once in globals.css), so page shells stay `bg-transparent`
 * everywhere and the pattern reads as one continuous surface.
 *
 * The CTA artwork is deliberately a generated placeholder rather than a photo:
 * real screenshots drop in by replacing <PlaceholderGraphic> with an <img> of
 * the same aspect ratio, so the grid does not need re-tuning later.
 */

const BOTTOM_FADE_MASK = 'linear-gradient(to bottom, #000 78%, transparent 100%)';

/** Shared page gutter so every section lines up on the same column. */
const SHELL = 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whiteSands focus-visible:ring-offset-2 focus-visible:ring-offset-oreBlue';

// --- Icons ------------------------------------------------------------------
// Simple 24px line icons; all inherit `currentColor` so a single text-switch2
// on the wrapper tints them.

type IconProps = { className?: string };

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const ChallengesIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg {...iconProps} className={className}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
  </svg>
);

const DataIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg {...iconProps} className={className}>
    <ellipse cx="12" cy="6" rx="8" ry="3" />
    <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
    <path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
  </svg>
);

const InfrastructureIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg {...iconProps} className={className}>
    <path d="M3 21h18" />
    <path d="M6 21V9l6-4 6 4v12" />
    <path d="M10 21v-6h4v6" />
  </svg>
);

const TransferIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg {...iconProps} className={className}>
    <path d="M4 8h13l-3-3" />
    <path d="M20 16H7l3 3" />
  </svg>
);

const ResearchIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg {...iconProps} className={className}>
    <path d="M9 3h6" />
    <path d="M10 3v6.5L5.5 17a2.5 2.5 0 0 0 2.2 3.7h8.6a2.5 2.5 0 0 0 2.2-3.7L14 9.5V3" />
    <path d="M7.5 14h9" />
  </svg>
);

const StaffIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg {...iconProps} className={className}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 20c0-3 2.7-5.2 6-5.2s6 2.2 6 5.2" />
    <path d="M16 5.4a3 3 0 0 1 0 5.6M17.5 14.4c2.1.7 3.5 2.4 3.5 4.6" />
  </svg>
);

const LibraryIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg {...iconProps} className={className}>
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H9v16H5.5A1.5 1.5 0 0 1 4 18.5Z" />
    <path d="M9 4h5v16H9zM14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14z" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" className="h-4 w-4">
    <path d="M5 12h13m0 0-5-5m5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// --- Building blocks --------------------------------------------------------

/**
 * Stand-in for a screenshot: same 16:10 box the real image will occupy, a dotted
 * field and an icon that suggests the section. Swap the whole element for an
 * <img className="aspect-[16/10] w-full rounded-lg object-cover"> later.
 */
const PlaceholderGraphic = ({
  icon: Icon,
  label,
}: {
  icon: (props: IconProps) => React.ReactElement;
  label: string;
}) => (
  <div
    role="img"
    aria-label={`${label} — image placeholder`}
    className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg border border-cloudCircuit/15 bg-switch2/10">
    <div
      aria-hidden="true"
      className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_1px_1px,rgba(216,226,231,0.22)_1px,transparent_0)] [background-size:18px_18px]"
    />
    <span className="relative flex h-20 w-20 items-center justify-center rounded-full border border-cloudCircuit/25 bg-oreBlue/70 text-switch2">
      <Icon className="h-9 w-9" />
    </span>
    <span className="type-title absolute bottom-3 left-4 text-[10px] text-cloudCircuit/50">
      Image placeholder
    </span>
  </div>
);

const PrimaryLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className={`type-subheader inline-flex items-center gap-2 rounded-lg bg-quantumBlue px-6 py-3 text-sm text-white transition-colors hover:bg-quantumBlue/85 ${FOCUS}`}>
    {children}
    <ArrowIcon />
  </Link>
);

const OBJECTIVES = [
  { title: 'Addressing Key Technical Challenges', icon: ChallengesIcon },
  { title: 'Facilitating Data Collection, Sharing, and Analysis', icon: DataIcon },
  { title: 'Evaluating Regional Infrastructure', icon: InfrastructureIcon },
  { title: 'Promoting Regional Technology Transfer', icon: TransferIcon },
];

const CTA_SECTIONS = [
  {
    id: 'research',
    title: 'Our Research',
    body: 'Nine groups work across enhanced oil recovery, carbon capture and storage, geothermal, produced water and the subsurface science that connects them. Each group page lists its people, its projects and the publications that came out of them.',
    href: '/ResearchPage',
    label: 'See Research',
    icon: ResearchIcon,
  },
  {
    id: 'staff',
    title: 'Meet Our Staff',
    body: 'Researchers, engineers, technicians and administrators \u2014 the people who run the laboratories, the field pilots and the reporting that keeps a fifty-year-old research center moving.',
    href: '/StaffPage',
    label: 'See Staff',
    icon: StaffIcon,
  },
  {
    id: 'publications',
    title: 'Publication Library',
    body: 'The center\u2019s output, from conference papers to final reports, going back decades. Browse by year, by author or by research group.',
    href: '/PublicationsPage',
    label: 'See Publications',
    icon: LibraryIcon,
  },
];

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });

export default function Homepage() {
  return (
    <>
      {/* ── Hero + Our Focus ───────────────────────────────────────────── */}
      <section
        className="relative w-full"
        style={{ WebkitMaskImage: BOTTOM_FADE_MASK, maskImage: BOTTOM_FADE_MASK }}>
        <TopoField className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

        <div className={`relative z-20 pb-20 pt-36 sm:pt-44 lg:pb-28 lg:pt-48 ${SHELL}`}>
          <p className="type-title text-xs text-switch2 sm:text-sm">A Division of New Mexico Tech</p>

          <h1 className="type-header mt-4 max-w-4xl text-balance text-4xl text-whiteSands sm:text-5xl lg:text-6xl">
            Petroleum Recovery Research Center
          </h1>

          <div className="mt-12 max-w-3xl border-l-2 border-switch2 pl-6 sm:mt-14">
            <h2 className="type-title text-sm text-whiteSands">Our Focus</h2>
            <p className="mt-4 text-pretty text-base/relaxed text-cloudCircuit sm:text-lg/relaxed">
              The PRRC&rsquo;s research includes improved methods of enhanced oil and gas recovery
              and diversified energy technologies related to the oil and gas industry. Our research
              direction continues to evolve with New Mexico&rsquo;s industry.
            </p>
          </div>
        </div>
      </section>

      {/* ── Objectives ─────────────────────────────────────────────────── */}
      <section aria-labelledby="objectives-heading" className={`py-20 lg:py-24 ${SHELL}`}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2
              id="objectives-heading"
              className="type-header text-3xl text-whiteSands sm:text-4xl">
              Objectives of the PRRC
            </h2>
            <p className="mt-6 text-pretty text-base/relaxed text-cloudCircuit sm:text-lg/relaxed">
              In order to sustain a diversified program, the PRRC&rsquo;s research continuously
              expands to embrace important new areas. Currently these include membrane technology,
              nanotechnology, and chemical/optics sensors &mdash; areas of study undertaken by our
              newest research groups.
            </p>
            <p className="mt-4 text-pretty text-base/relaxed text-cloudCircuit sm:text-lg/relaxed">
              That work runs on a simple premise: the problems are regional, so the solutions have
              to be tested against real reservoirs, real water and real infrastructure.
            </p>
          </div>

          <ul className="space-y-4">
            {OBJECTIVES.map(({ title, icon: Icon }) => (
              <li
                key={title}
                className="flex items-center gap-4 rounded-xl border border-cloudCircuit/20 bg-oreBlue p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-switch2/30 bg-switch2/10 text-switch2">
                  <Icon />
                </span>
                <span className="type-subheader text-base text-whiteSands sm:text-lg">{title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Research / Staff / Publications ────────────────────────────── */}
      <section aria-label="Explore the PRRC" className={`space-y-6 pb-20 sm:space-y-8 lg:pb-24 ${SHELL}`}>
        {CTA_SECTIONS.map(({ id, title, body, href, label, icon }, index) => (
          <div
            key={id}
            className="grid items-center gap-8 rounded-xl border border-cloudCircuit/20 bg-oreBlue p-6 sm:p-12 lg:grid-cols-2 lg:gap-14">
            <div className={index % 2 === 1 ? 'lg:order-2' : undefined}>
              <h2 className="type-header text-2xl text-whiteSands sm:text-3xl">{title}</h2>
              <p className="mt-4 text-pretty text-base/relaxed text-cloudCircuit sm:text-lg/relaxed">
                {body}
              </p>
              <div className="mt-8">
                <PrimaryLink href={href}>{label}</PrimaryLink>
              </div>
            </div>

            <div className={index % 2 === 1 ? 'lg:order-1' : undefined}>
              <PlaceholderGraphic icon={icon} label={title} />
            </div>
          </div>
        ))}
      </section>

      {/* ── News ───────────────────────────────────────────────────────── */}
      <section aria-labelledby="news-heading" className={`pb-24 lg:pb-32 ${SHELL}`}>
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="news-heading" className="type-header text-3xl text-whiteSands sm:text-4xl">
            View our latest news
          </h2>
          <p className="type-subheader mt-4 text-base text-cloudCircuit sm:text-lg">
            Discover the results of our recent efforts.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {MOCK_NEWS.map((item) => (
            <li key={item.id} className="h-full">
              {/* No news route yet — placeholder links, per the wireframe. */}
              <a
                href="#"
                className={`group flex h-full flex-col overflow-hidden rounded-xl border border-cloudCircuit/20 bg-oreBlue transition-colors hover:border-cloudCircuit/40 ${FOCUS}`}>
                <div className="relative aspect-video overflow-hidden bg-switch2/10">
                  <img
                    src={item.imageUrl}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="type-title text-xs text-switch2">{item.category}</p>
                  <h3 className="mt-3 text-base font-medium text-pretty text-whiteSands">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-cloudCircuit">{item.excerpt}</p>
                  <time
                    dateTime={item.date}
                    className="mt-auto pt-4 text-xs text-cloudCircuit/60">
                    {formatDate(item.date)}
                  </time>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
