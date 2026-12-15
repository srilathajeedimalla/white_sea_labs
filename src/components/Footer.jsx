import React from 'react';
import { SITE_DATA } from '../config/siteData';
import './Footer.css';

const footerLinks = [
  { label: 'Services', href: '#grow-business' },
  { label: 'Our approach', href: '#platform-features' },
  { label: 'FAQs', href: '#faq-accordion' },
  { label: 'AI services', href: '#ai-services' },
];

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="site-footer-inner">
        <div className="site-footer-main">
          <a href="#hero" className="site-footer-brand">
            <img
              src="/assets/images/brand/white-sea-labs-mark.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            />
            <span>{SITE_DATA.brand.name}</span>
          </a>
          <p className="site-footer-tagline">{SITE_DATA.brand.tagline}</p>

          <div className="site-footer-cta">
            <h2>Let’s build what’s next together.</h2>
            <a href={SITE_DATA.contact.form} className="site-footer-button">
              Book a consultation <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="site-footer-links">
          <nav aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="site-footer-email" href={`mailto:${SITE_DATA.contact.email}`}>
            {SITE_DATA.contact.email}
          </a>
          <nav className="site-footer-socials" aria-label="Social media">
            <a
              href={SITE_DATA.contact.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className="site-footer-instagram-dot" cx="17.5" cy="6.5" r="0.75" />
              </svg>
            </a>
            <a
              href={SITE_DATA.contact.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
              </svg>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
