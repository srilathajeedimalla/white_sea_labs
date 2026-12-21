import BookCallForm from '../../src/components/BookCallForm';
import JsonLd from '../../src/components/JsonLd';
import {
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from '../../src/config/seo';

const title = 'Book an Engineering Discovery Call';
const description =
  'Tell WhiteSea Labs about your project and request a 30-minute engineering discovery call for web, mobile, AI, or SEO/AEO/GEO.';

export const metadata = {
  title,
  description,
  alternates: {
    canonical: '/book-a-call',
  },
  openGraph: {
    title: `${title} | WhiteSea Labs`,
    description,
    url: '/book-a-call',
  },
};

export default function BookCallPage() {
  return (
    <>
      <JsonLd data={buildWebPageSchema({ path: '/book-a-call', title, description })} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Book a Call', path: '/book-a-call' },
        ])}
      />
      <BookCallForm />
    </>
  );
}
