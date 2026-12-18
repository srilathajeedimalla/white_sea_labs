"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';
import './testimonial-globe.css';

const THETA = 0.3;
const GLOBE_SCALE = 1.2;
const GLOBE_RADIUS = 0.8 * GLOBE_SCALE;

function toCartesian(lat, lng) {
  const latitude = (lat * Math.PI) / 180;
  const longitude = (lng * Math.PI) / 180 - Math.PI;
  const cosine = Math.cos(latitude);
  return [-cosine * Math.cos(longitude), Math.sin(latitude), cosine * Math.sin(longitude)];
}

function project([x, y, z], phi) {
  const cosPhi = Math.cos(phi);
  const sinPhi = Math.sin(phi);
  const cosTheta = Math.cos(THETA);
  const sinTheta = Math.sin(THETA);
  const screenX = (cosPhi * x + sinPhi * z) * GLOBE_RADIUS;
  const screenY = (sinPhi * sinTheta * x + cosTheta * y - cosPhi * sinTheta * z) * GLOBE_RADIUS;
  const depth = -sinPhi * cosTheta * x + sinTheta * y + cosPhi * cosTheta * z;
  return {
    x: (screenX + 1) / 2,
    y: (1 - screenY) / 2,
    depth,
    rim: Math.hypot(screenX, screenY) - GLOBE_RADIUS,
  };
}

function facingAngle(longitude, from) {
  const angle = (3 * Math.PI) / 2 - (longitude * Math.PI) / 180;
  return angle + (Math.PI * 2) * Math.round((from - angle) / (Math.PI * 2));
}

function pinOpacity(depth, rim) {
  if (depth >= 0) return 0.45 + 0.55 * Math.min(1, depth / 0.3);
  const exposed = Math.max(Math.min(1, rim / 0.04), Math.min(1, 1 + depth * 8));
  return 0.45 * exposed * Math.min(1, 1 + depth * 3);
}

export function TestimonialGlobe({
  items,
  isDevelopment = false,
  isServicePreview = false,
  isSample = false,
}) {
  const sectionRef = useRef(null);
  const columnRef = useRef(null);
  const canvasHostRef = useRef(null);
  const pinRefs = useRef([]);
  const phiRef = useRef((243 * Math.PI) / 180);
  const targetPhiRef = useRef(null);
  const activeRef = useRef(items.length ? 0 : -1);
  const dragRef = useRef({ active: false, pointerId: -1, x: 0 });
  const contextLostRef = useRef(false);
  const pausedRef = useRef(false);
  const pauseTimerRef = useRef(null);
  const [active, setActive] = useState(items.length ? 0 : -1);
  const [globeSize, setGlobeSize] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [globeReady, setGlobeReady] = useState(false);
  const [globeUnavailable, setGlobeUnavailable] = useState(false);
  const [glVersion, setGlVersion] = useState(0);
  const isSampleContent = isSample || isDevelopment || isServicePreview;

  activeRef.current = active;
  pausedRef.current = paused;

  const pauseFor = useCallback((duration) => {
    pausedRef.current = true;
    setPaused(true);
    window.clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = window.setTimeout(() => {
      pauseTimerRef.current = null;
      pausedRef.current = false;
      setPaused(false);
    }, duration);
  }, []);

  const selectItem = useCallback((index, pauseForInteraction = true) => {
    if (index < 0 || index >= items.length) return;
    activeRef.current = index;
    setActive(index);
    targetPhiRef.current = facingAngle(items[index].lng, phiRef.current);
    if (pauseForInteraction) pauseFor(6000);
  }, [items, pauseFor]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '120px',
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const column = columnRef.current;
    if (!column) return undefined;
    const updateSize = () => {
      const sizeLimit = window.innerWidth <= 480
        ? window.innerWidth * 0.9
        : window.innerWidth <= 820
          ? 760
          : 1020;
      setGlobeSize(Math.min(sizeLimit, Math.floor(column.clientWidth)));
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(column);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !globeSize || !canvasHostRef.current) return undefined;
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%';
    canvasHostRef.current.replaceChildren(canvas);
    contextLostRef.current = false;
    setGlobeReady(false);
    setGlobeUnavailable(false);

    let globe = null;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: globeSize,
        height: globeSize,
        phi: phiRef.current,
        theta: THETA,
        scale: GLOBE_SCALE,
        dark: 0,
        diffuse: 1.15,
        shading: 0.3,
        mapSamples: 14000,
        mapBrightness: 6.5,
        mapFade: 0.08,
        baseColor: [0.025, 0.025, 0.03],
        mapColor: [0.92, 0.92, 0.92],
        markerColor: [0.96, 0.96, 0.96],
        glowColor: [0.86, 0.86, 0.86],
        markers: items.map((item) => ({
          location: [item.lat, item.lng],
          size: 0.055,
        })),
      });
    } catch (error) {
      console.error('Unable to initialize the testimonial globe.', error);
      setGlobeUnavailable(true);
    }

    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    setGlobeReady(Boolean(globe && context));
    setGlobeUnavailable(!globe || !context);

    const handleContextLost = (event) => {
      event.preventDefault();
      contextLostRef.current = true;
      setGlobeReady(false);
      setGlobeUnavailable(true);
    };
    const handleContextRestored = () => {
      contextLostRef.current = false;
      setGlobeUnavailable(false);
      setGlVersion((version) => version + 1);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    let animationFrame = 0;
    let previousTime = 0;
    let renderedSize = globeSize;
    const points = items.map((item) => toCartesian(item.lat, item.lng));

    const animate = (time) => {
      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.1) : 0;
      previousTime = time;
      const currentSize = Math.round(canvasHostRef.current?.clientWidth || renderedSize);

      if (targetPhiRef.current !== null) {
        const distance = targetPhiRef.current - phiRef.current;
        if (reducedMotion || Math.abs(distance) < 0.002) {
          phiRef.current = targetPhiRef.current;
          targetPhiRef.current = null;
        } else {
          phiRef.current += distance * Math.min(1, delta * 4.5);
        }
      } else if (!pausedRef.current && !reducedMotion && !dragRef.current.active) {
        phiRef.current += 0.08 * delta;
      }

      if (globe && !contextLostRef.current) {
        if (renderedSize !== currentSize) {
          renderedSize = currentSize;
          globe.update({
            phi: phiRef.current,
            theta: THETA,
            width: renderedSize,
            height: renderedSize,
          });
        } else {
          globe.update({ phi: phiRef.current, theta: THETA });
        }
      }

      points.forEach((point, index) => {
        const pin = pinRefs.current[index];
        if (!pin) return;
        const projected = project(point, phiRef.current);
        const opacity = pinOpacity(projected.depth, projected.rim);
        pin.style.opacity = String(opacity);
        pin.style.pointerEvents = opacity > 0.35 ? 'auto' : 'none';
        pin.style.zIndex = String(
          Math.round((projected.depth + 1) * 40) + (index === activeRef.current ? 100 : 0),
        );
        pin.style.transform = `translate3d(${projected.x * currentSize}px, ${projected.y * currentSize}px, 0) translate(-50%, -50%)`;
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animationFrame);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      globe?.destroy();
      canvasHostRef.current?.replaceChildren();
    };
  }, [globeSize, glVersion, items, reducedMotion, visible]);

  useEffect(() => {
    if (reducedMotion || items.length < 2) return undefined;
    const timer = window.setInterval(() => {
      if (pausedRef.current) return;
      const next = (activeRef.current + 1) % items.length;
      selectItem(next, false);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [items.length, reducedMotion, selectItem]);

  useEffect(() => () => window.clearTimeout(pauseTimerRef.current), []);

  const move = (direction) => {
    if (!items.length) return;
    const next = (activeRef.current + direction + items.length) % items.length;
    selectItem(next);
  };

  const startDrag = (event) => {
    if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
    dragRef.current = { active: true, pointerId: event.pointerId, x: event.clientX };
    event.currentTarget.setPointerCapture(event.pointerId);
    pauseFor(6000);
  };

  const drag = (event) => {
    if (!dragRef.current.active || event.pointerId !== dragRef.current.pointerId) return;
    const delta = event.clientX - dragRef.current.x;
    dragRef.current.x = event.clientX;
    phiRef.current += (delta / Math.max(globeSize, 1)) * Math.PI;
    targetPhiRef.current = null;
  };

  const endDrag = (event) => {
    if (!dragRef.current.active) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragRef.current.active = false;
    window.clearTimeout(pauseTimerRef.current);
    pauseFor(2500);
  };

  const handlePinKeyDown = (event, index) => {
    let next;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % items.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + items.length) % items.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    else return;
    event.preventDefault();
    selectItem(next);
    pinRefs.current[next]?.focus();
  };

  const review = active >= 0 ? items[active] : null;
  const carouselCards = review
    ? items.length >= 3
      ? [-1, 0, 1].map((offset) => {
          const index = (active + offset + items.length) % items.length;
          return { item: items[index], index, isActive: offset === 0 };
        })
      : items.map((item, index) => ({ item, index, isActive: index === active }))
    : [];

  return (
    <div
      ref={sectionRef}
      className="testimonial-globe"
      role="region"
      aria-labelledby="testimonial-globe-title"
    >
      <header className="testimonial-globe-header">
        <h2 id="testimonial-globe-title">WHY CHOOSE US</h2>
        <p>We provide mission-critical software engineering, autonomous AI pipelines, and cloud infrastructure for ambitious businesses all over the world</p>
      </header>

      <div className="testimonial-globe-column" ref={columnRef}>
        <div
          className="testimonial-globe-stage"
          style={{ width: globeSize || undefined, height: globeSize || undefined }}
          onPointerDown={startDrag}
          onPointerMove={drag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerEnter={() => {
            window.clearTimeout(pauseTimerRef.current);
            pauseTimerRef.current = null;
            pausedRef.current = true;
            setPaused(true);
          }}
          onPointerLeave={() => {
            if (!dragRef.current.active) pauseFor(1200);
          }}
        >
          <div className={`testimonial-globe-fallback${globeReady ? ' is-hidden' : ''}`} aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" />
              <ellipse cx="50" cy="50" rx="22" ry="48" />
              <ellipse cx="50" cy="50" rx="42" ry="48" />
              <ellipse cx="50" cy="50" rx="48" ry="17" />
              <line x1="2" y1="50" x2="98" y2="50" />
            </svg>
          </div>
          <div className="testimonial-globe-canvas" ref={canvasHostRef} aria-hidden="true" />
          <div className="testimonial-globe-pins">
            {items.map((item, index) => (
              <button
                key={item.id}
                ref={(element) => { pinRefs.current[index] = element; }}
                type="button"
                className={`testimonial-globe-pin${index === active ? ' is-active' : ''}`}
                aria-label={isSampleContent
                  ? `Show demo testimonial from ${item.name}`
                  : `Show testimonial from ${item.name}, ${item.city}`}
                aria-current={index === active ? 'true' : undefined}
                tabIndex={index === active ? 0 : -1}
                onPointerEnter={() => selectItem(index)}
                onFocus={() => selectItem(index)}
                onClick={() => selectItem(index)}
                onKeyDown={(event) => handlePinKeyDown(event, index)}
              >
                {(item.profileImage || item.avatar || item.image) ? (
                  <span className="testimonial-globe-pin-avatar" aria-hidden="true">
                    <img
                      src={item.profileImage || item.avatar || item.image}
                      alt=""
                      draggable="false"
                      style={{ objectPosition: item.avatarPosition || 'center' }}
                    />
                  </span>
                ) : (
                  <span className="testimonial-globe-pin-dot" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
          {globeUnavailable && (
            <span className="testimonial-globe-fallback-label">Globe preview</span>
          )}
        </div>
        <p className="testimonial-globe-hint">
          {isSampleContent
            ? 'Select a demo testimonial or drag to explore'
            : items.length
              ? 'Select a marker or drag to explore'
              : 'Interactive globe preview'}
        </p>
      </div>

      <div className="testimonial-globe-content">
        {review ? (
          <>
            <div className="testimonial-globe-card-track">
              <button
                type="button"
                className="testimonial-globe-carousel-button"
                aria-label={isSampleContent ? 'Previous demo testimonial' : 'Previous testimonial'}
                onClick={() => move(-1)}
              >
                <span aria-hidden="true">‹</span>
              </button>

              <div
                className={`testimonial-globe-card-list${carouselCards.length >= 3
                  ? ' has-neighbors'
                  : carouselCards.length === 2
                    ? ' has-two'
                    : ''}`}
              >
                {carouselCards.map(({ item, index, isActive }) => {
                  const name = item.name || item.service;
                  const attribution = isSampleContent
                    ? [item.designation, item.company].filter(Boolean).join(', ')
                    : [item.role || item.designation, item.company].filter(Boolean).join(', ');

                  return (
                    <article
                      key={item.id}
                      className={`testimonial-globe-card${isActive ? ' is-active' : ''}`}
                      aria-live={isActive ? 'polite' : 'off'}
                      aria-atomic="true"
                    >
                      <span className="testimonial-globe-card-label">
                        {name}
                      </span>
                      <p className="testimonial-globe-card-description">
                        {item.feedback || (isServicePreview && !isSample ? item.description : item.quote)}
                      </p>
                      <div className="testimonial-globe-card-bottom">
                        {(item.profileImage || item.avatar || item.image) && (
                          <img
                            className="testimonial-globe-card-image"
                            src={item.profileImage || item.avatar || item.image}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                        <div className="testimonial-globe-card-meta">
                          {attribution && <span className="testimonial-globe-card-role">{attribution}</span>}
                          {(item.serviceOrProject || item.service) && (
                            <span className="testimonial-globe-card-service">
                              {item.serviceOrProject || item.service}
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <button
                type="button"
                className="testimonial-globe-carousel-button"
                aria-label={isSampleContent ? 'Next demo testimonial' : 'Next testimonial'}
                onClick={() => move(1)}
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>

            <div
              className="testimonial-globe-pagination"
              role="group"
              aria-label={isSampleContent ? 'Choose a demo testimonial' : 'Choose a testimonial'}
            >
              {items.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`testimonial-globe-pagination-dot${index === active ? ' is-active' : ''}`}
                  aria-label={isSampleContent
                    ? `Show demo testimonial from ${item.name}`
                    : `Show testimonial ${index + 1}`}
                  aria-current={index === active ? 'true' : undefined}
                  onClick={() => selectItem(index)}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="testimonial-globe-empty" role="status">
            <h3>Client stories are coming soon.</h3>
            <p>
              WhiteSea Labs builds web applications, mobile apps, AI agents, automations, and search experiences around your business.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
