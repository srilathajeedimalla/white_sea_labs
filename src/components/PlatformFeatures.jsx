"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MEDIA } from '../config/media';
import { SITE_DATA } from '../config/siteData';
import { useInView } from '../hooks/useInView';
import './PlatformFeatures.css';

const ROUTE_SAMPLE_COUNT = 72;
const APPROACH_IMAGE_IDS = [
  'project-discovery',
  'interactive-prototyping',
  'system-integrations',
  'experience-review',
];
const steps = SITE_DATA.tutorialSteps.map((step, index) => ({
  ...step,
  image: MEDIA.features.find((feature) => feature.id === APPROACH_IMAGE_IDS[index]),
}));

function getRoutePoint(progress) {
  return {
    x: 4 + progress * 92,
    y: 50 + 17 * Math.sin(progress * Math.PI * 2.3 + 0.55),
  };
}

function createRoutePath(endProgress = 1) {
  const progress = Math.max(0, Math.min(1, endProgress));
  const sampleCount = Math.max(1, Math.ceil(ROUTE_SAMPLE_COUNT * progress));

  return Array.from({ length: sampleCount + 1 }, (_, index) => {
    const point = getRoutePoint((index / sampleCount) * progress);
    return `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
  }).join(' ');
}

export default function PlatformFeatures() {
  const [sectionRef, isVisible] = useInView();
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const routeRef = useRef(null);
  const isDraggingRef = useRef(false);
  const currentStep = steps[activeIndex];
  const progress = steps.length > 1 ? activeIndex / (steps.length - 1) : 1;
  const routePath = useMemo(() => createRoutePath(), []);
  const progressPath = useMemo(() => createRoutePath(progress), [progress]);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => {
      setReducedMotion(motionPreference.matches);
    };

    updateMotionPreference();
    motionPreference.addEventListener('change', updateMotionPreference);
    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    if (!isVisible || reducedMotion || steps.length < 2) return undefined;

    const autoplayTimer = window.setInterval(() => {
      if (!isDraggingRef.current) {
        setActiveIndex((index) => (index + 1) % steps.length);
      }
    }, 4800);

    return () => window.clearInterval(autoplayTimer);
  }, [isVisible, reducedMotion]);

  const selectStep = (index) => {
    setActiveIndex(Math.max(0, Math.min(steps.length - 1, index)));
  };

  const selectFromPointer = (clientX) => {
    const route = routeRef.current;
    if (!route || steps.length < 2) return;

    const bounds = route.getBoundingClientRect();
    const routeProgress = Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width));
    setActiveIndex(Math.round(routeProgress * (steps.length - 1)));
  };

  const handleRoutePointerDown = (event) => {
    if (event.target instanceof Element && event.target.closest('button')) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    isDraggingRef.current = true;
    selectFromPointer(event.clientX);
  };

  const handleRoutePointerMove = (event) => {
    if (isDraggingRef.current) selectFromPointer(event.clientX);
  };

  const handleRoutePointerEnd = () => {
    isDraggingRef.current = false;
  };

  const handleRouteKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    const nextIndex = Math.max(
      0,
      Math.min(steps.length - 1, activeIndex + (event.key === 'ArrowRight' ? 1 : -1)),
    );

    if (nextIndex === activeIndex) return;
    event.preventDefault();
    selectStep(nextIndex);
    routeRef.current
      ?.querySelector(`[data-step-index="${nextIndex}"]`)
      ?.focus();
  };

  const moveToNextStep = () => {
    selectStep(activeIndex === steps.length - 1 ? 0 : activeIndex + 1);
  };

  return (
    <section
      id="platform-features"
      ref={sectionRef}
      className="platform-section"
      aria-labelledby="platform-title"
    >
      <div className="container">
        <div className={`platform-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <h2 id="platform-title" className="platform-title">OUR APPROACH</h2>
          <p className="platform-subtitle">
            From discovery and technical foundations through product development, AI and workflow
            integrations, launch, and search improvements, every engagement is shaped around your
            users and goals.
          </p>
        </div>

        <div className="approach-experience">
          <div
            ref={routeRef}
            className="approach-route"
            role="group"
            aria-label="Select or drag through our delivery steps"
            onKeyDown={handleRouteKeyDown}
            onPointerDown={handleRoutePointerDown}
            onPointerMove={handleRoutePointerMove}
            onPointerUp={handleRoutePointerEnd}
            onPointerCancel={handleRoutePointerEnd}
          >
            <svg
              className="approach-route-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path className="approach-route-line" d={routePath} />
              <path className="approach-route-progress" d={progressPath} />
            </svg>

            {steps.map((step, index) => {
              const point = getRoutePoint(steps.length > 1 ? index / (steps.length - 1) : 0);
              const isComplete = index < activeIndex;
              const isActive = index === activeIndex;

              return (
                <button
                  key={step.step}
                  type="button"
                  className={`approach-route-stop${isActive ? ' is-active' : ''}${isComplete ? ' is-complete' : ''}`}
                  style={{ left: `${point.x}%`, top: `${point.y}%` }}
                  data-step-index={index}
                  aria-label={`Go to step ${index + 1} of ${steps.length}: ${step.title}`}
                  aria-current={isActive ? 'step' : undefined}
                  aria-controls="approach-current-step"
                  onClick={() => selectStep(index)}
                >
                  {isComplete ? (
                    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                      <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                    </svg>
                  ) : (
                    step.step
                  )}
                </button>
              );
            })}
          </div>

          <div className="approach-content">
            <article
              key={currentStep.step}
              id="approach-current-step"
              className="approach-step-card"
              aria-labelledby="approach-step-title"
            >
              <div className="approach-step-image-wrap">
                <img
                  className="approach-step-image"
                  src={currentStep.image.src}
                  alt={currentStep.image.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="approach-step-copy">
                <p className="approach-step-count">
                  STEP {currentStep.step} <span>/ {String(steps.length).padStart(2, '0')}</span>
                </p>
                <h3 id="approach-step-title">{currentStep.title}</h3>
                <p className="approach-step-description">{currentStep.description}</p>
              </div>
              <span className="approach-step-watermark" aria-hidden="true">
                {currentStep.step}
              </span>
            </article>

            <div className="approach-controls">
              <p className="approach-step-status" aria-live="off">
                STEP {currentStep.step} OF {steps.length}
              </p>
              <div className="approach-control-buttons">
                <button
                  type="button"
                  className="approach-control approach-control-previous"
                  aria-label="Previous step"
                  aria-controls="approach-current-step"
                  disabled={activeIndex === 0}
                  onClick={() => selectStep(activeIndex - 1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="approach-control approach-control-next"
                  aria-label={activeIndex === steps.length - 1 ? 'Start over' : 'Next step'}
                  aria-controls="approach-current-step"
                  onClick={moveToNextStep}
                >
                  {activeIndex === steps.length - 1 ? 'Start over' : 'Next step'}
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
