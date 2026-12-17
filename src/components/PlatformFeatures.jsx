"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MEDIA } from '../config/media';
import { SITE_DATA } from '../config/siteData';
import { useInView } from '../hooks/useInView';
import './PlatformFeatures.css';

const APPROACH_IMAGE_IDS = [
  'project-discovery',
  'interactive-prototyping',
  'system-integrations',
  'experience-review',
];
const APPROACH_TITLES = [
  'Discover & Align',
  'Strategize & Envision',
  'Engineer & Innovate',
  'Launch & Evolve',
];
const steps = SITE_DATA.tutorialSteps.map((step, index) => ({
  ...step,
  title: APPROACH_TITLES[index] ?? step.title,
  image: MEDIA.features.find((feature) => feature.id === APPROACH_IMAGE_IDS[index]),
}));

const ROUTE_START_ANGLE = (7 * Math.PI) / 4;
const ROUTE_SEGMENT_ANGLE = Math.PI / 2;

function getRoutePoint(index) {
  const angle = ROUTE_START_ANGLE + index * ROUTE_SEGMENT_ANGLE;
  return {
    x: 50 + 43 * Math.sin(angle),
    y: 50 + 24 * Math.sin(2 * angle),
  };
}

function getRouteTangent(index) {
  const angle = ROUTE_START_ANGLE + index * ROUTE_SEGMENT_ANGLE;
  return {
    x: 43 * Math.cos(angle),
    y: 48 * Math.cos(2 * angle),
  };
}

function formatRoutePoint(point) {
  return `${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
}

function formatRouteCurve(curve) {
  return `C ${formatRoutePoint(curve.control1)} ${formatRoutePoint(curve.control2)} ${formatRoutePoint(curve.end)}`;
}

function getBezierPoint(curve, progress) {
  const inverse = 1 - progress;
  const startWeight = inverse ** 3;
  const firstWeight = 3 * inverse ** 2 * progress;
  const secondWeight = 3 * inverse * progress ** 2;
  const endWeight = progress ** 3;

  return {
    x: startWeight * curve.start.x
      + firstWeight * curve.control1.x
      + secondWeight * curve.control2.x
      + endWeight * curve.end.x,
    y: startWeight * curve.start.y
      + firstWeight * curve.control1.y
      + secondWeight * curve.control2.y
      + endWeight * curve.end.y,
  };
}

function getBezierTangent(curve, progress) {
  const inverse = 1 - progress;

  return {
    x: 3 * inverse ** 2 * (curve.control1.x - curve.start.x)
      + 6 * inverse * progress * (curve.control2.x - curve.control1.x)
      + 3 * progress ** 2 * (curve.end.x - curve.control2.x),
    y: 3 * inverse ** 2 * (curve.control1.y - curve.start.y)
      + 6 * inverse * progress * (curve.control2.y - curve.control1.y)
      + 3 * progress ** 2 * (curve.end.y - curve.control2.y),
  };
}

function createDirectionGuide(curve, progress = 0.56) {
  const point = getBezierPoint(curve, progress);
  const tangent = getBezierTangent(curve, progress);
  const length = Math.hypot(tangent.x, tangent.y);
  const start = {
    x: point.x - (tangent.x / length) * 2.5,
    y: point.y - (tangent.y / length) * 2.5,
  };

  return `M ${formatRoutePoint(start)} L ${formatRoutePoint(point)}`;
}

const startPoint = getRoutePoint(0);
const routeCurves = Array.from({ length: steps.length }, (_, index) => {
  const start = getRoutePoint(index);
  const end = getRoutePoint(index + 1);
  const startTangent = getRouteTangent(index);
  const endTangent = getRouteTangent(index + 1);
  const controlScale = ROUTE_SEGMENT_ANGLE / 3;

  return {
    start,
    control1: {
      x: start.x + startTangent.x * controlScale,
      y: start.y + startTangent.y * controlScale,
    },
    control2: {
      x: end.x - endTangent.x * controlScale,
      y: end.y - endTangent.y * controlScale,
    },
    end,
  };
});
const forwardCurves = routeCurves.slice(0, steps.length - 1);
const directionGuides = routeCurves.map((curve) => createDirectionGuide(curve));

function createRoutePath(endIndex = steps.length - 1) {
  return `M ${formatRoutePoint(startPoint)} ${forwardCurves
    .slice(0, endIndex)
    .map(formatRouteCurve)
    .join(' ')}`;
}

const closedLoopPath = `M ${formatRoutePoint(startPoint)} ${routeCurves
  .map(formatRouteCurve)
  .join(' ')} Z`;

export default function PlatformFeatures() {
  const [sectionRef, isVisible] = useInView();
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const routeRef = useRef(null);
  const isDraggingRef = useRef(false);
  const currentStep = steps[activeIndex];
  const progressPath = useMemo(() => createRoutePath(activeIndex), [activeIndex]);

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

    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (activeIndex + direction + steps.length) % steps.length;
    event.preventDefault();
    selectStep(nextIndex);
    routeRef.current
      ?.querySelector(`[data-step-index="${nextIndex}"]`)
      ?.focus();
  };

  const moveToNextStep = () => {
    selectStep(activeIndex === steps.length - 1 ? 0 : activeIndex + 1);
  };

  const moveToPreviousStep = () => {
    selectStep(activeIndex === 0 ? steps.length - 1 : activeIndex - 1);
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
            Four stages—from discovery to delivery—with feedback guiding what we improve and discover next.
          </p>
        </div>

        <div className="approach-experience">
          <div
            ref={routeRef}
            className="approach-route"
            role="group"
            aria-label="Four delivery stages in a continuous loop from launch and evolve back to discover and align. Select or drag through the steps."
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
              <defs>
                <marker
                  id="approach-route-direction-arrow"
                  viewBox="0 0 8 8"
                  refX="7"
                  refY="4"
                  markerWidth="1.5"
                  markerHeight="4.8"
                  markerUnits="userSpaceOnUse"
                  orient="auto"
                  preserveAspectRatio="none"
                >
                  <path className="approach-route-arrow" d="M1 1 7 4 1 7" />
                </marker>
              </defs>
              <path className="approach-route-line" d={closedLoopPath} />
              {directionGuides.map((guide, index) => (
                <path
                  key={index}
                  className="approach-route-direction-guide"
                  d={guide}
                  markerEnd="url(#approach-route-direction-arrow)"
                />
              ))}
              <path className="approach-route-progress" d={progressPath} />
              <path
                className="approach-route-traveler"
                d={closedLoopPath}
                pathLength="1000"
              />
            </svg>

            {steps.map((step, index) => {
              const point = getRoutePoint(index);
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
                  <span className="approach-route-stop-number">
                    {isComplete ? (
                      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                        <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                      </svg>
                    ) : (
                      step.step
                    )}
                  </span>
                  <span className="approach-route-stop-label">{step.title}</span>
                </button>
              );
            })}
          </div>
          <p className="approach-cycle-note">
            Launch &amp; Evolve flows back into Discover &amp; Align.
          </p>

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
                  onClick={moveToPreviousStep}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="approach-control approach-control-next"
                  aria-label="Next step"
                  aria-controls="approach-current-step"
                  onClick={moveToNextStep}
                >
                  Next step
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
