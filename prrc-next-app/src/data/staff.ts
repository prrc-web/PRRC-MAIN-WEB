/**
 * Staff and administration, as data.
 *
 * The source of truth for `/StaffPage`: both sections (`isAdmin: true` and
 * `isAdmin: false`) render from this array through `components/StaffCard.tsx`.
 * It also carries the cross-links to `/ResearchPage/[slug]`, and is the shape
 * the Payload `staff` collection should take later
 * (see specs/assessment-future-improvements.md §9.1).
 *
 * `name`, `role` and `description` are copied verbatim from the hand-written
 * card components this module replaced, so the rendered page is unchanged.
 * Order: Administration first in page order (Balch → McLemore), then staff by
 * surname — the order the page prints them.
 */
export interface StaffMember {
  /** Stable slug-style id; also the natural Payload document id and the React key. */
  id: string;
  name: string;
  /** Job title as printed above the name, e.g. "Section Head", "Director". */
  role: string;
  imageUrl: string;
  /**
   * Hover copy, clamped to two lines by the card. Optional because the CMS will
   * let an editor leave it blank; the card simply renders nothing then.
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
  },
  {
    id: 'jennifer-raney',
    name: 'Jennifer Raney',
    role: 'Deputy Director',
    imageUrl: '/PRRClogolightoldtransparent.png',
    description:
      'Background in carbon capture, utilization, and storage (CCUS) projects and U.S. EPA Class VI...',
    isAdmin: true,
    associatedGroupSlugs: ['outreach-and-education'],
  },
  {
    id: 'rouke-wei',
    name: 'Rouke Wei',
    role: 'Associate Director of Operation and Finance',
    imageUrl: '/PRRClogolightoldtransparent.png',
    description:
      'Rouke Wei oversees administrative and business duties at the PRRC. Rouke offers pre-award and...',
    isAdmin: true,
  },
  {
    id: 'chyanne-carrillo',
    name: 'Chyanne Carrillo',
    role: 'Administrative Coordinator',
    imageUrl: '/PRRClogolightoldtransparent.png',
    description:
      'Chyanne Carrillo coordinates the Administrative Office at the PRRC, supporting the other Admin...',
    isAdmin: true,
  },
  {
    id: 'jim-mclemore',
    name: 'Jim McLemore',
    role: 'Coordinator Instrument Technician III',
    imageUrl: '/PRRClogolightoldtransparent.png',
    description:
      'Jim McLemore provides technical laboratory support to all PRRC research groups, including design and...',
    isAdmin: true,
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
  },
  {
    id: 'dung-bui',
    name: 'Dung Bui',
    role: 'Postdoctoral Researcher',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Background in applying numerical modelling and machine learning-based workflow for hydraulic fracturing and well spacing optimization in...',
    isAdmin: false,
  },
  {
    id: 'martha-cather',
    name: 'Martha Cather',
    role: 'Senior Scientist (Retired)',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Resesarch and Applications: Southwest Partnership Phase III, Outreach & Technology Transfer...',
    isAdmin: false,
  },
  {
    id: 'robert-czarnota',
    name: 'Robert Czarnota, PhD',
    role: 'Research Associate III',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Resesarch and Applications: Performing experimental research related to Carbon Capture, Utilization, and Storage (CCUS) sponsored by DOE...',
    isAdmin: false,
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
  },
  {
    id: 'tongjun-ruan',
    name: 'Tongjun (Roger) Ruan Ph.D',
    role: 'Research Engineer IV',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Research & Applications: Computer Simulation, Embedded System and Inertial Measurement, Database System and its Applications, Expert System...',
    isAdmin: false,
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
  },
  {
    id: 'jason-simmons',
    name: 'Jason Simmons, M.S.',
    role: 'Research Associate II',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Research & Applications: Experimentalist and groundwater hydrologist with interests in geomechanics, fluid-rock interaction, aqueous geochemistry, and...',
    isAdmin: false,
  },
  {
    id: 'dana-ulmer-scholle',
    name: 'Dana S. Ulmer-Scholle, Ph.D.',
    role: 'Research Scientist V',
    imageUrl: '/prrcblankuser.jpeg',
    description:
      'Research & Applications: Carbon capture, utilization, and storage (CCUS) projects and U.S. EPA Class II and VI permitting...',
    isAdmin: false,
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
  },
];
