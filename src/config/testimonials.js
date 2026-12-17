export const APPROVED_TESTIMONIALS = [];

export const GLOBE_MARKER_PORTRAITS = [
  { src: '/assets/images/site/36.webp', position: '52% 42%' },
  { src: '/assets/images/site/40.webp', position: '42% 42%' },
  { src: '/assets/images/site/19.webp', position: '70% 45%' },
  { src: '/assets/images/site/28.webp', position: '76% 38%' },
  { src: '/assets/images/site/09.webp', position: '30% 42%' },
];

// Demo coordinates only; they do not represent client or customer locations.
export const DEVELOPMENT_SAMPLE_TESTIMONIALS = [
  {
    id: 'web-applications',
    quote: 'Custom platforms built around your users and operations.',
    service: 'Web application development',
    image: '/assets/images/site/26.webp',
    markerImage: GLOBE_MARKER_PORTRAITS[0].src,
    markerImagePosition: GLOBE_MARKER_PORTRAITS[0].position,
    marker: 'Preview marker 1',
    lat: 16,
    lng: 24,
  },
  {
    id: 'mobile-apps',
    quote: 'Mobile products designed for the people who use them.',
    service: 'Mobile app development',
    image: '/assets/images/site/27.webp',
    markerImage: GLOBE_MARKER_PORTRAITS[1].src,
    markerImagePosition: GLOBE_MARKER_PORTRAITS[1].position,
    marker: 'Preview marker 2',
    lat: -12,
    lng: 82,
  },
  {
    id: 'ai-agents',
    quote: 'AI assistants designed around your knowledge and workflows.',
    service: 'AI agents',
    image: '/assets/images/site/28.webp',
    markerImage: GLOBE_MARKER_PORTRAITS[2].src,
    markerImagePosition: GLOBE_MARKER_PORTRAITS[2].position,
    marker: 'Preview marker 3',
    lat: 29,
    lng: 144,
  },
  {
    id: 'automation',
    quote: 'Connect recurring tasks and business systems.',
    service: 'AI automations',
    image: '/assets/images/site/29.webp',
    markerImage: GLOBE_MARKER_PORTRAITS[3].src,
    markerImagePosition: GLOBE_MARKER_PORTRAITS[3].position,
    marker: 'Preview marker 4',
    lat: -28,
    lng: -112,
  },
  {
    id: 'search',
    quote: 'Improve visibility across search and AI results.',
    service: 'SEO, AEO, and GEO optimization',
    image: '/assets/images/site/30.webp',
    markerImage: GLOBE_MARKER_PORTRAITS[4].src,
    markerImagePosition: GLOBE_MARKER_PORTRAITS[4].position,
    marker: 'Preview marker 5',
    lat: 42,
    lng: -52,
  },
];
