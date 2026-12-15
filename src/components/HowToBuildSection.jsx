import React from 'react';
import { SITE_DATA } from '../config/siteData';
import './HowToBuildSection.css';

export default function HowToBuildSection() {
  return (
    <section
      className="faq-section"
      id="faq-accordion"
      aria-labelledby="faq-title"
    >
      <div className="faq-container">
        <header className="faq-header">
          <h2 id="faq-title">Frequently asked questions</h2>
          <p>
            Everything you need to know about building and growing with White Sea Labs.
          </p>
        </header>

        <div className="faq-list">
          {SITE_DATA.faqs.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
