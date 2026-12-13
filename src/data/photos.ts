// Your photos. These are placeholders: replace the files in /public/photos and edit this list.
// `place` must match a key in `places` below (that's how the map knows where to put the dot).

export type Photo = {
  src: string;
  w: number;
  h: number;
  title: string;
  place: string;
  date: string; // YYYY-MM-DD
  exif: string;
  categories: string[];
};

export const categories = [
  { slug: 'wildlife', label: 'wildlife', text: 'Animals in the places they live.' },
  { slug: 'landscapes', label: 'landscapes', text: 'Wide places, slow light.' },
  { slug: 'night-sky', label: 'the night sky', text: 'Long exposures and cold hands.' },
  { slug: 'abstract', label: 'abstract', text: 'Shapes, textures and odd corners.' },
] as const;

export const places: Record<string, { lat: number; lng: number }> = {
  Banff: { lat: 51.18, lng: -115.57 },
  Munnar: { lat: 10.09, lng: 77.06 },
  'Cape Town': { lat: -33.92, lng: 18.42 },
  Reykjavík: { lat: 64.15, lng: -21.94 },
  Kyoto: { lat: 35.01, lng: 135.77 },
  Lisbon: { lat: 38.72, lng: -9.14 },
};

const cam = 'Your camera, 50mm';

export const photos: Photo[] = [
  { src: '/photos/p01.svg', w: 1200, h: 800, title: 'Sample wildlife 1', place: 'Banff', date: '2025-08-14', exif: `${cam}, f/4, 1/1000s, ISO 400`, categories: ['wildlife'] },
  { src: '/photos/p02.svg', w: 800, h: 1200, title: 'Sample wildlife 2', place: 'Banff', date: '2025-08-15', exif: `${cam}, f/5.6, 1/800s, ISO 640`, categories: ['wildlife'] },
  { src: '/photos/p03.svg', w: 1200, h: 900, title: 'Sample wildlife 3', place: 'Munnar', date: '2025-11-02', exif: `${cam}, f/4, 1/640s, ISO 800`, categories: ['wildlife'] },
  { src: '/photos/p04.svg', w: 1000, h: 1000, title: 'Sample wildlife 4', place: 'Cape Town', date: '2024-03-19', exif: `${cam}, f/6.3, 1/1250s, ISO 200`, categories: ['wildlife'] },
  { src: '/photos/p05.svg', w: 1200, h: 675, title: 'Sample landscape 1', place: 'Reykjavík', date: '2024-09-07', exif: `${cam}, f/8, 1/250s, ISO 100`, categories: ['landscapes'] },
  { src: '/photos/p06.svg', w: 1200, h: 800, title: 'Sample landscape 2', place: 'Reykjavík', date: '2024-09-09', exif: `${cam}, f/11, 1/125s, ISO 100`, categories: ['landscapes'] },
  { src: '/photos/p07.svg', w: 800, h: 1000, title: 'Sample landscape 3', place: 'Kyoto', date: '2023-11-21', exif: `${cam}, f/8, 1/200s, ISO 125`, categories: ['landscapes'] },
  { src: '/photos/p08.svg', w: 1200, h: 900, title: 'Sample landscape 4', place: 'Lisbon', date: '2023-05-03', exif: `${cam}, f/9, 1/320s, ISO 100`, categories: ['landscapes'] },
  { src: '/photos/p09.svg', w: 1200, h: 800, title: 'Sample night sky 1', place: 'Reykjavík', date: '2024-09-08', exif: `${cam}, f/2, 15s, ISO 3200`, categories: ['night-sky'] },
  { src: '/photos/p10.svg', w: 1000, h: 1000, title: 'Sample night sky 2', place: 'Munnar', date: '2025-11-04', exif: `${cam}, f/2, 20s, ISO 3200`, categories: ['night-sky'] },
  { src: '/photos/p11.svg', w: 800, h: 1200, title: 'Sample abstract 1', place: 'Lisbon', date: '2023-05-04', exif: `${cam}, f/5.6, 1/160s, ISO 200`, categories: ['abstract'] },
  { src: '/photos/p12.svg', w: 1200, h: 800, title: 'Sample abstract 2', place: 'Kyoto', date: '2023-11-22', exif: `${cam}, f/4, 1/100s, ISO 250`, categories: ['abstract'] },
].sort((a, b) => b.date.localeCompare(a.date));

export const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

export const fmtMonthYear = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
