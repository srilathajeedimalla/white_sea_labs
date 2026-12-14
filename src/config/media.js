/**
 * Centralized Media Configuration for WHITE SEA LABS
 *
 * Replace any image or video by updating the file in `public/assets/...`
 * or by changing the path/order in this configuration file.
 */

export const MEDIA = {
  hero: {
    videos: [
      {
        id: 'web-applications',
        src: '/assets/videos/hero/hero-video-01.mp4',
        title: 'Web applications',
      },
      {
        id: 'mobile-applications',
        src: '/assets/videos/hero/hero-video-02.mp4',
        title: 'Mobile applications',
      },
      {
        id: 'ai-systems',
        src: '/assets/videos/hero/hero-video-03.mp4',
        title: 'AI systems & automation',
      },
      {
        id: 'seo-aeo',
        src: '/assets/videos/hero/hero-video-04.mp4',
        title: 'SEO & answer engine optimization',
      },
      {
        id: 'search-growth',
        src: '/assets/videos/hero/hero-video-05.mp4',
        title: 'Search & digital growth',
      },
      {
        id: 'product-design',
        src: '/assets/videos/hero/creative-desktop.webm',
        title: 'UI/UX & product design',
      },
    ],
  },

  gallery: [
    {
      id: 'gallery-01',
      src: '/assets/images/site/06.webp',
      alt: 'Abstract color gradients and digital light',
      title: 'Collaborative web experience',
      category: 'WEB APPLICATIONS',
      accent: '#E8DED2',
    },
    {
      id: 'gallery-02',
      src: '/assets/images/site/07.webp',
      alt: 'Abstract geometric forms in a digital composition',
      title: 'Commerce experience',
      category: 'WEB APPLICATIONS',
      accent: '#D9C8B1',
    },
    {
      id: 'gallery-03',
      src: '/assets/images/site/08.webp',
      alt: 'Sculptural steel architecture with repeating lines',
      title: 'Content-led experience',
      category: 'DIGITAL EXPERIENCES',
      accent: '#EAE6DF',
    },
    {
      id: 'gallery-04',
      src: '/assets/images/site/09.webp',
      alt: 'Geometric architectural forms in soft tones',
      title: 'Service business website',
      category: 'WEB APPLICATIONS',
      accent: '#C9B7A0',
    },
    {
      id: 'gallery-05',
      src: '/assets/images/site/10.webp',
      alt: 'Cloud-like abstract forms against a muted sky',
      title: 'Creative portfolio',
      category: 'DIGITAL EXPERIENCES',
      accent: '#DDD5C7',
    },
  ],

  madeWithGallery: [
    '/assets/images/site/11.webp',
    '/assets/images/site/12.webp',
    '/assets/images/site/13.webp',
    '/assets/images/site/14.webp',
    '/assets/images/site/15.webp',
    '/assets/images/site/16.webp',
    '/assets/images/site/17.webp',
    '/assets/images/site/18.webp',
    '/assets/images/site/19.webp',
    '/assets/images/site/20.webp',
    '/assets/images/site/21.webp',
    '/assets/images/site/22.webp',
    '/assets/images/site/23.webp',
    '/assets/images/site/24.webp',
    '/assets/images/site/25.webp',
  ],

  businessCategories: [
    {
      id: 'web-applications',
      label: 'Web Apps',
      src: '/assets/images/site/26.webp',
      alt: 'Blue and green light reflected across a digital structure',
      title: 'Web Application Development',
      subtitle: 'Custom platforms and tools shaped around your users, operations, and goals.',
    },
    {
      id: 'mobile-apps',
      label: 'Mobile Apps',
      src: '/assets/images/site/27.webp',
      alt: 'Close-up of a detailed electronic circuit board',
      title: 'Mobile App Development',
      subtitle: 'Mobile experiences designed around your product and the people who use it.',
    },
    {
      id: 'ai-agents',
      label: 'AI Agents',
      src: '/assets/images/site/28.webp',
      alt: 'Abstract luminous geometric technology',
      title: 'AI Agents',
      subtitle: 'Task-focused assistants planned around your knowledge, systems, and guardrails.',
    },
    {
      id: 'ai-automations',
      label: 'AI Automations',
      src: '/assets/images/site/29.webp',
      alt: 'Vintage computer equipment in a quiet interior',
      title: 'AI Automations',
      subtitle: 'Connect recurring tasks and business systems to reduce manual handoffs.',
    },
    {
      id: 'seo-aeo',
      label: 'SEO & AEO',
      src: '/assets/images/site/30.webp',
      alt: 'Abstract warm-toned digital light',
      title: 'SEO & AEO Optimization',
      subtitle: 'Improve how search and answer engines understand and surface your website.',
    },
  ],

  features: [
    {
      id: 'project-discovery',
      title: 'Project Discovery',
      description: 'Clarify the audience, use cases, and success criteria before build work begins.',
      src: '/assets/images/site/31.webp',
      alt: 'Minimal office lounge with a sculptural chair',
    },
    {
      id: 'interactive-prototyping',
      title: 'Interactive Prototyping',
      description: 'Use testable concepts to validate direction before committing to a full build.',
      mediaType: 'video',
      videoSrc: '/assets/videos/features/01-floating-digital-product-motion.mp4',
      src: '/assets/images/site/32.webp',
      alt: 'Modern office facade illuminated at night',
    },
    {
      id: 'system-integrations',
      title: 'System Integrations',
      description: 'Map existing tools and data flows before shaping integrations for the project.',
      src: '/assets/images/site/33.webp',
      alt: 'Warm interior wall and lamp casting soft light',
    },
    {
      id: 'technical-foundations',
      title: 'Technical Foundations',
      description: 'Choose architecture and infrastructure to fit the product’s needs and constraints.',
      src: '/assets/images/site/34.webp',
      alt: 'Quiet office corridor with glass doors',
    },
    {
      id: 'web-app-development',
      title: 'Web Application Development',
      description: 'Build custom features, interfaces, and business logic around defined user needs.',
      src: '/assets/images/site/35.webp',
      alt: 'Interior lounge with a long seating area',
    },
    {
      id: 'mobile-experiences',
      title: 'Mobile Experiences',
      description: 'Design and develop mobile products around real-world use.',
      src: '/assets/images/site/36.webp',
      alt: 'Mountain range beneath a clear sky',
    },
    {
      id: 'experience-review',
      title: 'Experience Review',
      description: 'Review key flows across devices and identify friction before launch.',
      src: '/assets/images/site/37.webp',
      alt: 'Rugged mountain ridges and open slopes',
    },
    {
      id: 'analytics-measurement',
      title: 'Analytics & Measurement',
      description: 'Use meaningful measures to understand performance and guide improvements.',
      src: '/assets/images/site/38.webp',
      alt: 'Mountain valley framed by forested slopes',
    },
    {
      id: 'workflow-design',
      title: 'Workflow Design',
      description: 'Map recurring tasks and handoffs before deciding what to automate.',
      src: '/assets/images/site/39.webp',
      alt: 'Circuit pathways seen in a close-up digital composition',
    },
    {
      id: 'search-ready-content',
      title: 'Search-Ready Content',
      description: 'Structure useful content around real questions and clear answers.',
      src: '/assets/images/site/40.webp',
      alt: 'Colorful abstract forms and light',
    },
  ],

  aiServices: {
    leftVideoSrc: '/assets/videos/ai/02-ai-prompt-typing.mp4',
    leftWebmSrc: '/assets/videos/ai/02-ai-prompt-typing.webm',
    leftPosterSrc: '/assets/images/site/41.webp',
    rightVideoSrc: '/assets/videos/ai/03-website-template-montage.mp4',
    rightWebmSrc: '/assets/videos/ai/03-website-template-montage.webm',
    rightPosterSrc: '/assets/images/site/42.webp',
  },

  trustedBusinesses: [
    {
      id: 'trusted-01',
      src: '/assets/images/site/43.webp',
      name: 'Oakhaven Ceramics',
      handle: '@oakhaven',
    },
    {
      id: 'trusted-02',
      src: '/assets/images/site/44.webp',
      name: 'Vespera Sound',
      handle: '@vesperasound',
    },
    {
      id: 'trusted-03',
      src: '/assets/images/site/45.webp',
      name: 'Kuroki Architecture',
      handle: '@kuroki.arch',
    },
    {
      id: 'trusted-04',
      src: '/assets/images/site/46.webp',
      name: 'Lumen Editorial',
      handle: '@lumeneditorial',
    },
  ],

  showcase: [
    {
      id: 'showcase-01',
      src: '/assets/images/site/47.webp',
      title: 'Solstice Magazine',
      category: 'Publishing',
      size: 'large',
      rotation: -2.5,
    },
    {
      id: 'showcase-02',
      src: '/assets/images/site/48.webp',
      title: 'Boreal Goods',
      category: 'Commerce',
      size: 'medium',
      rotation: 2,
    },
    {
      id: 'showcase-03',
      src: '/assets/images/site/49.webp',
      title: 'Clara Vance Studio',
      category: 'Portfolio',
      size: 'small',
      rotation: -1.5,
    },
    {
      id: 'showcase-04',
      src: '/assets/images/site/50.webp',
      title: 'Terra & Clay',
      category: 'Craft',
      size: 'medium',
      rotation: 1.8,
    },
    {
      id: 'showcase-05',
      src: '/assets/images/site/51.webp',
      title: 'Monolith Audio',
      category: 'Hardware',
      size: 'large',
      rotation: -1.2,
    },
    {
      id: 'showcase-06',
      src: '/assets/images/site/52.webp',
      title: 'Forma Collective',
      category: 'Design',
      size: 'small',
      rotation: 2.4,
    },
  ],

};
