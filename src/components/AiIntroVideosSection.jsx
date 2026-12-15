"use client";

import React from 'react';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import './AiIntroVideosSection.css';

function ImageCard({ image, label, title, description }) {
  return (
    <article className="ai-intro-image-card">
      <img className="ai-intro-image" src={image} alt="" loading="lazy" decoding="async" />
      <div className="ai-intro-image-overlay" />
      <div className="ai-intro-card-content">
        <span className="ai-intro-card-label">{label}</span>
        <h3 className="ai-intro-card-title">{title}</h3>
        <p className="ai-intro-card-desc">{description}</p>
      </div>
    </article>
  );
}

export default function AiIntroVideosSection() {
  const [ref, isVisible] = useInView();

  return (
    <section id="ai-services" ref={ref} className="ai-intro-section">
      <div className="container">
        <div className={`ai-intro-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="ai-intro-dots" aria-hidden="true">
            <span className="dot-lg" />
            <span className="dot-sm" />
          </div>
          <h2 className="ai-intro-title">Technology, shaped around your work</h2>
          <p className="ai-intro-subtitle">Useful products. Practical AI. Thoughtful automation.</p>
        </div>

        <div className="ai-intro-images-grid">
          <ImageCard
            image={MEDIA.aiServices.leftPosterSrc}
            label="AI AGENTS"
            title="Assistants with a purpose"
            description="Task-focused agents designed around your knowledge, tools, and workflows."
          />
          <ImageCard
            image={MEDIA.aiServices.rightPosterSrc}
            label="DIGITAL DELIVERY"
            title="From idea to usable software"
            description="Web and mobile development shaped around your users and how your business works."
          />
        </div>
        <div className={`ai-intro-bottom-content reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="ai-intro-bottom-text">
            Clear scope. Thoughtful build. Practical next steps.
          </p>
        </div>
      </div>
    </section>
  );
}
