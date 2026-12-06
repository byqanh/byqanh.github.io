export type Film = {
  slug: string;
  title: string;
  type: string;
  summary: string;
  video: string;
  poster: string;
  duration: string;
};

export const films: Film[] = [
  {
    slug: 'the-threshold',
    title: 'The Threshold',
    type: 'Still-to-Film',
    summary: 'One architectural still becomes a slow approach through light, material and the threshold itself.',
    video: '/media/the-threshold.mp4',
    poster: '/media/the-threshold.jpg',
    duration: '0:19',
  },
  {
    slug: 'courtyard-villa',
    title: 'Courtyard Villa',
    type: 'Still-to-Film',
    summary: 'A courtyard house in natural light, with calm camera pacing and a facade that stays true to the design.',
    video: '/media/courtyard-villa.mp4',
    poster: '/media/courtyard-villa.jpg',
    duration: '0:18',
  },
];

export const services = [
  {
    title: 'Still-to-Film Property Teasers',
    meta: '15–30s',
    body: 'Exterior or interior photos turned into cinematic walkthroughs for listings and social.',
  },
  {
    title: 'Construction Timelapses',
    meta: 'Lot to facade',
    body: 'An empty lot to a finished building in one continuous sequence.',
  },
  {
    title: 'Off-Plan Concept Reels',
    meta: 'Pre-sales',
    body: 'Pre-construction sales films with realistic scale, materials and natural light.',
  },
  {
    title: 'Custom AI Creative Pipelines',
    meta: 'For studios',
    body: 'Storyboard-to-video and visual QC workflows built around your team.',
  },
];

export const process = [
  { step: '01', title: 'Storyboard & color plan', body: 'Shots, framing and palette are approved before any AI credits are spent.' },
  { step: '02', title: 'Approved keyframes', body: 'Every shot locks to your architectural reference, so the geometry holds.' },
  { step: '03', title: 'Multi-shot film', body: 'Takes are reviewed on browser boards and weak ones are dropped early.' },
  { step: '04', title: 'Sound, grade & delivery', body: 'Sound design, color grading and clean FFmpeg masters, labeled as AI-generated.' },
];
