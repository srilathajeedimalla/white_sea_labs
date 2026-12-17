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
        <path d="M21 16.7v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 4a2 2 0 0 1 2-2.2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
      </svg>
    </a>
  );
}
