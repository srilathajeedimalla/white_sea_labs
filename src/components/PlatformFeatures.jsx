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
const APPROACH_ROUTE_LABELS = ['Discover', 'Plan', 'Build', 'Grow'];
const APPROACH_ROUTE_SUMMARIES = [
  'Understand your goals, challenges and vision.',
  'Shape a clear product and technical plan.',
  'Build and refine reliable solutions.',
  'Launch, measure and improve.',
];
const ROUTE_POINTS = [
  { x: 8, y: 54 },
  { x: 34, y: 38 },
  { x: 66, y: 59 },
  { x: 92, y: 39 },
];
const steps = SITE_DATA.tutorialSteps.map((step, index) => ({
  ...step,
  title: APPROACH_TITLES[index] ?? step.title,
  image: MEDIA.features.find((feature) => feature.id === APPROACH_IMAGE_IDS[index]),
}));

function getRoutePoint(index) {
  return ROUTE_POINTS[index];
}

function formatRoutePoint(point) {
  return `${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
}

function formatRouteCurve(curve) {
  return `C ${formatRoutePoint(curve.control1)} ${formatRoutePoint(curve.control2)} ${formatRoutePoint(curve.end)}`;
}

const startPoint = getRoutePoint(0);
const routeCurves = Array.from({ length: steps.length - 1 }, (_, index) => {
  const start = getRoutePoint(index);
  const end = getRoutePoint(index + 1);
  const segmentWidth = end.x - start.x;

  return {
    start,
    control1: { x: start.x + segmentWidth / 3, y: start.y },
    control2: { x: end.x - segmentWidth / 3, y: end.y },
    end,
  };
});

function createRoutePath(endIndex = routeCurves.length) {
  return `M ${formatRoutePoint(startPoint)} ${routeCurves
    .slice(0, endIndex)
    .map(formatRouteCurve)
    .join(' ')}`;
}

const routePath = createRoutePath();

function createProgressPath(index) {
  const curve = routeCurves[index];
  return `M ${formatRoutePoint(curve.start)} ${formatRouteCurve(curve)}`;
}

function createPixelProgressPath(curve, width, height) {
  if (!curve || !width || !height) return '';
  const px = (pt) => `${((pt.x / 100) * width).toFixed(1)} ${((pt.y / 100) * height).toFixed(1)}`;
  return `M ${px(curve.start)} C ${px(curve.control1)} ${px(curve.control2)} ${px(curve.end)}`;
}

function measureCurvePixelLength(curve, width, height) {
  if (!curve || !width || !height) return 1000;
  const stepsCount = 32;
  let total = 0;
  let prevX = (curve.start.x / 100) * width;
  let prevY = (curve.start.y / 100) * height;

  for (let i = 1; i <= stepsCount; i += 1) {
    const t = i / stepsCount;
    const mt = 1 - t;
    const x =
      mt * mt * mt * curve.start.x +
      3 * mt * mt * t * curve.control1.x +
      3 * mt * t * t * curve.control2.x +
      t * t * t * curve.end.x;
    const y =
      mt * mt * mt * curve.start.y +
      3 * mt * mt * t * curve.control1.y +
      3 * mt * t * t * curve.control2.y +
      t * t * t * curve.end.y;
    const px = (x / 100) * width;
    const py = (y / 100) * height;
    total += Math.hypot(px - prevX, py - prevY);
    prevX = px;
    prevY = py;
  }

  return Math.ceil(total) + 8;
}

function ApproachStepIcon({ index }) {
  const shapes = [
    <>
      <circle cx="13" cy="13" r="8" />
      <path d="m19 19 7 7" />
    </>,
    <>
      <path d="M16 4a8 8 0 0 0-4.8 14.4c.8.6 1.3 1.5 1.3 2.6h7c0-1.1.5-2 1.3-2.6A8 8 0 0 0 16 4Z" />
      <path d="M13 24h6M14 27h4" />
    </>,
    <>
      <path d="m11 9-6 7 6 7M21 9l6 7-6 7M18 6l-4 20" />
    </>,
    <>
      <path d="M5 26h22M7 22v-6h5v6M15 22V10h5v12M23 22V5h4v17" />
      <path d="m18 8 6-5 4 2" />
    </>,
  ];

  return (
    <svg
      className="approach-route-stop-icon"
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      {shapes[index]}
    </svg>
  );
}

function ApproachTravelerIcon({ index }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <circle cx="13" cy="13" r="7.5" />
        <path d="m18.5 18.5 7 7" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M4 7.5 11.5 4l9 3.5L28 4v18.5L20.5 26l-9-3.5L4 26V7.5Z" />
        <path d="M11.5 4v18.5M20.5 7.5V26" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M6 25 18 13" />
      <path d="m15 10 3-3 5 5-3 3z" />
      <path d="M19 25 9 15" />
      <path d="M23 19a4 4 0 0 1-5.5 5.5" />
    </svg>
  );
}

function ApproachMansionIcon() {
  return (
    <svg className="approach-mansion-svg" viewBox="0 0 36 36" aria-hidden="true" focusable="false">
      <path d="M3 18 18 6l15 12" />
      <path d="M6 16v14h24V16" />
      <path d="M14 30v-8h8v8" />
      <rect x="9" y="19" width="3" height="3.5" />
      <rect x="24" y="19" width="3" height="3.5" />
      <path d="M25 11V7h3v6" />
    </svg>
  );
}

export default function PlatformFeatures() {
  const [sectionRef, isVisible] = useInView();
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [routeSize, setRouteSize] = useState({ width: 0, height: 0 });
  const routeRef = useRef(null);
  const isDraggingRef = useRef(false);
  const currentStep = steps[activeIndex];
  const progressPath = useMemo(
    () => (activeIndex < routeCurves.length ? createProgressPath(activeIndex) : ''),
    [activeIndex],
  );
  const progressLength = useMemo(
    () =>
      activeIndex < routeCurves.length
        ? measureCurvePixelLength(routeCurves[activeIndex], routeSize.width, routeSize.height)
        : 1000,
    [activeIndex, routeSize.width, routeSize.height],
  );
  const pixelProgressPath = useMemo(
    () =>
      activeIndex < routeCurves.length
        ? createPixelProgressPath(routeCurves[activeIndex], routeSize.width, routeSize.height)
        : '',
    [activeIndex, routeSize.width, routeSize.height],
  );

  useEffect(() => {
    const route = routeRef.current;
    if (!route) return undefined;
    const updateSize = () => {
      setRouteSize({ width: route.clientWidth, height: route.clientHeight });
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(route);
    return () => observer.disconnect();
  }, []);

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
            From discovery to delivery, each stage is shaped around your users and goals.
          </p>
        </div>

        <div className="approach-experience">
          <div
            ref={routeRef}
            className="approach-route"
            role="group"
            aria-label="Four delivery stages connected from discovery through launch. Select or drag through the stages."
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
              {progressPath && (
                <path
                  key={activeIndex}
                  className={`approach-route-progress${reducedMotion
                    ? ' is-static'
                    : isVisible
                      ? ' is-animating'
                      : ''}`}
                  d={progressPath}
                  style={{ '--progress-length': String(progressLength) }}
                />
              )}
            </svg>

            {pixelProgressPath && !reducedMotion && isVisible && (
              <div
                key={`traveler-${activeIndex}`}
                className="approach-route-traveler"
                style={{ offsetPath: `path('${pixelProgressPath}')` }}
                aria-hidden="true"
              >
                <ApproachTravelerIcon index={activeIndex} />
              </div>
            )}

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
                  <span className="approach-route-stop-core">
                    {index === 3 && isActive ? (
                      <span className="approach-mansion-reveal">
                        <ApproachMansionIcon />
                      </span>
                    ) : (
                      <ApproachStepIcon index={index} />
                    )}
                  </span>
                  <span className="approach-route-stop-caption">
                    <span className="approach-route-stop-label">{APPROACH_ROUTE_LABELS[index]}</span>
                    <span className="approach-route-stop-summary">
                      {APPROACH_ROUTE_SUMMARIES[index]}
                    </span>
                  </span>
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
                <div
                  className="approach-step-progress"
                  role="progressbar"
                  aria-label="Approach stage progress"
                  aria-valuemin={0}
                  aria-valuemax={steps.length}
                  aria-valuenow={activeIndex + 1}
                >
                  <span style={{ width: `${((activeIndex + 1) / steps.length) * 100}%` }} />
                </div>
              </div>
            </article>

            <div className="approach-controls">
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
