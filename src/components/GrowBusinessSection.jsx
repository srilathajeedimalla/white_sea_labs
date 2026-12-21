"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import './GrowBusinessSection.css';

export default function GrowBusinessSection() {
  const categories = MEDIA.businessCategories;
  const total = categories.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [ref, isVisible] = useInView();
  const touchStartX = useRef(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!isVisible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(goNext, 4000);
    return () => clearInterval(timer);
  }, [isVisible, goNext]);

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
          <h2 className="grow-title">OUR SERVICES</h2>
          <p className="grow-subtitle">Digital services for your next stage choose the expertise that fits the work ahead.</p>
        </div>

        {/* Minimal Category Navigation */}
        <div className="grow-tabs" role="tablist" aria-label="Business categories">
          {categories.map((cat, idx) => {
            const isActive = idx === activeIndex;
            const isPrev = idx === (activeIndex - 1 + total) % total;
            const isNext = idx === (activeIndex + 1) % total;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`grow-tab${isActive ? ' is-active' : ''}${isPrev ? ' is-prev' : ''}${isNext ? ' is-next' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                {cat.label}
              </button>
            );
          })}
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
    </section>
  );
}
