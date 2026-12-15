
"use client";

import React, { useEffect, useRef } from 'react';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import './MadeWithSection.css';

export default function MadeWithSection() {
  const stageRef = useRef(null);
  const animateRef = useRef(null);
  const targetRef = useRef({ rotation: 0, tilt: 0 });
  const [sectionRef, isVisible] = useInView({
    threshold: 0,
    rootMargin: '120px 0px',
    once: false,
  });
  const cards = [
    ...MEDIA.businessCategories.map((item) => ({
      id: item.id,
      src: item.src,
      alt: item.title,
    })),
    ...MEDIA.features.map((item) => ({
      id: item.id,
      src: item.src,
      alt: item.title,
    })),
  ];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !isVisible) return undefined;

    let frameId;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cardElements = Array.from(stage.children);
    const angleStep = 360 / cardElements.length;
    const animate = () => {
      const { rotation, tilt } = targetRef.current;
      const currentRotation = Number.parseFloat(
        stage.style.getPropertyValue('--orbit-rotation'),
      ) || 0;
      const currentTilt = Number.parseFloat(
        stage.style.getPropertyValue('--orbit-tilt'),
      ) || 0;
      const easing = motionPreference.matches ? 1 : 0.075;
      const nextRotation = currentRotation + (rotation - currentRotation) * easing;
      const nextTilt = currentTilt + (tilt - currentTilt) * easing;

      stage.style.setProperty('--orbit-rotation', `${nextRotation}deg`);
      stage.style.setProperty('--orbit-tilt', `${nextTilt}deg`);
      cardElements.forEach((card, index) => {
        const angle = ((angleStep * index + nextRotation) * Math.PI) / 180;
        const frontFacing = Math.cos(angle);
        card.style.opacity = String(Math.max(0, Math.min(1, frontFacing * 1.1)));
      });
      if (Math.abs(rotation - nextRotation) > 0.01 || Math.abs(tilt - nextTilt) > 0.01) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        frameId = null;
      }
    };

    animateRef.current = () => {
      if (frameId === null || frameId === undefined) {
        frameId = window.requestAnimationFrame(animate);
      }
    };
    animateRef.current();
    return () => {
      if (frameId !== null && frameId !== undefined) window.cancelAnimationFrame(frameId);
      animateRef.current = null;
    };
  }, [isVisible]);

  const handlePointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const vertical = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

    targetRef.current.rotation = Math.max(-1, Math.min(1, horizontal)) * 105;
    targetRef.current.tilt = Math.max(-1, Math.min(1, vertical)) * -7;
    animateRef.current?.();
  };

  const handlePointerLeave = () => {
    targetRef.current.rotation = 0;
    targetRef.current.tilt = 0;
    animateRef.current?.();
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="madewith-section"
      aria-labelledby="showcase-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerUp={(event) => {
        if (event.pointerType === 'touch') handlePointerLeave();
      }}
    >
      <div className="madewith-stage">
        <div className="madewith-cards" ref={stageRef}>
          {cards.map((item, index) => (
            <article
              key={item.id}
              className="floating-showcase-card"
              style={{
                '--orbit-angle': `${(360 / cards.length) * index}deg`,
                '--card-width': `${[250, 290, 270, 230, 310][index % 5]}px`,
                opacity: Math.max(
                  0,
                  Math.cos(((360 / cards.length) * index * Math.PI) / 180),
                ),
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="floating-showcase-image"
                loading="eager"
                decoding="async"
              />
            </article>
          ))}
        </div>

        <div className="madewith-center-content">
          <p className="madewith-eyebrow">WEB · MOBILE · AI · SEARCH</p>
          <h2 id="showcase-title">
            Digital experiences,
            <span> shaped around you</span>
          </h2>
          <p className="madewith-description">
            Web, mobile, AI, automation, and search experiences shaped around real user needs.
          </p>
        </div>
      </div>
    </section>
  );
}
