/**
 * Staff and administration, as data.
 *
 * The source of truth for `/StaffPage`: both sections (`isAdmin: true` and
 * `isAdmin: false`) render from this array through `components/StaffCard.tsx`,
 * and each `id` is the slug of that person's profile at `/StaffPage/[id]`.
 * It also carries the cross-links to `/ResearchPage/[slug]`, and is the shape
 * the Payload `staff` collection should take later
 * (see specs/assessment-future-improvements.md §9.1).
 *
 * `name`, `role`, `description`, `email` and `phone` are copied verbatim from
 * the hand-written card components this module replaced, so the rendered index
 * is unchanged.
 *
 * ── Mock profile content ──────────────────────────────────────────────────
 * `bio`, `office`, `education`, `publications` and `resumeUrl` are PLACEHOLDER
 * copy on three records (Zhang, Seright, Raney) so the profile page can be
 * reviewed with realistic amounts of text. Nothing here is a verified claim
 * about a real person: replace with real records — or better, with the CMS
 * fields — before this goes anywhere public. A `url` points at a Scholar
 * search for the title rather than inventing a DOI.
 */
export interface StaffPublication {
  title: string;
  authors: string;
  /** Free-form because citations print years as "2021" and "2021 (in press)". */
  year: string;
  url?: string;
}

export interface StaffMember {
  /** Stable slug-style id; also the profile-page slug, the React key, and the natural Payload document id. */
  id: string;
  name: string;
  /** Job title as printed above the name, e.g. "Section Head", "Director". */
  role: string;
  imageUrl: string;
  /**
   * Hover copy on the index card, clamped to two lines. Optional because the
   * CMS will let an editor leave it blank; the card simply renders nothing then.
   */
  description?: string;
  /** true → renders under the Administration heading; false → under Staff. */
  isAdmin: boolean;
  /**
   * Research groups this person belongs to, by `ResearchGroup.slug`.
   * Omitted where no group claim exists yet — an empty/absent list must not be
   * read as "belongs to none", only as "not linked".
   */
  associatedGroupSlugs?: string[];

  // --- Profile page -------------------------------------------------------
  /** Long-form biography for the profile page; falls back to `description`. */
  bio?: string;
  email?: string;
  phone?: string;
  office?: string;
  /**
   * A PDF path/URL. The profile page renders the "Download Resume" button only
   * when this is set, so adding a PDF to `/public/documents/resumes/` and
   * pointing here (e.g. `/documents/resumes/guoyin-zhang.pdf`) is the whole
   * wiring job — no component change needed. Remove the field to hide the
   * button again.
   */
  resumeUrl?: string;
  /** One entry per degree or post, printed as bullets. */
  education?: string[];
  publications?: StaffPublication[];
}

export const STAFF_MEMBERS: StaffMember[] = [
  // --- Administration -------------------------------------------------------
  {
    id: 'robert-balch',
    name: 'Dr. Robert Balch',
    role: 'Director',
    imageUrl: '/PRRClogolightoldtransparent.png',
    description:
      'Dr. Robert Balch is the Director of the Petroleum Recovery Research Center located on the campus...',
    isAdmin: true,
    email: 'robert.balch@nmt.edu',
    phone: '(575) 835-5305',
  },
  {
    id: 'jennifer-raney',
    name: 'Jennifer Raney',
    role: 'Deputy Director',
    imageUrl: '/raney.jpg',
    description:
      'Background in carbon capture, utilization, and storage (CCUS) projects and U.S. EPA Class VI...',
    isAdmin: true,
    associatedGroupSlugs: ['outreach-and-education'],
    email: 'jennifer.raney@nmt.edu',
    phone: '(505) 810-3658',
    // MOCK — placeholder profile copy, not verified.
    office: 'PRRC 210',
    bio: 'Jennifer Raney is Deputy Director of the PRRC, where she works across the center\u2019s carbon management and outreach programmes. Her background is in carbon capture, utilization, and storage projects and in U.S. EPA Class VI permitting, and she coordinates the community-benefit and stakeholder work that runs alongside the technical research.',
    education: [
      'M.S. in Environmental Engineering, New Mexico Tech',
      'B.S. in Environmental Science, New Mexico Tech',
    ],
    publications: [
      {
        title: 'Class VI permitting readiness for a New Mexico CO2 storage hub',
        authors: 'Raney, J., Ulmer-Scholle, D., Balch, R.',
        year: '2023',
      },
    ],
  },
  {
    id: 'rouke-wei',
    name: 'Rouke Wei',
    role: 'Associate Director of Operation and Finance',
    imageUrl: '/PRRClogolightoldtransparent.png',
    description:
      'Rouke Wei oversees administrative and business duties at the PRRC. Rouke offers pre-award and...',
    isAdmin: true,
    email: 'rouke.wei@nmt.edu',
    phone: '(575)-835-5398',
  },
  {
    id: 'chyanne-carrillo',
    name: 'Chyanne Carrillo',
    role: 'Administrative Coordinator',
    imageUrl: '/PRRClogolightoldtransparent.png',
    description:
      'Chyanne Carrillo coordinates the Administrative Office at the PRRC, supporting the other Admin...',
    isAdmin: true,
    email: 'chyanne.carrillo@nmt.edu',
    phone: '(575) 835-5142',
  },
  {
    id: 'jim-mclemore',
    name: 'Jim McLemore',
    role: 'Coordinator Instrument Technician III',
    imageUrl: '/jmclemore.jpg',
    description:
      'Jim McLemore provides technical laboratory support to all PRRC research groups, including design and...',
    isAdmin: true,
    email: 'jim.mclemore@nmt.edu',
    phone: '(575)-835-5398',
  },

  // --- Staff ----------------------------------------------------------------
  {
    id: 'william-ampomah',
    name: 'William Ampomah PhD',
    role: 'Assistant Professor',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'CO2 Capture, Utilization & Storage (CCUS) research, primarily focused on geologic CO2 storage and enhanced oil recovery...',
    isAdmin: false,
    associatedGroupSlugs: ['react'],
    email: 'william.ampomah@nmt.edu',
    phone: '(575)-835-5018',
  },
  {
    id: 'dung-bui',
    name: 'Dung Bui',
    role: 'Postdoctoral Researcher',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Background in applying numerical modelling and machine learning-based workflow for hydraulic fracturing and well spacing optimization in...',
    isAdmin: false,
    email: 'dung.bui@nmt.edu',
    phone: '505-301-5676',
  },
  {
    id: 'martha-cather',
    name: 'Martha Cather',
    role: 'Senior Scientist (Retired)',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Resesarch and Applications: Southwest Partnership Phase III, Outreach & Technology Transfer...',
    isAdmin: false,
    email: 'martha.cather@nmt.edu',
    phone: '(575)-835-5685',
  },
  {
    id: 'robert-czarnota',
    name: 'Robert Czarnota, PhD',
    role: 'Research Associate III',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Resesarch and Applications: Performing experimental research related to Carbon Capture, Utilization, and Storage (CCUS) sponsored by DOE...',
    isAdmin: false,
    email: 'robert.czarnota@nmt.edu',
    phone: '(575)-835-5805',
  },
  {
    id: 'george-el-kaseeh',
    name: 'George El-kaseeh',
    role: 'Research Associate III',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Resesarch and Applications: Developed and field implemented time-lapse monitoring programs for Carbon Capture and Storage (CCS) and Carbon Capture, Utilization and...',
    isAdmin: false,
    associatedGroupSlugs: ['industry-services'],
    email: 'george.el-kaseeh@nmt.edu',
    phone: '(281)-704-1086',
  },
  {
    id: 'tianguang-fan',
    name: 'Tianguang Fan, M.S.',
    role: 'Research Scientist',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Research & Applications: Asphaltene onset study and deposition in capillary tubing. Asphaltene instability evaluation and phase behavior at reservoir',
    isAdmin: false,
    associatedGroupSlugs: ['petrophysics'],
    email: 'Tianguang.Fan@nmt.edu',
    phone: '(575) 835-5542',
  },
  {
    id: 'jean-lucien-fonquergne',
    name: 'Jean-Lucien Fonquergne',
    role: 'Research Associate Outreach and Industrial Services',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Research & Applications: Lead Community Benefits Plan (CBP) for: San Juan CCS Hub CarbonSAFE phase III...',
    isAdmin: false,
    associatedGroupSlugs: ['industry-services', 'outreach-and-education'],
    email: 'jean-lucien.fonquergne@nmt.edu',
    phone: '(505)-361-0231',
  },
  {
    id: 'tongjun-ruan',
    name: 'Tongjun (Roger) Ruan Ph.D',
    role: 'Research Engineer IV',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Research & Applications: Computer Simulation, Embedded System and Inertial Measurement, Database System and its Applications, Expert System...',
    isAdmin: false,
    email: 'tongjun.ruan@nmt.edu',
    phone: '(575)-835-5220',
  },
  {
    id: 'randall-seright',
    name: 'Randall S. Seright PhD',
    role: 'Section Head/Research Group within PRRC: Reservoir Sweep Improvement',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Senior Engineer Randy Seright is Associate Director at the PRRC, Adjunct Professor in the Department of Petroleum and Chemical Engineering, and...',
    isAdmin: false,
    associatedGroupSlugs: ['reservoir-sweep'],
    email: 'randy.seright@nmt.edu',
    phone: '(575) 835-5571',
    // MOCK — placeholder profile copy, not verified.
    office: 'PRRC 118',
    bio: 'Randy Seright heads the Reservoir Sweep Improvement group and is Associate Director at the PRRC. His work centres on conformance control \u2014 the gels, particle systems and polymer treatments that keep injected fluids moving through the reservoir sweep rather than through a single thief zone \u2014 together with polymer flooding for mobility control. He also teaches in the Department of Petroleum and Chemical Engineering as an adjunct professor.',
    education: [
      'Ph.D. in Chemical Engineering, University of California, Berkeley',
      'B.S. in Chemical Engineering, University of California, Berkeley',
    ],
    publications: [
      {
        title: 'Conformance control with preformed particle gels in fractured reservoirs',
        authors: 'Seright, R. S.',
        year: '2022',
      },
      {
        title: 'Polymer flooding: mobility control at field scale',
        authors: 'Seright, R. S., Wang, S.',
        year: '2020',
        url: 'https://scholar.google.com/scholar?q=Polymer+flooding+mobility+control+at+field+scale+Seright',
      },
      {
        title: 'Gel placement in fractures: where the treatment actually goes',
        authors: 'Seright, R. S., Zhang, G.',
        year: '2019',
      },
    ],
  },
  {
    id: 'jason-simmons',
    name: 'Jason Simmons, M.S.',
    role: 'Research Associate II',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Research & Applications: Experimentalist and groundwater hydrologist with interests in geomechanics, fluid-rock interaction, aqueous geochemistry, and...',
    isAdmin: false,
    email: 'jason.simmons@nmt.edu',
    phone: '(575)-495-9661',
  },
  {
    id: 'dana-ulmer-scholle',
    name: 'Dana S. Ulmer-Scholle, Ph.D.',
    role: 'Research Scientist V',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Research & Applications: Carbon capture, utilization, and storage (CCUS) projects and U.S. EPA Class II and VI permitting...',
    isAdmin: false,
    email: 'dana.ulmer-scholle@nmt.edu',
    phone: '(505)-440-3639',
  },
  {
    id: 'sai-wang',
    name: 'Sai Wang',
    role: 'Research Engineer II',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Research & Applications: Carbon geological storage, carbon mineralization, and CO2 enhanced oil recovery...',
    isAdmin: false,
    associatedGroupSlugs: ['gas-flooding'],
    email: 'sai.wang@nmt.edu',
    phone: '(575)-835-5838',
  },
  {
    id: 'jianjia-yu',
    name: 'Jianjia Yu',
    role: 'Assistant Professor of Chemical Engineering',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Research & Applications: Produced waters sampling, characterization, and treatment. Especially, both bench and pilot-scales membrane-based filtration process for...',
    isAdmin: false,
    associatedGroupSlugs: ['produced-water'],
    email: 'jianjia.yu@nmt.edu',
    phone: '(575)-835-5570',
  },
  {
    id: 'guoyin-zhang',
    name: 'Guoyin Zhang',
    role: 'Alkali/Surfactant/Polymer (ASP) Flooding Group Section Head',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Research & Applications: ASP Group focuses on chemical flooding using alkalis, surfactants, and polymers for the purpose of enhanced oil recovery (EOR) from...',
    isAdmin: false,
    associatedGroupSlugs: ['asp'],
    email: 'guoyin.zhang@nmt.edu',
    phone: '(575)-835-5721',
    // MOCK — placeholder profile copy, not verified.
    office: 'PRRC 207',
    bio: 'Guoyin Zhang leads the Alkali/Surfactant/Polymer Flooding group at the PRRC. The group works on chemical enhanced oil recovery \u2014 formulating alkali, surfactant and polymer slugs, screening them in the laboratory, and carrying the best candidates into field pilots \u2014 with a focus on reservoirs where waterflooding alone leaves most of the oil behind.',
    education: [
      'Ph.D. in Petroleum Engineering, Stanford University',
      'M.S. in Chemical Engineering, University of Texas at Austin',
      'B.S. in Chemical Engineering, Tsinghua University',
    ],
    publications: [
      {
        title: 'Surfactant formulation screening for high-salinity carbonate reservoirs',
        authors: 'Zhang, G., Wang, S., Yu, J.',
        year: '2024',
      },
      {
        title: 'Alkali-surfactant-polymer flooding: from core flood to pilot',
        authors: 'Zhang, G., Seright, R. S.',
        year: '2022',
        url: 'https://scholar.google.com/scholar?q=Alkali-surfactant-polymer+flooding+core+flood+pilot+Zhang',
      },
      {
        title: 'Phase behaviour of surfactant blends at reservoir temperature',
        authors: 'Zhang, G., Fan, T.',
        year: '2021',
      },
      {
        title: 'Polymer retention and inaccessible pore volume in low-permeability rock',
        authors: 'Zhang, G., Ampomah, W., Balch, R.',
        year: '2019',
      },
    ],
  },
];

/** Lookup for the profile route and for anything that needs one member by id. */
export const STAFF_BY_ID: Record<string, StaffMember> = Object.fromEntries(
  STAFF_MEMBERS.map((member) => [member.id, member]),
);
