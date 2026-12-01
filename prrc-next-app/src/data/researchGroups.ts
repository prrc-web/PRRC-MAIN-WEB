/**
 * The research groups, in display order.
 *
 * Transcribed from the block that had been commented out in
 * `components/layouts/Research.tsx`, so the wording is PRRC's own copy, not
 * rewritten. The live page renders whatever this array holds: the index count,
 * the cards, the tag chips and every `/ResearchPage/[slug]` route all derive
 * from it.
 *
 * DRAFT DATA — the real home for this is a Payload `research-groups` collection
 * (see specs/assessment-future-improvements.md §9.1). This module exists so the
 * search UI can be built and judged now, frontend-first, without waiting for the
 * CMS. The interface below is the contract to keep when that swap happens.
 */
export interface ResearchGroup {
  slug: string;
  title: string;
  /** Lead scientist / section head. Empty where the source copy left it blank. */
  leadScientist: string;
  description: string;
  /** Filler until real group artwork exists. */
  imageUrl: string;
  /**
   * PDFs, data sheets and reports the group publishes.
   *
   * CMS HOOK — `documents` and `galleryImages` are reserved for the upcoming
   * Payload `research-groups` collection (specs/assessment-future-improvements.md
   * §9.1). Nothing renders them yet, so every record ships an empty array: the
   * shape is final before the CMS swap, and the group page's reserved sections
   * can start reading them without another migration. Optional here so a
   * half-filled CMS document can never break the build.
   */
  documents?: { title: string; fileUrl: string }[];
  /** Additional photos beyond `imageUrl`. Same CMS hook as `documents`. */
  galleryImages?: string[];
  /** References RESEARCH_TAGS slugs. Browse vocabulary — broad, shared, external. */
  tagSlugs: string[];
  /**
   * Group-specific search terms: the jargon that belongs to this group only.
   *
   * These used to be separate narrow tags ("CO2 Flooding", "Permian Basin").
   * They cannot live in ResearchTag.synonyms any more, because a synonym hangs
   * off a broad tag and would therefore match every group carrying that tag —
   * "CO2 foam" would find the petrophysics group just for being a materials
   * group. Keeping them per group restores precise recall without bloating the
   * taxonomy. Search-only; never rendered.
   */
  keywords: string[];
}

const FILLER_IMAGE = '/PRRClogolightoldtransparent.png';

export const RESEARCH_GROUPS: ResearchGroup[] = [
  {
    slug: 'asp',
    title: 'Alkali Surfactant Polymers (ASP)',
    leadScientist: 'Dr. Guoyin Zhang',
    description:
      'Formulates and develops alkali surfactant polymer (ASP) treatments for enhanced recovery of oil and evaluates existing ASP treatments.',
    imageUrl: FILLER_IMAGE,
    documents: [],
    galleryImages: [],
    tagSlugs: ['oil-gas'],
    keywords: [
      'ASP',
      'alkali surfactant polymer',
      'surfactant',
      'surfactants',
      'polymer',
      'chemical flooding',
      'surfactant flooding',
      'polymer flooding',
      'EOR',
      'enhanced oil recovery',
    ],
  },
  {
    slug: 'gas-flooding',
    title: 'Gas Flooding Processes and Flow Heterogeneities',
    leadScientist: 'Dr. Sai Wang',
    description:
      'Studies carbon storage in geologic formations, improving conformance control and sweep efficiency in CO2 flooding, injectivity changes associated with water alternating with gas injection (WAG) and improved modeling of CO2 foam-enhancing processes and WAG injection.',
    imageUrl: FILLER_IMAGE,
    documents: [],
    galleryImages: [],
    tagSlugs: ['carbon-management', 'oil-gas'],
    keywords: [
      'CO2 flooding',
      'CO2 EOR',
      'CO2 foam',
      'WAG',
      'water alternating gas',
      'miscible flooding',
      'immiscible flooding',
      'injectivity',
      'conformance control',
      'sweep efficiency',
      'flow heterogeneity',
      'thief zone',
      'EOR',
      'enhanced oil recovery',
    ],
  },
  {
    slug: 'industry-services',
    title: 'Industry Services',
    leadScientist: 'George El-Kaseeh',
    // PLACEHOLDER COPY — the split from ISOG left this half without a blurb.
    // Filling in `description` and `keywords` is the only change needed once
    // Dory supplies it.
    description:
      'A research group at the PRRC. Its overview and current projects will be published here as the group provides them.',
    imageUrl: FILLER_IMAGE,
    documents: [],
    galleryImages: [],
    tagSlugs: [
      'energy-systems-grid',
      'critical-minerals-mining',
      'geothermal-energy',
      'renewable-energy',
    ],
    keywords: ['industry services', 'industry service'],
  },
  {
    slug: 'outreach-and-education',
    title: 'Outreach and Education',
    leadScientist: 'Jennifer Raney',
    description:
      'Makes public data available in intuitive and user-friendly formats and works with other organizations to provide information about new or under-used technologies available to the independent oil and gas community.',
    imageUrl: FILLER_IMAGE,
    documents: [],
    galleryImages: [],
    tagSlugs: ['outreach-technology-transfer', 'energy-policy-economics'],
    keywords: [
      'public data',
      'ISOG',
      'independent oil and gas',
      'technology transfer',
      'under-used technologies',
      'training',
    ],
  },
  {
    slug: 'petrophysics',
    title: 'Petrophysics and Surface Chemistry',
    leadScientist: 'Tianguang Fan, M.S.',
    description:
      'Studies surface and interfacial properties of crude oils, wettability alteration and crude oil/brine/rock interactions, stability of asphaltenes, and the effects of surfactants used in core cleaning on wettability assessment.',
    imageUrl: FILLER_IMAGE,
    documents: [],
    galleryImages: [],
    tagSlugs: ['advanced-materials', 'geology-geosciences'],
    keywords: [
      'petrophysics',
      'wettability',
      'wettability alteration',
      'surface chemistry',
      'interfacial tension',
      'IFT',
      'contact angle',
      'asphaltenes',
      'COBR',
      'crude oil brine rock',
      'core cleaning',
      'surfactant',
    ],
  },
  {
    slug: 'produced-water',
    title: 'Produced Water in Petroleum Engineering',
    leadScientist: 'Dr. Jianjia Yu',
    description:
      'Pursues advanced methods of treating oilfield produced water through innovative membrane technology.',
    imageUrl: FILLER_IMAGE,
    documents: [],
    galleryImages: [],
    tagSlugs: ['water-environment'],
    keywords: [
      'produced water',
      'oilfield water',
      'brine',
      'membrane technology',
      'water treatment',
      'water reuse',
      'salinity',
    ],
  },
  {
    slug: 'react',
    title: 'Reservoir Evaluation/Advanced Computational Technologies (REACT)',
    leadScientist: 'Dr. William Ampomah',
    description:
      'Develops new technologies using computational intelligence, geostatistics and fuzzy logic to solve the unique problems encountered in reservoir characterization and numerical simulation of oil and gas reservoirs using data of all scales.',
    imageUrl: FILLER_IMAGE,
    documents: [],
    galleryImages: [],
    tagSlugs: [
      'data-science-ai',
      'geology-geosciences',
      'critical-minerals-mining',
      'energy-policy-economics',
      'geothermal-energy',
    ],
    keywords: [
      'REACT',
      'computational intelligence',
      'geostatistics',
      'fuzzy logic',
      'reservoir characterization',
      'reservoir simulation',
      'numerical simulation',
      'geomodeling',
      'data analytics',
      'machine learning',
      'Permian Basin',
      'Delaware Basin',
    ],
  },
  {
    slug: 'reservoir-sweep',
    title: 'Reservoir Sweep Improvement',
    leadScientist: 'Dr. Randall Seright',
    description:
      'Performs research and development to improve reservoir sweep efficiency and reduce saltwater production during oil and gas recovery operations.',
    imageUrl: FILLER_IMAGE,
    documents: [],
    galleryImages: [],
    tagSlugs: ['oil-gas', 'water-environment'],
    keywords: [
      'sweep efficiency',
      'conformance control',
      'water shutoff',
      'mobility control',
      'saltwater production',
      'thief zones',
      'polymer gels',
      'EOR',
      'enhanced oil recovery',
    ],
  },
];
