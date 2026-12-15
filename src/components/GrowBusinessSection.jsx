"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import './GrowBusinessSection.css';

export default function GrowBusinessSection() {
  const categories = MEDIA.businessCategories;
  const total = categories.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ref, isVisible] = useInView();
  const touchStartX = useRef(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(goNext, 4500);
    return () => clearInterval(timer);
  }, [isPlaying, goNext]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const getPositionClass = (idx) => {
    if (idx === activeIndex) return 'is-center';
    if (idx === (activeIndex - 1 + total) % total) return 'is-left';
    if (idx === (activeIndex + 1) % total) return 'is-right';
    return 'is-hidden';
  };

  return (
    <section
      id="grow-business"
      ref={ref}
      className="grow-section"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="container">
        <div className={`grow-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <h2 className="grow-title">Our Services</h2>
          <p className="grow-subtitle">Digital services for your next stage choose the expertise that fits the work ahead.</p>
        </div>

        {/* Minimal Category Navigation */}
        <div className="grow-tabs" role="tablist" aria-label="Business categories">
          {categories.map((cat, idx) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`grow-tab ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Editorial Horizontal Carousel */}
      <div className="grow-carousel-stage">
        {categories.map((cat, idx) => {
          const posClass = getPositionClass(idx);
          const isLeft = posClass === 'is-left';
          const isRight = posClass === 'is-right';

          return (
            <div
              key={cat.id}
              className={`grow-slide ${posClass}`}
              onClick={() => {
                if (isLeft) goPrev();
                else if (isRight) goNext();
              }}
            >
              <img
                src={cat.src}
                alt={cat.alt}
                className="grow-slide-img"
                loading="lazy"
                decoding="async"
              />
              <div className="grow-slide-caption">
                <h3>{cat.title}</h3>
                <p>{cat.subtitle}</p>
              </div>

              {(isLeft || isRight) && (
                <div className="grow-hover-arrow" aria-hidden="true">
                  {isRight ? 'Next' : 'Previous'}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom-right Play/Pause control below the images */}
      <div className="grow-controls-bar">
        <button
          type="button"
          className="grow-autoplay-btn"
          aria-label={isPlaying ? 'Pause carousel autoplay' : 'Play carousel autoplay'}
          onClick={() => setIsPlaying((prev) => !prev)}
        >
          {isPlaying ? (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="6,4 20,12 6,20" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
