
"use client";

import React from 'react';
import { useInView } from '../hooks/useInView';
import { SITE_DATA } from '../config/siteData';
import './AIBuilderSection.css';

export default function AIBuilderSection() {
  const [ref, isVisible] = useInView();

  return (
    <section
      id="ai-builder"
      ref={ref}
      className="ai-section domain-hero-section"
    >
      <div className="domain-hero-content">

        <div className={`domain-hero-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <h2 className="domain-hero-title">
            Have a digital project in mind?
          </h2>
          <p className="domain-hero-description">
            Tell us what you want to build, streamline, or improve. We’ll help shape a practical next step.
          </p>
        </div>

        <div className={`domain-hero-search-wrapper reveal ${isVisible ? 'is-visible' : ''}`}>
          <a
            className="btn-primary domain-hero-cta"
            href={SITE_DATA.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a consultation
          </a>
          <p className="domain-transfer-text">
            See what to expect{' '}
            <a href="#how-to-build-accordion">
              from our process
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
