import { SITE_DATA } from './siteData';

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || 'https://whitesealabs.com').replace(/\/+$/, '');

export const BRAND_DESCRIPTION =
  'Engineered digital products, AI automation systems, and scalable cloud architectures built for businesses.';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'WhiteSea Labs',
    url: SITE_URL,
    logo: `${SITE_URL}/assets/images/brand/white-sea-labs-mark.png`,
    description: BRAND_DESCRIPTION,
    email: SITE_DATA.contact.email,
    sameAs: [
      SITE_DATA.contact.social.linkedin,
      SITE_DATA.contact.social.instagram,
      SITE_DATA.contact.social.facebook,
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: 'WhiteSea Labs',
    description: BRAND_DESCRIPTION,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function buildWebPageSchema({ path = '/', title, description }) {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}/#webpage`,
    url,
    name: title,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
