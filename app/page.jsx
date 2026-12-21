import App from '../src/App';
import JsonLd from '../src/components/JsonLd';
import { SITE_DATA } from '../src/config/siteData';
import {
  BRAND_DESCRIPTION,
  buildFaqSchema,
  buildWebPageSchema,
} from '../src/config/seo';

export const metadata = {
  title: 'WhiteSea Labs | Engineered Software, AI Solutions & Cloud Architecture',
  description: BRAND_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          path: '/',
          title: 'WhiteSea Labs | Engineered Software, AI Solutions & Cloud Architecture',
          description: BRAND_DESCRIPTION,
        })}
      />
      <JsonLd data={buildFaqSchema(SITE_DATA.faqs)} />
      <App />
    </>
  );
}
