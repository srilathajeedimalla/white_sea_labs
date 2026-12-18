"use client";

import React, { useState } from 'react';
import { SITE_DATA } from '../config/siteData';
import './BookCallForm.css';

const services = [
  'Web Application Development',
  'Mobile App Engineering (iOS & Android)',
  'AI & Workflow Automation',
  'Custom SaaS & Cloud Infrastructure',
  'UI/UX & Product Design',
  'Cybersecurity & Technical Audit',
  'Other Custom Solution',
];

const referralSources = [
  'LinkedIn',
  'Google Search',
  'Instagram',
  'YouTube',
  'Other',
];

export default function BookCallForm() {
  const [selectedService, setSelectedService] = useState('');
  const [referralSource, setReferralSource] = useState('LinkedIn');
  const [savedRequest, setSavedRequest] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData.entries());
    const service =
      values.service === 'Other Custom Solution'
        ? values.customService
        : values.service;
    const source =
      values.referralSource === 'Other'
        ? values.customReferralSource
        : values.referralSource;
    const request = {
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      businessName: values.businessName,
      service: values.service,
      service,
      source,
      website: values.website,
    };

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/book-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Your request could not be sent.');
      }

      setSavedRequest(request);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Your request could not be sent. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="book-call-page">
      <a className="book-call-back-link" href="/">
        <span aria-hidden="true">←</span> WhiteSea Labs
      </a>

      <div className="book-call-layout">
        <section className="book-call-intro" aria-labelledby="book-call-title">
          <p className="book-call-eyebrow">START THE CONVERSATION</p>
          <h1 id="book-call-title">Schedule an engineering discovery call</h1>
          <p className="book-call-description">
            Share a little about your project and request a 30-minute conversation with our team.
          </p>

          <h2>What to expect</h2>
          <ul className="book-call-benefits">
            <li>Discuss your goals, workflows, and technical requirements.</li>
            <li>Identify a practical direction for your product or automation.</li>
            <li>Get clear next steps and a considered project scope.</li>
          </ul>
        </section>

        <section className="book-call-form-panel" aria-label="Discovery call request form">
          <h2>Tell us about your project</h2>
          <p className="book-call-required-note">
            Company / business name is optional. All other fields are required.
          </p>

          {savedRequest ? (
            <div className="book-call-success" role="status">
              <h3>Request sent</h3>
              <p>
                Thank you, {savedRequest.fullName}. Your consultation request has been sent to WhiteSea Labs.
              </p>
              <button
                type="button"
                className="book-call-submit"
                onClick={() => {
                  setSavedRequest(null);
                  setReferralSource('LinkedIn');
                }}
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form className="book-call-form" onSubmit={handleSubmit}>
              <label>
                Full name
                <input
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  maxLength={120}
                  required
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="alex@example.com"
                  maxLength={254}
                  required
                />
              </label>

              <label>
                Phone number
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+1 (555) 000-0000"
                  maxLength={40}
                  required
                />
              </label>

              <label>
                Company / Business name (optional)
                <input
                  type="text"
                  name="businessName"
                  autoComplete="organization"
                  placeholder="Acme Business Corp"
                  maxLength={160}
                />
              </label>

              <label>
                Which service do you want?
                <select
                  name="service"
                  value={selectedService}
                  onChange={(event) => setSelectedService(event.target.value)}
                  required
                >
                  <option value="" disabled>Select a service...</option>
                  {services.map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </label>

              {selectedService === 'Other Custom Solution' && (
                <label>
                  Please specify your custom solution
                  <input
                    type="text"
                    name="customService"
                    maxLength={160}
                    required
                  />
                </label>
              )}

              <label>
                Where did you hear about us?
                <select
                  name="referralSource"
                  value={referralSource}
                  onChange={(event) => setReferralSource(event.target.value)}
                  required
                >
                  {referralSources.map((source) => (
                    <option key={source} value={source}>
                      {source === 'Other' ? 'Other (Specify manually)' : source}
                    </option>
                  ))}
                </select>
              </label>

              {referralSource === 'Other' && (
                <label>
                  Please specify
                  <input
                    type="text"
                    name="customReferralSource"
                    maxLength={120}
                    required
                  />
                </label>
              )}

              <label className="book-call-consent">
                <input type="checkbox" name="consent" required />
                <span>
                  I agree that WhiteSea Labs may store my details in accordance with the{' '}
                  <a href="/privacy-policy">Privacy Policy</a>.
                </span>
              </label>

              <p className="book-call-privacy">
                Your details are sent securely to WhiteSea Labs by email.
              </p>

              {submitError && <p className="book-call-error" role="alert">{submitError}</p>}

              <input
                type="text"
                name="website"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
                className="book-call-honeypot"
              />

              <button type="submit" className="book-call-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending request...' : 'Send request'} <span aria-hidden="true">→</span>
              </button>
            </form>
          )}

          <p className="book-call-email-fallback">
            To contact WhiteSea Labs directly, email{' '}
            <a href={`mailto:${SITE_DATA.contact.email}`}>{SITE_DATA.contact.email}</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
