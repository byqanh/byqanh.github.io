import type { ImageMetadata } from 'astro';
import tuDuc from '../assets/art/tu-duc-tomb.jpg';
import purple from '../assets/art/purple-edge-of-the-world.jpg';
import haGiang from '../assets/art/ha-giang-houses.jpg';
import endOfDay from '../assets/art/end-of-day.jpg';
import thoQuang from '../assets/art/tho-quang-fishing-port.jpg';
import caiRang from '../assets/art/cai-rang-floating-market.jpg';

export type Artwork = {
  slug: string;
  title: string;
  place?: string;
  medium: string;
  year?: string;
  note?: string;
  award?: string;
  image: ImageMetadata;
};

export const watercolors: Artwork[] = [
  {
    slug: 'tu-duc-tomb',
    title: 'Tu Duc Tomb',
    place: 'Hue',
    medium: 'Watercolor',
    year: '2022',
    note: 'Painted live, on site',
    image: tuDuc,
  },
  {
    slug: 'purple-edge-of-the-world',
    title: 'Purple at the Edge of the World',
    place: 'Phu Yen',
    medium: 'Watercolor',
    award: 'Third prize, 12th National Architecture Student Festival',
    image: purple,
  },
  {
    slug: 'ha-giang-houses',
    title: 'Houses in Ha Giang',
    place: 'Ha Giang',
    medium: 'Watercolor',
    year: '2022',
    image: haGiang,
  },
  {
    slug: 'end-of-day',
    title: 'End of Day',
    medium: 'Watercolor',
    image: endOfDay,
  },
];

export const sketches: Artwork[] = [
  {
    slug: 'tho-quang-fishing-port',
    title: 'Tho Quang Fishing Port',
    place: 'Da Nang',
    medium: 'Ink pen',
    image: thoQuang,
  },
  {
    slug: 'cai-rang-floating-market',
    title: 'Cai Rang Floating Market',
    place: 'Can Tho',
    medium: 'Ink pen',
    image: caiRang,
  },
];
