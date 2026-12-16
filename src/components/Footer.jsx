import React from 'react';
import { SITE_DATA } from '../config/siteData';
import './Footer.css';

const footerLinks = [
  { label: 'Terms & Conditions', href: 'https://whitesealabs.com/why-us' },
  { label: 'Privacy Policy', href: 'https://whitesealabs.com/why-us' },
  { label: '100% IP Transfer', href: 'https://whitesealabs.com/why-us' },
];

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <div className="site-footer-brand-block">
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
            <p className="site-footer-tagline">
              Engineered digital products, AI automation systems, and scalable cloud architectures
              built for fast-growing businesses. 100% IP ownership guaranteed.
            </p>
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
                href="https://twitter.com/whitesealabs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.8 5.7 22H2.5l7.3-8.4L1.9 2h6.4l4.4 6.6L18.9 2Zm-1.1 18h1.7L7.4 3.9H5.6L17.8 20Z" />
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

          <div className="site-footer-columns">
            {SITE_DATA.footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2>{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>{SITE_DATA.brand.copyright}</p>
          <nav aria-label="Legal">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
