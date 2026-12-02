/**
 * Homepage news, as data.
 *
 * Placeholder shape for the Payload `news` collection: four items lifted from
 * the current homepage cards so the grid can be designed against real-looking
 * content. `category` is the little teal label above the title (WATCH / READ /
 * JOIN — the set currently used on the old cards); it is a plain string rather
 * than a union so an editor can add a new kind without a code change.
 *
 * `imageUrl` points at photos already in /public. The cards link to "#" until
 * there is a news route to send them to.
 */
export interface NewsItem {
  id: string;
  title: string;
  /** ISO date, so it can be sorted and formatted without parsing prose. */
  date: string;
  category: string;
  imageUrl: string;
  excerpt: string;
}

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'co2-sequestration',
    title: 'New Mexico and PRRC Lead in CO₂ Sequestration',
    date: '2025-02-18',
    category: 'Watch',
    imageUrl: '/pumpjackTX.jpg',
    excerpt:
      'A look at the carbon storage work taking shape across New Mexico, and the researchers behind it.',
  },
  {
    id: 'geothermal-discussions',
    title: 'Discussing New Mexico geothermal energy at New Mexico Tech',
    date: '2025-03-04',
    category: 'Read',
    imageUrl: '/studentsPRRC.jpg',
    excerpt:
      'Faculty, students and industry guests spent an afternoon on the future of geothermal in the state.',
  },
  {
    id: 'spe-ccus-houston',
    title: 'Join Our Researchers at SPE CCUS Houston',
    date: '2025-02-26',
    category: 'Join',
    imageUrl: '/CCUS.jpeg',
    excerpt:
      'PRRC staff present recent storage and monitoring results — find our booth and session times here.',
  },
  {
    id: 'nmt-day',
    title: 'PRRC at the Roundhouse for New Mexico Tech Day',
    date: '2025-02-14',
    category: 'Watch',
    imageUrl: '/earthscienceday.jpeg',
    excerpt:
      'Earth Science Day brought the center\u2019s research to the Capitol, alongside students from across the state.',
  },
];
