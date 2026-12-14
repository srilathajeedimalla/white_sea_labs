
"use client";

import React from 'react';
import { useInView } from '../hooks/useInView';
import { useShouldLoadVideo } from '../hooks/useShouldLoadVideo';
import { SITE_DATA } from '../config/siteData';
import './FinalCtaSection.css';

export default function FinalCtaSection() {
  const [ref, isVisible] = useInView();
  const shouldLoadVideo = useShouldLoadVideo();

  return (
    <section
      id="cta"
      ref={ref}
      className="cta-section"
    >
      {isVisible && shouldLoadVideo ? (
        <video
          className="cta-background-video"
          poster="/assets/images/site/52.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        >
          <source src="/assets/videos/cta/cta-background.mp4" type="video/mp4" />
        </video>
      ) : (
        <img
          className="cta-background-poster"
          src="/assets/images/site/52.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
      )}

      <div className="cta-video-overlay" />

      {/* CENTER CONTENT */}

      <div className="cta-content-wrapper">
        <div
          className={`cta-inner ${isVisible ? 'is-visible' : ''
            }`}
        >
          <h2 className="cta-title">
              Let’s build what’s next
              <span> together</span>
          </h2>

          <p className="cta-subtitle">
              Bring us your goal. We’ll help shape a practical path forward.
          </p>

          <a
            href={SITE_DATA.contact.whatsapp}
            className="cta-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            BOOK A CONSULTATION
          </a>
        </div>
      </div>
    </section>
  );
}
