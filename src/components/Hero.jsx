"use client";

import React from 'react';
import { MEDIA } from '../config/media';
import { SITE_DATA } from '../config/siteData';
import { useShouldLoadVideo } from '../hooks/useShouldLoadVideo';
import './Hero.css';

export default function Hero() {
  const video = MEDIA.hero.video;
  const shouldLoadVideo = useShouldLoadVideo();

  return (
    <section id="hero" className="hero-section">
      <div className="hero-video-layer" aria-hidden="true">
        <img className="hero-poster" src={video.poster} alt="" fetchPriority="high" />
        {shouldLoadVideo && (
          <video
            className="hero-video"
            src={video.src}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
          />
        )}
        <div className="hero-overlay" />
      </div>

      {/* Centered Hero Copy */}
      <div className="hero-content container">
        <p className="hero-eyebrow">WEB, MOBILE, AI & SEARCH SERVICES</p>
        <h1 className="hero-title">Digital solutions built around your business</h1>
        <div className="hero-cta-group">
          <a
            href={SITE_DATA.contact.whatsapp}
            className="btn-primary hero-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            BOOK A CONSULTATION
          </a>
          <p className="hero-subtext">Bring your goals. We’ll help shape the next step.</p>
        </div>
      </div>
    </section>
  );
}
