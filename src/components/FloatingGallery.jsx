"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MEDIA } from '../config/media';
import './FloatingGallery.css';

export default function FloatingGallery() {
  const items = MEDIA.gallery;
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(goNext, 4000);
    return () => clearInterval(timer);
  }, [isPaused, total, goNext]);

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
      className="floating-gallery-section"
      aria-label="Digital project work and creative teams"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="gallery-stage">
        {items.map((item, idx) => {
          const posClass = getPositionClass(idx);
          const isLeft = posClass === 'is-left';
          const isRight = posClass === 'is-right';

          return (
            <div
              key={item.id}
              className={`gallery-card ${posClass}`}
              style={{ '--card-accent': item.accent }}
              onClick={() => {
                if (isLeft) goPrev();
                else if (isRight) goNext();
              }}
            >
              <div className="gallery-image-wrap">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="gallery-img"
                  loading={idx === activeIndex ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <div className="gallery-editorial-overlay">
                  <span className="gallery-editorial-tag">{item.category}</span>
                  <h3 className="gallery-editorial-title">{item.title}</h3>
                </div>
              </div>

              {(isLeft || isRight) && (
                <div className="gallery-hover-pill" aria-hidden="true">
                  {isRight ? 'Next' : 'Prev'}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
