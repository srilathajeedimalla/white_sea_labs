/**
 * Centralized Media Configuration for WHITESEA LABS
 *
 * Replace any image or video by updating the file in `public/assets/...`
 * or by changing the path/order in this configuration file.
 */

export const MEDIA = {
  hero: {
    videos: [
      {
        id: 'web-applications',
        src: '/assets/videos/hero/hero-video-01-vp9.webm',
        title: 'Web applications',
      },
      {
        id: 'mobile-applications',
        src: '/assets/videos/hero/hero-video-02-vp9.webm',
        title: 'Mobile applications',
      },
      {
        id: 'ai-systems',
        src: '/assets/videos/hero/hero-video-03-vp9.webm',
        title: 'AI systems & automation',
      },
      {
        id: 'seo-aeo',
        src: '/assets/videos/hero/hero-video-04-vp9.webm',
        title: 'SEO & answer engine optimization',
      },
      {
        id: 'search-growth',
        src: '/assets/videos/hero/hero-video-05-vp9.webm',
        title: 'Search & digital growth',
      },
      {
        id: 'product-design',
        src: '/assets/videos/hero/creative-desktop-vp9.webm',
        title: 'UI/UX & product design',
      },
    ],
  },

  ctaVideo: {
    src: '/assets/videos/cta/cta-background-vp9.webm',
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
      title: 'Ecommerce experience',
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
      label: 'SEO, AEO & GEO',
      src: '/assets/images/site/30.webp',
      alt: 'Abstract warm-toned digital light',
      title: 'SEO, AEO & GEO Optimization',
      subtitle: 'Improve how search engines, answer engines, and generative AI surface your website.',
    },
    {
      id: 'business-solutions',
      label: 'Business Solutions',
      src: '/assets/images/business/business-01.jpg',
      alt: 'Custom ERP, CRM, and internal business systems',
      title: 'Business Solutions',
      subtitle: 'Custom ERP/CRM systems, internal tools, and operational data hubs.',
    },
    {
      id: 'digital-products',
      label: 'Digital Products',
      src: '/assets/images/business/business-02.jpg',
      alt: 'Scalable SaaS and digital product architecture',
      title: 'Digital Products',
      subtitle: 'Rapid MVPs, interactive prototypes, and scalable SaaS architectures.',
    },
    {
      id: 'cloud-devops',
      label: 'Cloud & DevOps',
      src: '/assets/images/business/business-03.jpg',
      alt: 'Cloud infrastructure and CI/CD pipelines',
      title: 'Cloud Architecture & DevOps',
      subtitle: 'CI/CD pipelines, Kubernetes, and high-availability cloud infrastructure.',
    },
    {
      id: 'ui-ux-design',
      label: 'UI/UX Design',
      src: '/assets/images/business/business-04.jpg',
      alt: 'UI/UX and product design systems',
      title: 'UI/UX & Product Design',
      subtitle: 'Interactive prototypes, design systems, and polished user experiences.',
    },
    {
      id: 'api-integrations',
      label: 'API Integrations',
      src: '/assets/images/business/business-05.jpg',
      alt: 'API and system integration architecture',
      title: 'API & System Integration',
      subtitle: 'REST/GraphQL APIs, resilient webhooks, and third-party data synchronization.',
    },
    {
      id: 'cyber-security',
      label: 'Cyber Security',
      src: '/assets/images/business/business-06.jpg',
      alt: 'Zero-trust security and application hardening',
      title: 'Cyber Security & Hardening',
      subtitle: 'Zero-trust security architecture, OWASP hardening, and compliance readiness.',
    },
  ],

  features: [
    {
      id: 'project-discovery',
      title: 'Project Discovery',
      description: 'Clarify the audience, use cases, and success criteria before build work begins.',
      src: '/assets/images/site/31.webp',
      alt: 'Colleagues reviewing a dashboard together',
    },
    {
      id: 'interactive-prototyping',
      title: 'Interactive Prototyping',
      description: 'Use testable concepts to validate direction before committing to a full build.',
      src: '/assets/images/site/32.webp',
      alt: 'Hand-drawn interface wireframes on paper',
    },
    {
      id: 'system-integrations',
      title: 'System Integrations',
      description: 'Map existing tools and data flows before shaping integrations for the project.',
      src: '/assets/images/site/33.webp',
      alt: 'Developers collaborating at computer workstations',
    },
    {
      id: 'technical-foundations',
      title: 'Technical Foundations',
      description: 'Choose architecture and infrastructure to fit the product’s needs and constraints.',
      src: '/assets/images/features/feature-07.jpg',
      alt: 'Network cables connected across a data-center server rack',
    },
    {
      id: 'web-app-development',
      title: 'Web Application Development',
      description: 'Build custom features, interfaces, and business logic around defined user needs.',
      src: '/assets/images/features/feature-06.jpg',
      alt: 'Source code displayed on a computer screen',
    },
    {
      id: 'mobile-experiences',
      title: 'Mobile Experiences',
      description: 'Design and develop mobile products around real-world use.',
      src: '/assets/images/site/37.webp',
      alt: 'A smartphone displaying a collection of mobile app interfaces',
    },
    {
      id: 'experience-review',
      title: 'Experience Review',
      description: 'Review key flows across devices and identify friction before launch.',
      src: '/assets/images/site/19.webp',
      alt: 'A designer reviewing a website on a desktop computer',
    },
    {
      id: 'analytics-measurement',
      title: 'Analytics & Measurement',
      description: 'Use meaningful measures to understand performance and guide improvements.',
      src: '/assets/images/site/30.webp',
      alt: 'An analytics dashboard with charts displayed on a laptop',
    },
    {
      id: 'workflow-design',
      title: 'Workflow Design',
      description: 'Map recurring tasks and handoffs before deciding what to automate.',
      src: '/assets/images/site/06.webp',
      alt: 'A team mapping ideas and tasks around a project table',
    },
    {
      id: 'search-ready-content',
      title: 'Search-Ready Content',
      description: 'Structure useful content around real questions and clear answers.',
      src: '/assets/images/site/26.webp',
      alt: 'Website pages displayed on a laptop screen',
    },
  ],

  aiServices: {
    leftPosterSrc: '/assets/images/site/41.webp',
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
