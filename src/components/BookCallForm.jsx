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
  'Friend / Referral',
  'Twitter / X',
  'Other',
];

const STORAGE_KEY = 'whitesea_crm_submissions';

export default function BookCallForm() {
  const [referralSource, setReferralSource] = useState('LinkedIn');
  const [savedRequest, setSavedRequest] = useState(null);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData.entries());
    const source =
      values.referralSource === 'Other'
        ? values.customReferralSource
        : values.referralSource;
    const now = new Date();
    const submittedAt = [
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`,
      `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    ].join(' ');
    const request = {
      id: `sub_${Date.now()}`,
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      businessName: values.businessName,
      service: values.service,
      source,
      submittedAt,
      status: 'New',
    };

    let requests = [];
    try {
      const storedRequests = window.localStorage.getItem(STORAGE_KEY);
      if (storedRequests) {
        const parsedRequests = JSON.parse(storedRequests);
        if (!Array.isArray(parsedRequests)) {
          setSubmitError('Saved form data could not be read. Please clear this site’s saved data and try again.');
          return;
        }
        requests = parsedRequests;
      }
    } catch (error) {
      if (error instanceof SyntaxError || error instanceof DOMException) {
        setSubmitError('This browser could not access saved form data. Check browser storage settings and try again.');
        return;
      }
      throw error;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([request, ...requests]));
    } catch (error) {
      if (error instanceof DOMException) {
        setSubmitError('Your request could not be saved in this browser. Check available storage and try again.');
        return;
      }
      throw error;
    }

    setSubmitError('');
    setSavedRequest(request);
  };

  return (
    <main className="book-call-page">
      <a className="book-call-back-link" href="/">
        <span aria-hidden="true">←</span> White Sea Labs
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
          <p className="book-call-required-note">All fields are required.</p>

          {savedRequest ? (
            <div className="book-call-success" role="status">
              <h3>Request saved on this device</h3>
              <p>
                Thank you, {savedRequest.fullName}. Your details are saved in this browser only;
                they have not been sent to White Sea Labs.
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
              Company / Business name
              <input
                type="text"
                name="businessName"
                autoComplete="organization"
                placeholder="Acme Business Corp"
                maxLength={160}
                required
              />
            </label>

            <label>
              Which service do you want?
              <select name="service" defaultValue="" required>
                <option value="" disabled>Select a service...</option>
                {services.map((service) => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
            </label>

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

            <p className="book-call-privacy">
              Your details are saved in this browser only and are not sent to White Sea Labs.
            </p>

            {submitError && <p className="book-call-error" role="alert">{submitError}</p>}

            <button type="submit" className="book-call-submit">
              Save request <span aria-hidden="true">→</span>
            </button>
          </form>
          )}

          <p className="book-call-email-fallback">
            To contact White Sea Labs directly, email{' '}
            <a href={`mailto:${SITE_DATA.contact.email}`}>{SITE_DATA.contact.email}</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
