/**
 * Staff and administration, as data.
 *
 * DRAFT DATA — the page still renders one hand-written card component per person
 * (`components/StaffCards/*`, `components/AdminCards/*`). This module mirrors
 * those cards so the same records can drive both the /StaffPage grid and the
 * cross-links to `/ResearchPage/[slug]`, and so the Payload `staff` collection
 * has a shape to fill later (see specs/assessment-future-improvements.md §9.1).
 *
 * `name` and `role` are copied verbatim from the card props, so swapping the
 * cards for a data-driven render changes no pixels. Order: Administration first
 * in page order (Balch → Mclemor), then staff by surname — the order the page
 * prints them.
 */
export interface StaffMember {
  /** Stable slug-style id; also the natural Payload document id. */
  id: string;
  name: string;
  /** Job title as printed under the name, e.g. "Section Head", "Director". */
  role: string;
  imageUrl: string;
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
    isAdmin: true,
  },
  {
    id: 'jennifer-raney',
    name: 'Jennifer Raney',
    role: 'Deputy Director',
    imageUrl: '/PRRClogolightoldtransparent.png',
    isAdmin: true,
    associatedGroupSlugs: ['outreach-and-education'],
  },
  {
    id: 'rouke-wei',
    name: 'Rouke Wei',
    role: 'Associate Director of Operation and Finance',
    imageUrl: '/PRRClogolightoldtransparent.png',
    isAdmin: true,
  },
  {
    id: 'chyanne-carrillo',
    name: 'Chyanne Carrillo',
    role: 'Administrative Coordinator',
    imageUrl: '/PRRClogolightoldtransparent.png',
    isAdmin: true,
  },
  {
    id: 'jim-mclemore',
    name: 'Jim McLemore',
    role: 'Coordinator Instrument Technician III',
    imageUrl: '/PRRClogolightoldtransparent.png',
    isAdmin: true,
  },

  // --- Staff ----------------------------------------------------------------
  {
    id: 'william-ampomah',
    name: 'William Ampomah PhD',
    role: 'Assistant Professor',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
    associatedGroupSlugs: ['react'],
  },
  {
    id: 'dung-bui',
    name: 'Dung Bui',
    role: 'Postdoctoral Researcher',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
  },
  {
    id: 'martha-cather',
    name: 'Martha Cather',
    role: 'Senior Scientist (Retired)',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
  },
  {
    id: 'robert-czarnota',
    name: 'Robert Czarnota, PhD',
    role: 'Research Associate III',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
  },
  {
    id: 'george-el-kaseeh',
    name: 'George El-kaseeh',
    role: 'Research Associate III',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
    associatedGroupSlugs: ['industry-services'],
  },
  {
    id: 'tianguang-fan',
    name: 'Tianguang Fan, M.S.',
    role: 'Research Scientist',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
    // researchGroups.ts spells this lead "Tian Fan" — same person, one of the
    // two spellings should eventually win.
    associatedGroupSlugs: ['petrophysics'],
  },
  {
    id: 'jean-lucien-fonquergne',
    name: 'Jean-Lucien Fonquergne',
    role: 'Research Associate Outreach and Industrial Services',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
    associatedGroupSlugs: ['industry-services', 'outreach-and-education'],
  },
  {
    id: 'tongjun-ruan',
    name: 'Tongjun (Roger) Ruan Ph.D',
    role: 'Research Engineer IV',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
  },
  {
    id: 'randall-seright',
    name: 'Randall S. Seright PhD',
    role: 'Section Head/Research Group within PRRC: Reservoir Sweep Improvement',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
    associatedGroupSlugs: ['reservoir-sweep'],
  },
  {
    id: 'jason-simmons',
    name: 'Jason Simmons, M.S.',
    role: 'Research Associate II',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
  },
  {
    id: 'dana-ulmer-scholle',
    name: 'Dana S. Ulmer-Scholle, Ph.D.',
    role: 'Research Scientist V',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
  },
  {
    id: 'sai-wang',
    name: 'Sai Wang',
    role: 'Research Engineer II',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
    associatedGroupSlugs: ['gas-flooding'],
  },
  {
    id: 'jianjia-yu',
    name: 'Jianjia Yu',
    role: 'Assistant Professor of Chemical Engineering',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
    associatedGroupSlugs: ['produced-water'],
  },
  {
    id: 'guoyin-zhang',
    name: 'Guoyin Zhang',
    role: 'Alkali/Surfactant/Polymer (ASP) Flooding Group Section Head',
    imageUrl: '/prrcblankuser.jpeg',
    isAdmin: false,
    associatedGroupSlugs: ['asp'],
  },
];
