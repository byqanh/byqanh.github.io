import type { ImageMetadata } from 'astro';
import cityCorner from '../assets/cgi/city-corner-pavilion.jpg';
import modernLibrary from '../assets/cgi/modern-library.jpg';
import industrial from '../assets/cgi/industrial-complex.jpg';
import mountainHouse from '../assets/cgi/mountain-house.jpg';
import residential from '../assets/cgi/residential-housing.jpg';
import educational from '../assets/cgi/educational-building.jpg';
import commercial from '../assets/cgi/commercial-interior.jpg';
import atrium from '../assets/cgi/garden-atrium.jpg';
import chalet from '../assets/cgi/winter-chalet.jpg';
import dusk from '../assets/cgi/dusk-residence.jpg';

export type Render = {
  slug: string;
  title: string;
  type: string;
  category: 'Exterior' | 'Interior';
  lighting: string;
  vibe: string;
  focus: string;
  tools: string;
  featured: boolean;
  narrative: string;
  image: ImageMetadata;
};

export const renders: Render[] = [
  {
    slug: 'mountain-house',
    title: 'Mountain House',
    type: 'Exterior',
    category: 'Exterior',
    lighting: 'Soft daylight',
    vibe: 'Warm, organic, relaxing',
    focus: 'Wood texture, natural light',
    tools: '3ds Max, V-Ray, Photoshop',
    featured: true,
    narrative:
      'Set beneath soft hillside daylight, this residential study centers on natural timber grain and open terrace depth. Warm interior glow balances cool foliage shadows so the pitched roof silhouette settles naturally into the slope.',
    image: mountainHouse,
  },
  {
    slug: 'city-corner-pavilion',
    title: 'City Corner Pavilion',
    type: 'Exterior',
    category: 'Exterior',
    lighting: 'Blue hour',
    vibe: 'Urban, vibrant, contrasting',
    focus: 'Glass refraction, warm and cold balance',
    tools: '3ds Max, V-Ray, Photoshop',
    featured: true,
    narrative:
      'Captured at blue hour to test transparency and street-level warmth against a deep twilight sky. Glazing refraction and pedestrian motion anchor the corner volume within an active urban intersection.',
    image: cityCorner,
  },
  {
    slug: 'garden-atrium',
    title: 'Garden Atrium',
    type: 'Interior',
    category: 'Interior',
    lighting: 'Soft overcast',
    vibe: 'Zen, healing, tranquil',
    focus: 'Curved glass reflection, water caustics',
    tools: '3ds Max, V-Ray, Photoshop',
    featured: true,
    narrative:
      'A quiet interior court shaped around curved glazing and reflective water. Diffused overcast daylight keeps contrast gentle while preserving subtle caustics, timber warmth, and layered greenery inside the glass drum.',
    image: atrium,
  },
  {
    slug: 'modern-library',
    title: 'Modern Library',
    type: 'Exterior',
    category: 'Exterior',
    lighting: 'Clear daylight',
    vibe: 'Raw, organic, lively',
    focus: 'Concrete texture, vegetation scattering',
    tools: '3ds Max, V-Ray, Photoshop',
    featured: true,
    narrative:
      'Stacked concrete volumes softened by multi-level planting and clear afternoon light. Care was taken with board-formed concrete micro-detail and natural vegetation scattering across stepped terraces.',
    image: modernLibrary,
  },
  {
    slug: 'winter-chalet',
    title: 'Winter Chalet',
    type: 'Interior',
    category: 'Interior',
    lighting: 'Winter overcast',
    vibe: 'Cozy, rustic, intimate',
    focus: 'Wood tactility, white balance',
    tools: '3ds Max, V-Ray, Photoshop',
    featured: true,
    narrative:
      'High-altitude living space lit with crisp winter overcast light from the valley windows. White balance is tuned so pale upholstery and warm timber cladding stay rich without muddy shadows.',
    image: chalet,
  },
  {
    slug: 'dusk-residence',
    title: 'Dusk Residence',
    type: 'Exterior',
    category: 'Exterior',
    lighting: 'Dusk',
    vibe: 'Serene, residential, premium',
    focus: 'Randomized window lighting, sky integration',
    tools: '3ds Max, V-Ray, Photoshop',
    featured: true,
    narrative:
      'Multi-story residential facade photographed at dusk with varied interior lamp temperatures across balconies. Cool evening sky tones frame the warm vertical rhythm of inhabited rooms.',
    image: dusk,
  },
  {
    slug: 'educational-building',
    title: 'Educational Building',
    type: 'Exterior · Institutional',
    category: 'Exterior',
    lighting: 'Clear daylight',
    vibe: 'Friendly, open, community-oriented',
    focus: 'Curved massing, facade rhythm',
    tools: '3ds Max, V-Ray, Photoshop',
    featured: false,
    narrative:
      'Sweeping facade panels and sunlit courtyard lawns staged under clear daylight. The camera angle emphasizes the curved elevation and alternating timber-toned cladding rhythm.',
    image: educational,
  },
  {
    slug: 'commercial-interior',
    title: 'Commercial Interior',
    type: 'Interior',
    category: 'Interior',
    lighting: 'Artificial',
    vibe: 'Clean, spacious, commercial',
    focus: 'Depth of field, material accuracy',
    tools: '3ds Max, V-Ray, Photoshop',
    featured: false,
    narrative:
      'Two-level retail concourse balanced under calibrated artificial lighting. Glass balustrades, timber soffits, and polished stone floors hold clean reflections along the main sightline.',
    image: commercial,
  },
  {
    slug: 'residential-housing',
    title: 'Residential Housing',
    type: 'Exterior · Multi-unit',
    category: 'Exterior',
    lighting: 'Clear daylight',
    vibe: 'Warm, lively, community-oriented',
    focus: 'Repetitive massing, wood texture',
    tools: '3ds Max, V-Ray, Photoshop',
    featured: false,
    narrative:
      'Grouped timber-gabled townhouses arranged along a shared green lawn. Clear daylight and subtle material variation keep repetitive massing approachable and lived-in.',
    image: residential,
  },
  {
    slug: 'industrial-complex',
    title: 'Industrial Complex',
    type: 'Exterior',
    category: 'Exterior',
    lighting: 'Clear daylight',
    vibe: 'Clean, industrial, functional',
    focus: 'Concrete texture, vegetation scattering',
    tools: '3ds Max, V-Ray, Photoshop',
    featured: false,
    narrative:
      'Logistics and industrial hall rendered with crisp daylight shadows and clean perimeter landscaping. Concrete panels, corrugated cladding, and fleet scale stay grounded and readable.',
    image: industrial,
  },
];
