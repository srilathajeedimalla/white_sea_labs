import React from 'react';
import { SITE_DATA } from '../config/siteData';
import './ContactButton.css';

export default function ContactButton() {
  return (
    <a
      className="contact-floating-button"
      href={SITE_DATA.contact.form}
      aria-label="Contact White Sea Labs"
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" />
      </svg>
    </a>
  );
}
