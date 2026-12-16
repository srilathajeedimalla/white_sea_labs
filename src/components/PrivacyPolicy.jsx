import React from 'react';
import { SITE_DATA } from '../config/siteData';
import './PrivacyPolicy.css';

const policySections = [
  { id: 'information', label: 'Information we collect' },
  { id: 'use', label: 'How we use information' },
  { id: 'providers', label: 'Service providers and links' },
  { id: 'cookies', label: 'Cookies and analytics' },
  { id: 'retention', label: 'Retention and security' },
  { id: 'rights', label: 'Your privacy choices' },
  { id: 'children', label: 'Children' },
  { id: 'changes', label: 'Changes and contact' },
];

export default function PrivacyPolicy() {
  return (
    <main className="privacy-policy-page">
      <div className="privacy-policy-topbar">
        <a className="privacy-policy-home" href="/">
          <img
            src="/assets/images/brand/white-sea-labs-mark.webp"
            alt=""
            width="40"
            height="40"
          />
          <span>{SITE_DATA.brand.name}</span>
        </a>
        <a className="privacy-policy-back" href="/">
          <span aria-hidden="true">←</span> Back to website
        </a>
      </div>

      <article className="privacy-policy-content">
        <header className="privacy-policy-heading">
          <p className="privacy-policy-eyebrow">YOUR INFORMATION</p>
          <h1>Privacy policy</h1>
          <p className="privacy-policy-lead">
            This policy explains what information White Sea Labs handles when you visit this
            website or send us a consultation request.
          </p>
          <p className="privacy-policy-updated">
            Last updated <time dateTime="2026-12-16">December 16, 2026</time>
          </p>
        </header>

        <nav className="privacy-policy-toc" aria-label="Privacy policy sections">
          {policySections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </nav>

        <div className="privacy-policy-sections">
          <section id="information">
            <h2>Information we collect</h2>
            <p>
              If you use the consultation form, we receive your name, email address, phone
              number, requested service, and referral source. Your business name is optional.
              We also receive information you choose to include when contacting us directly.
            </p>
            <p>
              The hosting environment may create technical logs, such as your IP address,
              requested page, request time, and browser or device details, to deliver and
              protect the website. The exact data and retention period depend on the hosting
              provider and deployment configuration.
            </p>
            <p>
              Please do not include sensitive personal information in a consultation request.
              You can choose not to provide optional information; required form fields are
              needed to send a request.
            </p>
          </section>

          <section id="use">
            <h2>How we use information</h2>
            <ul>
              <li>To respond to your enquiry and arrange a consultation.</li>
              <li>To understand the service you are interested in and how you found us.</li>
              <li>To operate, troubleshoot, and protect the website and its form.</li>
              <li>To meet legal obligations and handle legitimate business records.</li>
            </ul>
            <p>
              The website application does not store consultation requests in its own
              database. Form submissions are sent by email to the configured White Sea Labs
              consultation inbox.
            </p>
            <p>
              Where applicable law requires a legal basis, we process information to take
              steps at your request before a possible agreement, for legitimate interests
              such as responding to enquiries and protecting the website, or to meet legal
              obligations, depending on the purpose.
            </p>
          </section>

          <section id="providers">
            <h2>Service providers and external links</h2>
            <p>
              The consultation form uses Resend to deliver submitted information by email.
              Resend processes that information to provide the delivery service and may handle
              it under its own privacy policy. The website also requests typefaces from Google
              Fonts; when your browser downloads them, Google may receive connection details
              such as your IP address and font request.
            </p>
            <p>
              We use hosting and infrastructure providers to make the website available. Those
              providers may process technical request data for delivery, reliability, and
              security. We do not sell personal information or use it for targeted advertising.
            </p>
            <p>
              The website links to social networks and other external sites. If you follow
              those links, the destination provider handles your information under its own
              privacy practices.
            </p>
            <ul className="privacy-policy-external-links">
              <li>
                <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
                  Resend privacy policy
                </a>
              </li>
              <li>
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                  Google privacy policy
                </a>
              </li>
            </ul>
          </section>

          <section id="cookies">
            <h2>Cookies and analytics</h2>
            <p>
              The website application currently does not set analytics or advertising cookies
              and does not use advertising pixels or an analytics platform. Hosting, browser,
              and network services may still process technical information needed to deliver
              and secure the website.
            </p>
          </section>

          <section id="retention">
            <h2>Retention and security</h2>
            <p>
              We keep enquiry information for as long as needed to respond, manage a resulting
              business relationship, meet legal obligations, and address security or
              operational needs. Email and infrastructure providers may retain related data
              under their own settings and policies.
            </p>
            <p>
              We take reasonable steps to protect information, but no internet transmission or
              storage method can be guaranteed completely secure. Some service providers may
              process information in countries other than the one where you live; where
              required, appropriate safeguards apply.
            </p>
          </section>

          <section id="rights">
            <h2>Your privacy choices</h2>
            <p>
              Depending on your location and applicable law, you may be able to request access
              to, correction of, or deletion of your personal information, or object to or
              restrict certain processing. To make a request, email{' '}
              <a href={`mailto:${SITE_DATA.contact.email}`}>{SITE_DATA.contact.email}</a>. We
              may need to verify your identity before responding. You may also have the right
              to complain to your local data protection authority.
            </p>
          </section>

          <section id="children">
            <h2>Children</h2>
            <p>
              This website is intended for businesses and is not designed for children. If you
              believe a child has sent us personal information, contact us so we can review
              and address the request.
            </p>
          </section>

          <section id="changes">
            <h2>Changes and contact</h2>
            <p>
              We may update this policy when the website or our practices change. The latest
              version and its update date will appear on this page.
            </p>
            <p>
              For privacy questions or requests, contact White Sea Labs at{' '}
              <a href={`mailto:${SITE_DATA.contact.email}`}>{SITE_DATA.contact.email}</a>.
            </p>
          </section>
        </div>

        <a className="privacy-policy-return" href="/">
          Return to White Sea Labs <span aria-hidden="true">→</span>
        </a>
      </article>
    </main>
  );
}
