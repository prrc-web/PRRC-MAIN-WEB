import React from 'react';
import TopoField from '../backgrounds/TopoField';
import AlternatingFeature from '../homepage/AlternatingFeature';
import { MOCK_NEWS } from '../../data/news';

/**
 * Homepage.
 *
 * Order: centred topographic hero → research areas → five alternating feature
 * cards → news. Sections sit on the body's own Ore Blue + topography canvas
 * (painted once in globals.css), so page shells stay `bg-transparent` and the
 * pattern reads as one continuous surface.
 *
 * Reuses the research hero's `lg:h-screen` + `py-32` measure so the homepage
 * and research pages open at the same height.
 */

const BOTTOM_FADE_MASK = 'linear-gradient(to bottom, #000 78%, transparent 100%)';

/** Shared page gutter so every section lines up on the same column. */
const SHELL = 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whiteSands focus-visible:ring-offset-2 focus-visible:ring-offset-oreBlue';

// --- Icons ------------------------------------------------------------------
// Simple 24px line icons; all inherit `currentColor`.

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

const GroupsIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg {...iconProps} className={className}>
    <circle cx="12" cy="6" r="2.4" />
    <circle cx="5" cy="17" r="2.4" />
    <circle cx="19" cy="17" r="2.4" />
    <path d="M10.4 7.6 6.4 15M13.6 7.6l4 7.4M7.4 17h9.2" />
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

const EducationIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg {...iconProps} className={className}>
    <path d="M12 4 3 8.5l9 4.5 9-4.5Z" />
    <path d="M7 11v5c0 1.6 2.2 3 5 3s5-1.4 5-3v-5" />
    <path d="M21 8.5v5" />
  </svg>
);

const LibraryIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg {...iconProps} className={className}>
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H9v16H5.5A1.5 1.5 0 0 1 4 18.5Z" />
    <path d="M9 4h5v16H9zM14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14z" />
  </svg>
);

// --- Content ----------------------------------------------------------------

const RESEARCH_AREAS = [
  {
    title: 'Oil & Gas Recovery',
    body: 'Enhanced recovery, unconventional resources, and production optimization.',
  },
  {
    title: 'Subsurface Science & Engineering',
    body: 'Reservoir characterization, geochemistry, petrophysics, and simulation.',
  },
  {
    title: 'Carbon Capture, Utilization & Storage',
    body: 'CO₂ capture, utilization, geological storage, and monitoring.',
  },
  {
    title: 'Geothermal Energy',
    body: 'Resource exploration, characterization, and development.',
  },
  {
    title: 'Water & Energy Nexus',
    body: 'Produced water characterization, treatment, reuse, and resource management.',
  },
  {
    title: 'Emissions & Environmental Monitoring',
    body: 'Methane detection, emissions quantification, mitigation, and MRV.',
  },
  {
    title: 'Critical Minerals & Resource Recovery',
    body: 'Resource characterization, mineral extraction, separation, and recovery technologies.',
  },
  {
    title: 'Energy Data & Computational Science',
    body: 'Data analytics, artificial intelligence, geospatial analysis, and modeling.',
  },
  {
    title: 'Energy Systems, Policy & Technology Transfer',
    body: 'Integrated energy systems, infrastructure, regulatory support, and industry services.',
  },
];

const FEATURES = [
  {
    title: 'Explore Our Research Groups',
    body: 'Our nine research groups bring together multidisciplinary expertise to advance scientific knowledge and address real-world energy challenges.',
    href: '/ResearchPage',
    ctaLabel: 'See Research Groups',
    icon: GroupsIcon,
  },
  {
    title: 'Our Research',
    body: 'Discover our research projects, scientific capabilities, laboratory facilities, and field-scale applications across the energy sector.',
    href: '/ResearchPage',
    ctaLabel: 'See Research',
    icon: ResearchIcon,
    media: <img src="/research-microscope.png" alt="Microscope" className="h-full w-full object-cover" />,
  },
  {
    title: 'Meet Our Staff',
    body: 'Meet the professionals advancing research and innovation at the PRRC.',
    href: '/StaffPage',
    ctaLabel: 'See Staff',
    icon: StaffIcon,
    media: (
      <img
        src="/NMT-Welcome.png"
        alt="New Mexico Tech Welcome Sign"
        className="h-full w-full object-cover"
      />
    ),
  },
  {
    title: 'Education & Student Research',
    body: 'We support the next generation of energy professionals through hands-on research, academic collaboration across New Mexico Tech, and international partnerships.',
    href: '/EducationPage',
    ctaLabel: 'See Education',
    icon: EducationIcon,
    media: <img src="/Outreach.png" alt="Student Outreach" className="h-full w-full object-cover" />,
  },
  {
    title: 'Publication Library',
    body: 'Browse our collection of technical papers, reports, and publications.',
    href: '/PublicationsPage',
    ctaLabel: 'Browse Publications',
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
      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section
        className="relative flex w-full items-center lg:h-screen"
        style={{ WebkitMaskImage: BOTTOM_FADE_MASK, maskImage: BOTTOM_FADE_MASK }}>
        <TopoField className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/10" />

        <div className="relative z-20 mx-auto w-full max-w-3xl px-4 pb-24 pt-36 text-center sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <p className="type-title text-xs text-switch2 sm:text-sm">
            A division of New Mexico Tech
          </p>

          <h1 className="type-header mt-4 text-balance text-4xl text-whiteSands sm:text-5xl lg:text-6xl">
            Petroleum Recovery Research Center
          </h1>

          <h2 className="type-header mt-6 text-balance text-2xl text-whiteSands sm:text-3xl">
            Advancing Energy Research and Innovation
          </h2>

          <p className="type-subheader mx-auto mt-4 max-w-xl text-pretty text-base text-cloudCircuit sm:text-lg/relaxed">
            Applied science, engineering and technology for a changing energy landscape.
          </p>
        </div>
      </section>

      {/* ── Research areas ─────────────────────────────────────────────── */}
      <section aria-labelledby="research-areas-heading" className={`py-20 lg:py-24 ${SHELL}`}>
        <div className="rounded-xl border border-cloudCircuit/20 bg-oreBlue p-6 sm:p-12">
          <h2
            id="research-areas-heading"
            className="type-header text-3xl text-whiteSands sm:text-4xl">
            Our Research Areas
          </h2>

          <p className="mt-6 max-w-3xl text-pretty text-base/relaxed text-cloudCircuit sm:text-lg/relaxed">
            The Petroleum Recovery Research Center (PRRC) advances energy science, engineering, and
            technology through applied research, education, and collaboration. We develop innovative
            solutions to address New Mexico&rsquo;s and the nation&rsquo;s evolving energy needs.
          </p>

          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_AREAS.map((area) => (
              <li key={area.title} className="border-t border-cloudCircuit/15 pt-4">
                <h3 className="type-subheader text-base text-switch2 sm:text-lg">{area.title}</h3>
                <p className="mt-2 text-pretty text-sm/relaxed text-cloudCircuit sm:text-base/relaxed">
                  {area.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Feature cards ──────────────────────────────────────────────── */}
      <section
        aria-label="Explore the PRRC"
        className={`space-y-6 pb-20 sm:space-y-8 lg:pb-24 ${SHELL}`}>
        {FEATURES.map((feature, index) => (
          <AlternatingFeature
            key={feature.title}
            {...feature}
            reversed={index % 2 === 1}
          />
        ))}
      </section>

      {/* ── News ───────────────────────────────────────────────────────── */}
      <section aria-labelledby="news-heading" className={`pb-24 lg:pb-32 ${SHELL}`}>
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="news-heading" className="type-header text-3xl text-whiteSands sm:text-4xl">
            Latest News &amp; Events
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
                  <time dateTime={item.date} className="mt-auto pt-4 text-xs text-cloudCircuit/60">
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
