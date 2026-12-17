export const SITE_DATA = {
  brand: {
    name: 'WHITE SEA LABS',
    tagline: 'Digital work, built around your goals.',
    copyright: '© 2026 White Sea Labs. All rights reserved.',
  },

  contact: {
    email: 'support@whitesealabs.com',
    form: '/book-a-call',
    social: {
      instagram: 'https://www.instagram.com/whitesealabs/',
      linkedin: 'https://www.linkedin.com/company/whitesealabs/',
    },
  },

  navLinks: [
    {
      label: 'SERVICES',
      href: '#grow-business',
      columns: [
        {
          heading: 'WEB & MOBILE',
          links: [
            { label: 'Web Applications', href: '#grow-business' },
            { label: 'Mobile Apps', href: '#grow-business' },
          ],
        },
        {
          heading: 'AI SYSTEMS',
          links: [
            { label: 'AI Agents', href: '#grow-business' },
            { label: 'AI Automations', href: '#grow-business' },
          ],
        },
        {
          heading: 'SEARCH & GROWTH',
          links: [
            { label: 'SEO, AEO & GEO', href: '#grow-business' },
          ],
        },
      ],
    },
    {
      label: 'OUR APPROACH',
      href: '#platform-features',
      columns: [
        {
          heading: 'DELIVERY',
          links: [
            { label: 'Discovery & Scope', href: '#platform-features' },
            { label: 'Design & Development', href: '#platform-features' },
            { label: 'Launch & Improvement', href: '#platform-features' },
          ],
        },
        {
          heading: 'GET STARTED',
          links: [
            { label: 'Frequently Asked Questions', href: '#faq-accordion' },
            { label: 'Book a Consultation', href: '/book-a-call' },
          ],
        },
      ],
    },
    {
      label: 'TESTIMONIALS',
      href: '#ai-services',
      columns: [
        {
          heading: 'CLIENTS',
          links: [
            { label: 'Clients', href: '#ai-services' },
          ],
        },
      ],
    },
    {
      label: 'ABOUT',
      href: '#trusted',
      columns: [
        {
          heading: 'WHITE SEA LABS',
          links: [
            { label: 'What We Do', href: '#grow-business' },
            { label: 'Our Approach', href: '#platform-features' },
          ],
        },
        {
          heading: 'START HERE',
          links: [
            { label: 'FAQs', href: '#faq-accordion' },
            { label: 'Book a Consultation', href: '/book-a-call' },
          ],
        },
      ],
    },
  ],

  statistics: {
    intro: 'Each engagement moves through three clear stages.',
    items: [
      { id: 'discover', target: 1, prefix: '0', suffix: '', label: 'Understand the goal' },
      { id: 'build', target: 2, prefix: '0', suffix: '', label: 'Design and develop' },
      { id: 'improve', target: 3, prefix: '0', suffix: '', label: 'Launch and refine' },
    ],
  },

  tutorialSteps: [
    {
      step: '01',
      title: 'Discover',
      description: 'We learn about your users, business goals, constraints, and what success needs to look like.',
    },
    {
      step: '02',
      title: 'Shape the Solution',
      description: 'We map the experience, technical approach, and delivery plan before build work.',
    },
    {
      step: '03',
      title: 'Build & Refine',
      description: 'We build and test your web or mobile product, AI workflows, integrations, and search improvements, refining the details with feedback.',
    },
    {
      step: '04',
      title: 'Deliver & Improve',
      description: 'We prepare the agreed work for launch, review results, and feed what we learn into the next discovery.',
    },
  ],

  faqs: [
    {
      question: 'What is White Sea Labs?',
      answer:
        'White Sea Labs helps businesses build effective digital experiences with custom web and mobile applications, AI agents, and workflow automation. We also improve online visibility through SEO, AEO (Answer Engine Optimization), and GEO (Generative Engine Optimization), tailoring each engagement to your goals, users, and operations.',
    },
    {
      question: 'What services does White Sea Labs offer?',
      answer:
        'Our services include web application development, mobile app development, AI agents, AI automations, and SEO, AEO, and GEO optimization.',
    },
    {
      question: 'Can you help with an existing product or website?',
      answer:
        'We can discuss the current experience and identify whether development, automation, or search optimization is the right fit.',
    },
    {
      question: 'Can AI be connected to our existing workflows?',
      answer:
        'For AI agent and automation work, we first map the tasks, tools, and boundaries involved, then define an appropriate solution.',
    },
  ],

  footerColumns: [
    {
      title: 'Services',
      links: [
        { label: 'Web Application Development', href: '#grow-business' },
        { label: 'Mobile App Development', href: '#grow-business' },
        { label: 'AI & Workflow Automation', href: '#grow-business' },
        { label: 'Cloud Architecture & DevOps', href: '#grow-business' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About White Sea Labs', href: '#trusted' },
        { label: 'Our Approach', href: '#platform-features' },
        { label: 'Frequently Asked Questions', href: '#faq-accordion' },
        { label: 'Testimonials', href: '#ai-services' },
      ],
    },
    {
      title: 'Resources & Engagement',
      links: [
        { label: 'Book an Engineering Call', href: '/book-a-call' },
        { label: 'Engineering Services', href: '#grow-business' },
        { label: 'Client Confidentiality & NDA', href: 'https://whitesealabs.com/why-us' },
      ],
    },
  ],
};
