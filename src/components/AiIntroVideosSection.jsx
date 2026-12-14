"use client";

import React from 'react';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import { useShouldAutoplay } from '../hooks/useShouldAutoplay';
import './AiIntroVideosSection.css';

function VideoCard({ src, webmSrc, poster, label, title, description, shouldAutoplay }) {
  const [ref, isVisible] = useInView({
    threshold: 0,
    rootMargin: '100px 0px',
    once: false,
  });

  return (
    <article ref={ref} className="ai-intro-video-card">
      {isVisible && shouldAutoplay ? (
        <video className="ai-intro-video" autoPlay muted loop playsInline preload="none">
          <source src={webmSrc} type="video/webm" />
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <img className="ai-intro-video" src={poster} alt="" loading="lazy" decoding="async" />
      )}
      <div className="ai-intro-video-overlay" />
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
  const shouldAutoplay = useShouldAutoplay();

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

        <div className={`ai-intro-videos-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <VideoCard
            src={MEDIA.aiServices.leftVideoSrc}
            webmSrc={MEDIA.aiServices.leftWebmSrc}
            poster={MEDIA.aiServices.leftPosterSrc}
            label="AI AGENTS"
            title="Assistants with a purpose"
            description="Task-focused agents designed around your knowledge, tools, and workflows."
            shouldAutoplay={shouldAutoplay}
          />
          <VideoCard
            src={MEDIA.aiServices.rightVideoSrc}
            webmSrc={MEDIA.aiServices.rightWebmSrc}
            poster={MEDIA.aiServices.rightPosterSrc}
            label="DIGITAL DELIVERY"
            title="From idea to usable software"
            description="Web and mobile development shaped around your users and how your business works."
            shouldAutoplay={shouldAutoplay}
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
