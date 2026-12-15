
"use client";

import React, { useEffect, useState } from 'react';
import { SITE_DATA } from '../config/siteData';
import './HowToBuildSection.css';

export default function HowToBuildSection() {
  const [openSection, setOpenSection] = useState(null);

  useEffect(() => {
    const sectionsByHash = {
      '#how-to-build-accordion': 'how-to-build',
      '#faq-accordion': 'faq',
      '#support-accordion': 'support',
    };

    const openLinkedSection = () => {
      const section = sectionsByHash[window.location.hash];
      if (section) setOpenSection(section);
    };

    openLinkedSection();
    window.addEventListener('hashchange', openLinkedSection);
    return () => window.removeEventListener('hashchange', openLinkedSection);
  }, []);

  const toggleSection = (section) => {
    setOpenSection((current) =>
      current === section ? null : section
    );
  };

  const sections = [
    {
      id: 'how-to-build',
      title: 'How We Work',
    },
    {
      id: 'faq',
      title: 'Frequently asked questions',
    },
    {
      id: 'support',
      title: 'Starting a Project',
    },
  ];

  return (
    <section className="bottom-accordion-section">
      <div className="bottom-accordion-container">

        {sections.map((section) => {
          const isOpen = openSection === section.id;

          return (
            <div
              className={`bottom-accordion-item ${isOpen ? 'is-open' : ''
                }`}
              key={section.id}
              id={`${section.id}-accordion`}
            >
              <button
                className="bottom-accordion-trigger"
                type="button"
                onClick={() => toggleSection(section.id)}
                aria-expanded={isOpen}
                aria-controls={`${section.id}-content`}
              >
                <span>{section.title}</span>

                <span className="bottom-accordion-icon">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              <div
                id={`${section.id}-content`}
                className="bottom-accordion-content"
                hidden={!isOpen}
              >

                {section.id === 'how-to-build' && (
                  <div className="accordion-inner-content">
                    <p className="accordion-intro">
                      A clear process keeps each project focused, from discovery through launch.
                    </p>

                    <div className="accordion-steps">
                      {SITE_DATA.tutorialSteps.map((item) => (
                        <div
                          className="accordion-step"
                          key={item.step}
                        >
                          <span className="accordion-step-number">
                            {item.step}
                          </span>

                          <div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {section.id === 'faq' && (
                  <div className="accordion-inner-content">
                    <p className="accordion-intro">
                      Everything you need to know about
                      building and growing with White Sea Labs.
                    </p>

                    <div className="accordion-faq-list">
                      {SITE_DATA.faqs.map((item) => (
                        <details
                          className="accordion-faq-item"
                          key={item.question}
                        >
                          <summary>
                            <span>{item.question}</span>
                            <span className="accordion-faq-icon" aria-hidden="true" />
                          </summary>
                          <p>{item.answer}</p>
                        </details>
                      ))}
                    </div>
                  </div>
                )}

                {section.id === 'support' && (
                  <div className="accordion-inner-content">
                    <p className="accordion-intro">
                      Outline your goals, users, and constraints to identify the right service and a practical scope.
                    </p>

                    <div className="accordion-support-actions">
                      <a
                        href={SITE_DATA.contact.form}
                      >
                        Book a consultation →
                      </a>

                      <a href="#grow-business">
                        Explore services →
                      </a>

                      <a href="#faq-accordion">
                        Read FAQs →
                      </a>
                    </div>
                  </div>
                )}

              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}
