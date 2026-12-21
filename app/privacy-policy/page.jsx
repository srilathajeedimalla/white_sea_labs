import PrivacyPolicy from '../../src/components/PrivacyPolicy';
import JsonLd from '../../src/components/JsonLd';
import {
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from '../../src/config/seo';

const title = 'Privacy Policy';
const description =
  'Learn what information WhiteSea Labs collects through this website, how it is used, and how to contact us about your privacy and NDA protection.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: `${title} | WhiteSea Labs`,
    description,
    url: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={buildWebPageSchema({ path: '/privacy-policy', title, description })} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ])}
      />
      <PrivacyPolicy />
    </>
  );
}
