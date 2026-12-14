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
        <circle cx="12" cy="8" r="3.25" />
        <path d="M5.5 19c.5-3.1 2.8-5 6.5-5s6 1.9 6.5 5" />
        <path d="M19 4.5v5M16.5 7h5" />
      </svg>
    </a>
  );
}
