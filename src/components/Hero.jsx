"use client";

import React, { useState } from 'react';
import { MEDIA } from '../config/media';
import './Hero.css';

export default function Hero() {
  const videos = MEDIA.hero.videos;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVideo = videos[activeIndex];

  return (
    <section id="hero" className="hero-section">
      <div className="hero-video-layer" aria-hidden="true">
        <video
          key={activeVideo.id}
          className="hero-video"
          src={activeVideo.src}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={() => setActiveIndex((index) => (index + 1) % videos.length)}
        />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content container">
        <p className="hero-eyebrow" aria-live="polite">{activeVideo.title}</p>
        <h1 className="hero-title">Digital solutions built around your business</h1>
      </div>
    </section>
  );
}
