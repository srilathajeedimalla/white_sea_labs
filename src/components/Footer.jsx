
import React from 'react';
import { SITE_DATA } from '../config/siteData';
import './Footer.css';

const footerGroups = [
  {
    title: 'Services',
    groups: [
      {
        links: [
          'Web Applications',
          'Mobile Apps',
          'AI Agents',
          'AI Automations',
          'SEO & AEO',
        ],
      },
    ],
  },
  {
    title: 'Capabilities',
    groups: [
      {
        links: [
          'Product Discovery',
          'Digital Experiences',
          'System Integrations',
          'Workflow Design',
          'Search Foundations',
        ],
      },
    ],
  },
  {
    title: 'Our Approach',
    groups: [
      {
        links: [
          'How We Work',
          'Frequently Asked Questions',
          'Start a Project',
        ],
      },
    ],
  },
  {
    title: 'White Sea Labs',
    groups: [
      {
        links: [
          'What We Do',
          'AI Services',
          'Book a Consultation',
          'Instagram',
          'LinkedIn',
          SITE_DATA.contact.email,
        ],
      },
    ],
  },
];

const footerLinks = {
  'Web Applications': '#grow-business',
  'Mobile Apps': '#grow-business',
  'AI Agents': '#grow-business',
  'AI Automations': '#grow-business',
  'SEO & AEO': '#grow-business',
  'Product Discovery': '#platform-features',
  'Digital Experiences': '#platform-features',
  'System Integrations': '#platform-features',
  'Workflow Design': '#platform-features',
  'Search Foundations': '#platform-features',
  'How We Work': '#how-to-build-accordion',
  'Frequently Asked Questions': '#faq-accordion',
  'Start a Project': '#support-accordion',
  'What We Do': '#grow-business',
  'AI Services': '#ai-services',
  'Book a Consultation': SITE_DATA.contact.whatsapp,
  Instagram: SITE_DATA.contact.social.instagram,
  LinkedIn: SITE_DATA.contact.social.linkedin,
  [SITE_DATA.contact.email]: `mailto:${SITE_DATA.contact.email}`,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="reference-footer" id="footer">

      <div className="reference-footer-inner">

        {/* BRAND AREA */}

        <div className="reference-footer-brand">

          <a href="#hero" className="reference-footer-logo">
            <img
              className="reference-footer-logo-image"
              src="/assets/images/brand/white-sea-labs-mark.png"
              alt=""
              loading="lazy"
              decoding="async"
            />

            <span>WHITE SEA LABS</span>
          </a>

          <h2>Digital work, built around your goals.</h2>

        </div>

        {/* FOOTER NAVIGATION */}

        <div className="reference-footer-columns">

          {footerGroups.map((column) => (
            <div
              className="reference-footer-column"
              key={column.title}
            >

              <h3 className="reference-footer-heading">
                {column.title}
              </h3>

              {column.groups.map((group, index) => (
                <div
                  className="reference-footer-link-group"
                  key={`${column.title}-${index}`}
                >

                  {group.heading && (
                    <h4 className="reference-footer-subheading">
                      {group.heading}
                    </h4>
                  )}

                  <ul>
                    {group.links.map((label) => {
                      const href = footerLinks[label] || '#footer';
                      const isExternal = href.startsWith('https://');
                      return (
                        <li key={label}>
                          <a
                            href={href}
                            className="reference-footer-link"
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noopener noreferrer' : undefined}
                          >
                            {label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>

                </div>
              ))}

            </div>
          ))}

        </div>

      </div>

      {/* BOTTOM FOOTER */}

      <div className="reference-footer-bottom">

        <div className="reference-footer-accreditation">
          <img
            className="footer-accreditation-logo"
            src="/assets/images/brand/white-sea-labs-mark.png"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <p>
            WHITE SEA LABS
            <br />
            Web, mobile, AI, automation, and search.
          </p>
        </div>

        <p className="reference-footer-copyright">
          © {currentYear} WHITE SEA LABS. All rights reserved.
          <span> Built with purpose.</span>
        </p>

      </div>

    </footer>
  );
}
